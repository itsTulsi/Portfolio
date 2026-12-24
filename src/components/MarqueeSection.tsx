import React, { useEffect, useRef, useState } from 'react';
import srmAskImg from '../assets/marquee/01-srm-ask-mascot-chat.png';
import srmHuntImg from '../assets/marquee/02-srm-daily-campus-hunt-modal.png';
import srmPaletteImg from '../assets/marquee/03-srm-ctrl-k-command-palette.png';
import aegisJsonImg from '../assets/marquee/04-aegis-mcp-json-config-importer.png';
import aegisGraphImg from '../assets/marquee/05-aegis-capability-graph-explain.png';
import recallifyTracebackImg from '../assets/marquee/06-recallify-python-traceback-capture.png';
import recallifyFixImg from '../assets/marquee/07-recallify-ai-troubleshooting-fix.png';
import recallifyDiagramImg from '../assets/marquee/08-recallify-diagram-box-inspector.png';
import ecoscanGlobeImg from '../assets/marquee/09-ecoscan-globe-auth-card.png';
import qnoiseScopeImg from '../assets/marquee/10-qnoise-rotary-knob-oscilloscope.png';
import qnoiseCompareImg from '../assets/marquee/11-qnoise-rlc-vs-neural-comparator.png';
import qnoiseEsp32Img from '../assets/marquee/12-qnoise-esp32-hil-schematic.png';

type InternalMotionEffect = 'chat' | 'beacon' | 'palette' | 'cyber' | 'ocr' | 'globe' | 'scope';

interface MarqueeTile {
  src: string;
  label: string;
  effect: InternalMotionEffect;
  delay: string;
  imgClass?: string;
}

const MARQUEE_TILES: MarqueeTile[] = [
  {
    src: srmAskImg,
    label: 'Ask SRM AI Assistant',
    effect: 'chat',
    delay: '0s',
  },
  {
    src: srmHuntImg,
    label: 'Daily Campus Hunt',
    effect: 'beacon',
    delay: '-1.5s',
  },
  {
    src: srmPaletteImg,
    label: 'Command Palette',
    effect: 'palette',
    delay: '-3s',
  },
  {
    src: aegisJsonImg,
    label: 'Aegis MCP JSON Audit',
    effect: 'cyber',
    delay: '-0.8s',
  },
  {
    src: aegisGraphImg,
    label: 'Capability Graph Paths',
    effect: 'cyber',
    delay: '-2.2s',
  },
  {
    src: recallifyTracebackImg,
    label: 'Traceback Capture',
    effect: 'ocr',
    delay: '-1.1s',
  },
  {
    src: recallifyFixImg,
    label: 'Hybrid AI Troubleshooting',
    effect: 'ocr',
    delay: '-2.5s',
  },
  {
    src: recallifyDiagramImg,
    label: 'Diagram Equation Inspector',
    effect: 'ocr',
    delay: '-0.4s',
  },
  {
    src: ecoscanGlobeImg,
    label: 'EcoScan Global Telemetry',
    effect: 'globe',
    delay: '-1.8s',
  },
  {
    src: qnoiseScopeImg,
    label: 'Quantum Noise Oscilloscope',
    effect: 'scope',
    delay: '-0.9s',
  },
  {
    src: qnoiseCompareImg,
    label: 'RLC vs Neural Predictor',
    effect: 'scope',
    delay: '-2.1s',
  },
  {
    src: qnoiseEsp32Img,
    label: 'ESP32-S3 HIL Schematic',
    effect: 'scope',
    delay: '-1.4s',
  },
];

const ROW_1_BASE = MARQUEE_TILES.slice(0, 6);
const ROW_2_BASE = MARQUEE_TILES.slice(6);

const ROW_1_ITEMS = [...ROW_1_BASE, ...ROW_1_BASE, ...ROW_1_BASE];
const ROW_2_ITEMS = [...ROW_2_BASE, ...ROW_2_BASE, ...ROW_2_BASE];

