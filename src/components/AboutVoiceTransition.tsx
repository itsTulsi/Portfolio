import React, { useEffect, useRef } from 'react';
import { RotateCcw, Square } from 'lucide-react';

export type WaveformMode = 'dot' | 'ascii';

interface Palette {
  fg: [number, number, number];
  fg2: [number, number, number];
  sand: [number, number, number];
  steel: [number, number, number];
  vermilion: [number, number, number];
}

const DEFAULT_PALETTE: Palette = {
  fg: [245, 245, 245],
  fg2: [184, 184, 184],
  sand: [233, 216, 188],
  steel: [141, 180, 220],
  vermilion: [255, 98, 64],
};

function readRgbTriplet(
  styles: CSSStyleDeclaration,
  name: string,
  fallback: [number, number, number]
): [number, number, number] {
  const raw = styles.getPropertyValue(name).trim();
  if (!raw) return fallback;
  const parts = raw.split(/\s+/).map(Number);
  if (parts.length >= 3 && parts.every((n) => Number.isFinite(n))) {
    return [parts[0], parts[1], parts[2]];
  }
  return fallback;
}

function readThemePalette(): Palette {
  if (typeof window === 'undefined') return DEFAULT_PALETTE;
  const styles = getComputedStyle(document.documentElement);
  return {
    fg: readRgbTriplet(styles, '--rgb-fg', DEFAULT_PALETTE.fg),
    fg2: readRgbTriplet(styles, '--rgb-fg-2', DEFAULT_PALETTE.fg2),
    sand: readRgbTriplet(styles, '--rgb-sand-fg', DEFAULT_PALETTE.sand),
    steel: readRgbTriplet(styles, '--rgb-steel', DEFAULT_PALETTE.steel),
    vermilion: readRgbTriplet(styles, '--rgb-vermilion', DEFAULT_PALETTE.vermilion),
  };
}

const rgba = ([r, g, b]: [number, number, number], a: number) =>
  `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, a))})`;

const ASCII_HIGH = ['@', '#', 'M', 'W', 'B', '8', '%', '$', '&'];
const ASCII_MID = ['*', '+', '=', '~', 'x', 'c', 'o', 'v', 'r'];
const ASCII_LOW = [':', '.', '-', "'", '/', '(', ')'];
const SCRAMBLE_CHARS = '@#%&$*+=~:.';

function scrambleWord(word: string, seed: number): string {
  return word
    .split('')
    .map((ch, idx) => {
      if (ch === '.' || ch === ',' || ch === '(' || ch === ')') return ch;
      const pick = Math.abs(Math.floor(Math.sin(seed * 17.3 + idx * 9.7) * 97)) % SCRAMBLE_CHARS.length;
      return SCRAMBLE_CHARS[pick];
    })
    .join('');
}

interface VoiceBioParagraphProps {
  words: string[];
  startOffset: number;
  revealCursor: number; // 0..totalAllWords continuous float
  mode: WaveformMode;
  highlightSet: Set<string>;
  reducedMotion: boolean;
  onRegisterWordEl: (globalIdx: number, el: HTMLSpanElement | null) => void;
  className?: string;
}