const MarqueeTileCard: React.FC<{ tile: MarqueeTile; tileKey: string }> = ({ tile, tileKey }) => {
  const isTallPortrait = tile.effect === 'chat';

  return (
    <div
      key={tileKey}
      className="relative w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden border border-white/10 bg-[#111115] group transition-colors duration-300 hover:border-[#BBCCD7]/45"
    >
      {/* Internal animated screenshot layer */}
      <img
        src={tile.src}
        alt={tile.label}
        loading="lazy"
        style={{ animationDelay: tile.delay }}
        className={
          isTallPortrait
            ? 'w-full h-[145%] object-cover object-top marquee-img-pan-y select-none'
            : tile.effect === 'cyber' || tile.effect === 'scope'
              ? 'w-full h-full object-cover marquee-img-kb-b select-none'
              : 'w-full h-full object-cover marquee-img-kb-a select-none'
        }
      />

      {/* Effect 1: Ask SRM Chat typing pulse + soft sheen */}
      {tile.effect === 'chat' && (
        <>
          <div
            aria-hidden="true"
            style={{ animationDelay: tile.delay }}
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-purple-300/15 to-transparent marquee-sheen-sweep"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 right-3.5 flex items-center gap-1 rounded-full bg-black/70 border border-purple-400/35 px-2.5 py-1 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-ping" />
            <span className="text-[10px] font-medium uppercase tracking-wider text-purple-200">
              Live Chat
            </span>
          </div>
        </>
      )}

      {/* Effect 2: Beacon amber shimmer over Daily Hunt CTA */}
      {tile.effect === 'beacon' && (
        <>
          <div
            aria-hidden="true"
            style={{ animationDelay: tile.delay }}
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-amber-300/15 to-transparent marquee-sheen-sweep"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-12 left-1/2 -translate-x-1/2 h-16 w-48 rounded-full border border-amber-300/40 marquee-sonar"
          />
        </>
      )}

      {/* Effect 3: Command Palette horizontal spotlight sweep */}
      {tile.effect === 'palette' && (
        <div
          aria-hidden="true"
          style={{ animationDelay: tile.delay }}
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent marquee-sheen-sweep"
        />
      )}

      {/* Effect 4: Aegis vertical security scanline + threat pulse */}
      {tile.effect === 'cyber' && (
        <>
          <div
            aria-hidden="true"
            style={{ animationDelay: tile.delay }}
            className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-rose-500/20 to-rose-400/45 border-b border-rose-400/70 marquee-beam-y"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 right-3.5 h-2 w-2 rounded-full bg-rose-400 animate-pulse shadow-[0_0_10px_rgba(251,113,133,0.9)]"
          />
        </>
      )}

      {/* Effect 5: Recallify OCR focus bracket + shimmer ray */}
      {tile.effect === 'ocr' && (
        <>
          <div
            aria-hidden="true"
            style={{ animationDelay: tile.delay }}
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-sky-300/15 to-transparent marquee-sheen-sweep"
          />
          <div
            aria-hidden="true"
            style={{ animationDelay: tile.delay }}
            className="pointer-events-none absolute right-6 bottom-6 w-28 h-16 rounded-lg border border-sky-400/60 bg-sky-400/5 marquee-ocr-box"
          />
        </>
      )}

      {/* Effect 6: EcoScan emerald globe sonar rings */}
      {tile.effect === 'globe' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[23%] top-[52%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
        >
          <span
            style={{ animationDelay: tile.delay }}
            className="h-28 w-28 rounded-full border border-emerald-400/55 marquee-sonar"
          />
          <span
            style={{ animationDelay: '-1.4s' }}
            className="absolute h-20 w-20 rounded-full border border-emerald-300/45 marquee-sonar"
          />
        </div>
      )}

      {/* Effect 7: QBitX oscilloscope tracer sweep bar */}
      {tile.effect === 'scope' && (
        <div
          aria-hidden="true"
          style={{ animationDelay: tile.delay }}
          className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-transparent via-cyan-400/20 to-cyan-300/55 border-r border-cyan-300/80 marquee-beam-x"
        />
      )}

      {/* Subtle hover caption badge */}
      <div className="pointer-events-none absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-full border border-white/15 bg-black/75 backdrop-blur-md px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#D7E2EA]">
        {tile.label}
      </div>
    </div>
  );
};

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const updateOffset = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.offsetTop;
      const nextOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(nextOffset);
    };

    updateOffset();
    window.addEventListener('scroll', updateOffset, { passive: true });
    window.addEventListener('resize', updateOffset, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateOffset);
      window.removeEventListener('resize', updateOffset);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="highlights"
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div className="flex justify-center overflow-hidden">
          <div
            className="flex gap-3 shrink-0"
            style={{
              transform: `translateX(${offset - 200}px)`,
              willChange: 'transform',
            }}
          >
            {ROW_1_ITEMS.map((tile, i) => (
              <MarqueeTileCard key={`r1-${i}`} tileKey={`r1-${i}`} tile={tile} />
            ))}
          </div>
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div className="flex justify-center overflow-hidden">
          <div
            className="flex gap-3 shrink-0"
            style={{
              transform: `translateX(${-(offset - 200)}px)`,
              willChange: 'transform',
            }}
          >
            {ROW_2_ITEMS.map((tile, i) => (
              <MarqueeTileCard key={`r2-${i}`} tileKey={`r2-${i}`} tile={tile} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