export const VoiceBioParagraph: React.FC<VoiceBioParagraphProps> = ({
  words,
  startOffset,
  revealCursor,
  mode,
  highlightSet,
  reducedMotion,
  onRegisterWordEl,
  className = '',
}) => {
  return (
    <p className={className}>
      {words.map((word, idx) => {
        const globalIdx = startOffset + idx;
        const highlighted = highlightSet.has(word);

        if (reducedMotion) {
          return (
            <React.Fragment key={globalIdx}>
              <span className={highlighted ? 'text-sand-fg' : 'text-fg'}>{word}</span>
              {idx < words.length - 1 ? ' ' : ''}
            </React.Fragment>
          );
        }

        const delta = revealCursor - globalIdx;
        const settled = delta >= 1.2;
        const active = delta > 0 && delta < 1.2;
        const localProgress = Math.max(0, Math.min(1, delta / 1.2));

        // Concept A brief ASCII glyph scramble vs Concept B stipple blur resolve at frontier
        const displayText =
          active && mode === 'ascii' && localProgress < 0.72
            ? scrambleWord(word, Math.floor(revealCursor * 7) + idx)
            : word;

        const baseColorClass = highlighted
          ? settled || localProgress > 0.65
            ? 'text-sand-fg'
            : 'text-fg-2'
          : settled || localProgress > 0.65
            ? 'text-fg'
            : 'text-fg-2';

        const wordOpacity = settled ? 1 : active ? localProgress : 0;
        const wordFilter =
          active && mode === 'dot' && localProgress < 0.8
            ? `blur(${((1 - localProgress / 0.8) * 2.2).toFixed(2)}px)`
            : undefined;
        const wordY = active ? ((1 - localProgress) * 4).toFixed(2) : '0';

        return (
          <React.Fragment key={globalIdx}>
            <span
              ref={(el) => onRegisterWordEl(globalIdx, el)}
              data-word-idx={globalIdx}
              style={{
                opacity: wordOpacity,
                filter: wordFilter,
                transform: `translateY(${wordY}px)`,
                transition: 'opacity 110ms ease-out',
              }}
              className={`relative inline-block ${baseColorClass} ${
                active && mode === 'ascii' && localProgress < 0.65 ? 'font-mono tracking-tight' : ''
              }`}
            >
              {displayText}
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </p>
  );
};

interface ActiveParticle {
  x: number;
  y: number;
  sx: number;
  sy: number;
  cx: number;
  cy: number;
  tx: number;
  ty: number;
  t: number;
  speed: number;
  size: number;
  glyph: string;
  alpha: number;
  tint: 'fg' | 'steel' | 'sand' | 'vermilion';
}

interface VoiceConsoleProps {
  mode: WaveformMode;
  onModeChange: (m: WaveformMode) => void;
  isTranscribing: boolean;
  isListeningEmpty: boolean;
  elapsedSec: number;
  onReplay: () => void;
  isInView: boolean;
  reducedMotion: boolean;
  sectionRef: React.RefObject<HTMLElement>;
  crestRef: React.RefObject<HTMLDivElement>;
  overlayCanvasRef: React.RefObject<HTMLCanvasElement>;
  activeWordIdx: number;
  wordElementsRef: React.MutableRefObject<Map<number, HTMLSpanElement>>;
}

export const VoiceAboutConsole: React.FC<VoiceConsoleProps> = ({
  mode,
  onModeChange,
  isTranscribing,
  isListeningEmpty,
  elapsedSec,
  onReplay,
  isInView,
  reducedMotion,
  sectionRef,
  crestRef,
  overlayCanvasRef,
  activeWordIdx,
  wordElementsRef,
}) => {
  const waveCanvasRef = useRef<HTMLCanvasElement>(null);
  const paletteRef = useRef<Palette>(DEFAULT_PALETTE);
  const hoverNormXRef = useRef<number | null>(null);
  const particlesRef = useRef<ActiveParticle[]>([]);
  const activeWordIdxRef = useRef<number>(activeWordIdx);
  activeWordIdxRef.current = activeWordIdx;

  // Live theme synchronization (supports Dark & Light switches without hardcoded hexes)
  useEffect(() => {
    paletteRef.current = readThemePalette();
    const obs = new MutationObserver(() => {
      paletteRef.current = readThemePalette();
    });
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'class'],
    });
    return () => obs.disconnect();
  }, []);

  // Combined 60fps loop: (1) Bottom Concept A/B waveform mound, (2) Arcing particle stream to active word
  useEffect(() => {
    const waveCanvas = waveCanvasRef.current;
    const overlayCanvas = overlayCanvasRef.current;
    if (!waveCanvas) return;
    const wCtx = waveCanvas.getContext('2d');
    if (!wCtx) return;

    let rafId = 0;
    let lastTs = performance.now();

    const drawStaticOrFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.008, (now - lastTs) / 1000));
      lastTs = now;
      const tSec = now / 1000;
      const pal = paletteRef.current;

      // 1. Render bottom Concept A (ASCII) / Concept B (Dot-Grid) bell-curve waveform
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const wRect = waveCanvas.getBoundingClientRect();
      if (wRect.width > 10 && wRect.height > 10) {
        const targetW = Math.round(wRect.width * dpr);
        const targetH = Math.round(wRect.height * dpr);
        if (waveCanvas.width !== targetW || waveCanvas.height !== targetH) {
          waveCanvas.width = targetW;
          waveCanvas.height = targetH;
        }
        wCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        wCtx.clearRect(0, 0, wRect.width, wRect.height);

        const cols = mode === 'ascii' ? 42 : 38;
        const rows = mode === 'ascii' ? 9 : 11;
        const cellW = wRect.width / cols;
        const cellH = (wRect.height - 6) / rows;
        const energyBoost = reducedMotion ? 0.55 : isTranscribing ? 1.0 : 0.42;

        if (mode === 'ascii') {
          wCtx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
          wCtx.textAlign = 'center';
          wCtx.textBaseline = 'middle';
        }

        for (let col = 0; col < cols; col++) {
          const u = col / Math.max(1, cols - 1); // 0..1 across width
          const centered = (u - 0.5) * 2; // -1..1
          const bell = Math.exp(-(centered * centered) * 5.4);

          const wave1 = Math.sin(u * 13.5 - tSec * (isTranscribing ? 4.6 : 2.1));
          const wave2 = Math.cos(u * 23.0 + tSec * (isTranscribing ? 3.2 : 1.4));
          const pointerPull =
            hoverNormXRef.current === null
              ? 0
              : Math.exp(-Math.pow((u - hoverNormXRef.current) * 6.5, 2)) * 0.45;

          const colAmp = Math.max(
            0.06,
            Math.min(
              1,
              bell * (0.48 + 0.34 * energyBoost + 0.22 * wave1 * energyBoost + 0.12 * wave2) +
                pointerPull * 0.65
            )
          );

          const activeRows = colAmp * rows;

          for (let row = 0; row < rows; row++) {
            const rowFromBottom = rows - 1 - row;
            if (rowFromBottom > activeRows) continue;

            const intensity = Math.max(0.1, Math.min(1, 1 - rowFromBottom / Math.max(1, activeRows)));
            const cx = col * cellW + cellW / 2;
            const cy = row * cellH + cellH / 2 + 2;

            // Color tint: bright fg core, steel outer shimmer, sand/vermilion apex accent
            const nearApex = rowFromBottom > activeRows - 1.5 && colAmp > 0.65;
            const dotColor = nearApex
              ? intensity > 0.45
                ? pal.fg
                : pal.steel
              : intensity > 0.58
                ? pal.fg
                : pal.fg2;

            const alpha = (0.18 + intensity * 0.82) * (0.55 + bell * 0.45);

            if (mode === 'dot') {
              const radius = 1.15 + intensity * 1.35 + (nearApex ? 0.35 : 0);
              wCtx.beginPath();
              wCtx.arc(cx, cy, radius, 0, Math.PI * 2);
              wCtx.fillStyle = rgba(dotColor, alpha);
              wCtx.fill();
            } else {
              const tick = Math.floor(tSec * (isTranscribing ? 11 : 4) + col * 3 + row * 7);
              const pool = intensity > 0.66 ? ASCII_HIGH : intensity > 0.34 ? ASCII_MID : ASCII_LOW;
              const glyph = pool[Math.abs(tick) % pool.length];
              wCtx.fillStyle = rgba(dotColor, alpha);
              wCtx.fillText(glyph, cx, cy);
            }
          }
        }
      }

      // 2. Render particle Bezier stream on section-level overlay canvas
      if (overlayCanvas && sectionRef.current && crestRef.current && !reducedMotion) {
        const oCtx = overlayCanvas.getContext('2d');
        const secRect = sectionRef.current.getBoundingClientRect();
        const crestRect = crestRef.current.getBoundingClientRect();

        if (oCtx && secRect.width > 10 && secRect.height > 10) {
          const targetOW = Math.round(secRect.width * dpr);
          const targetOH = Math.round(secRect.height * dpr);
          if (overlayCanvas.width !== targetOW || overlayCanvas.height !== targetOH) {
            overlayCanvas.width = targetOW;
            overlayCanvas.height = targetOH;
          }
          oCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          oCtx.clearRect(0, 0, secRect.width, secRect.height);

          const particles = particlesRef.current;

          // Spawn particles from waveform apex toward currently crystallizing word
          if (isTranscribing && particles.length < 96) {
            const targetEl = wordElementsRef.current.get(Math.max(0, activeWordIdxRef.current));
            if (targetEl) {
              const tRect = targetEl.getBoundingClientRect();
              const originX = crestRect.left - secRect.left + crestRect.width * 0.5;
              const originY = crestRect.top - secRect.top + 6;
              const destX = tRect.left - secRect.left + tRect.width * (0.2 + Math.random() * 0.7);
              const destY = tRect.top - secRect.top + tRect.height * 0.5;

              const spawnCount = 5;
              for (let s = 0; s < spawnCount; s++) {
                const sx = originX + (Math.random() - 0.5) * 44;
                const sy = originY + Math.random() * 14;
                const midX = (sx + destX) * 0.5 + (destX < sx ? 45 : -45) + (Math.random() - 0.5) * 36;
                const midY = Math.min(sy, destY) - 24 - Math.random() * 34;

                const roll = Math.random();
                const tint: ActiveParticle['tint'] =
                  roll > 0.86 ? 'vermilion' : roll > 0.68 ? 'sand' : roll > 0.42 ? 'steel' : 'fg';

                particles.push({
                  x: sx,
                  y: sy,
                  sx,
                  sy,
                  cx: midX,
                  cy: midY,
                  tx: destX,
                  ty: destY,
                  t: 0,
                  speed: 1.55 + Math.random() * 0.9,
                  size: 1.3 + Math.random() * 1.4,
                  glyph: ASCII_MID[Math.floor(Math.random() * ASCII_MID.length)],
                  alpha: 0.95,
                  tint,
                });
              }
            }
          }

          if (mode === 'ascii') {
            oCtx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
            oCtx.textAlign = 'center';
            oCtx.textBaseline = 'middle';
          }

          for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.t += dt * p.speed;
            if (p.t >= 1) {
              particles.splice(i, 1);
              continue;
            }
            // Ease-out along quadratic Bezier curve from crest to word
            const u = p.t;
            const inv = 1 - u;
            p.x = inv * inv * p.sx + 2 * inv * u * p.cx + u * u * p.tx;
            p.y = inv * inv * p.sy + 2 * inv * u * p.cy + u * u * p.ty;

            const fadeEnvelope = Math.sin(u * Math.PI);
            const col =
              p.tint === 'vermilion'
                ? pal.vermilion
                : p.tint === 'sand'
                  ? pal.sand
                  : p.tint === 'steel'
                    ? pal.steel
                    : pal.fg;

            const a = fadeEnvelope * 0.9;
            if (mode === 'dot') {
              oCtx.beginPath();
              oCtx.arc(p.x, p.y, p.size * (0.7 + 0.5 * fadeEnvelope), 0, Math.PI * 2);
              oCtx.fillStyle = rgba(col, a);
              oCtx.fill();
            } else {
              oCtx.fillStyle = rgba(col, a);
              oCtx.fillText(p.glyph, p.x, p.y);
            }
          }
        }
      }

      if (!reducedMotion && isInView) {
        rafId = requestAnimationFrame(drawStaticOrFrame);
      }
    };

    if (reducedMotion) {
      drawStaticOrFrame(performance.now());
      return undefined;
    }

    if (isInView) {
      rafId = requestAnimationFrame(drawStaticOrFrame);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [mode, isTranscribing, isInView, reducedMotion, sectionRef, crestRef, overlayCanvasRef, wordElementsRef]);

  const formattedTimer = `0:0${Math.min(9, Math.floor(elapsedSec))}`;

  return (
    <div className="relative z-10 w-full rounded-2xl border border-fg/15 bg-night/55 backdrop-blur-md px-4 sm:px-5 pt-3.5 pb-3 shadow-[0_18px_40px_rgb(var(--rgb-night)/0.45)]">
        {/* Top bar: mode switcher on left, live indicator & timer on right */}
        <div className="flex items-center justify-between gap-3 mb-2">
          <div
            role="group"
            aria-label="Waveform visualization mode"
            className="inline-flex items-center rounded-full border border-fg/15 bg-surface/70 p-0.5 text-[0.75rem]"
          >
            <button
              type="button"
              onClick={() => onModeChange('dot')}
              className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                mode === 'dot'
                  ? 'bg-fg text-night font-semibold'
                  : 'text-fg-2 hover:text-fg'
              }`}
            >
              Dot grid
            </button>
            <button
              type="button"
              onClick={() => onModeChange('ascii')}
              className={`px-2.5 py-1 rounded-full font-mono transition-colors cursor-pointer ${
                mode === 'ascii'
                  ? 'bg-fg text-night font-semibold'
                  : 'text-fg-2 hover:text-fg'
              }`}
            >
              ASCII
            </button>
          </div>

          <div className="flex items-center gap-2 font-mono text-[0.75rem] text-fg-2">
            <span
              aria-hidden="true"
              className={`inline-block h-1.5 w-1.5 rounded-full ${
                isTranscribing
                  ? 'bg-vermilion animate-pulse'
                  : isListeningEmpty
                    ? 'bg-fg-3 animate-pulse'
                    : 'bg-steel'
              }`}
            />
            <span>
              {isTranscribing ? 'Synthesizing' : isListeningEmpty ? 'Scroll to build' : 'Synced'}
            </span>
            <span className="text-fg-3">· {formattedTimer}</span>
          </div>
        </div>

        {/* Interactive Mound Canvas + Right Action Button */}
        <div className="relative flex items-end gap-3">
          <div
            ref={crestRef}
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              hoverNormXRef.current = Math.max(
                0,
                Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width))
              );
            }}
            onPointerLeave={() => {
              hoverNormXRef.current = null;
            }}
            className="relative flex-1 h-[84px] sm:h-[96px] cursor-crosshair overflow-hidden"
            title="Move across the waveform to ripple it"
          >
            <canvas ref={waveCanvasRef} className="block h-full w-full" aria-hidden="true" />
          </div>

          <button
            type="button"
            onClick={onReplay}
            aria-label={isTranscribing ? 'Restart bio voice transition' : 'Replay bio voice transition'}
            title="Replay particle transcription transition"
            className="shrink-0 mb-1 h-10 w-10 rounded-full border border-fg/20 bg-raised/90 text-fg hover:border-fg hover:bg-fg hover:text-night transition-colors flex items-center justify-center cursor-pointer"
          >
            {isTranscribing ? (
              <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ) : (
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
  );
};
