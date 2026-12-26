import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import idleImg from '../assets/cursor/idle.png';
import hoverImg from '../assets/cursor/hover.png';
import clickImg from '../assets/cursor/click.png';

type CursorState = 'idle' | 'hover' | 'click';
type MascotMode = 'off' | 'desktop' | 'mobile';

const SPRITE_ASSETS: { state: CursorState; src: string }[] = [
  { state: 'idle', src: idleImg },
  { state: 'hover', src: hoverImg },
  { state: 'click', src: clickImg },
];

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], .contact-btn, #magnetWrap';
const HIDDEN_OVER_SELECTOR =
  'input, textarea, select, [contenteditable="true"], [role="dialog"]';
const STORAGE_KEY = 'tulsi-mascot-hidden';

const SPEECH_TRIGGERS: { id: string; selector: string; line: string }[] = [
  { id: 'aegis', selector: '[data-mascot-zone="aegis-poster"]', line: 'Try breaking it.' },
  { id: 'dots', selector: '[data-mascot-zone="dots-806"]', line: "That's us!" },
  { id: 'experience', selector: '#experience', line: 'Busy year.' },
  { id: 'sayhello', selector: '#contact', line: "Don't be shy." },
];

const MOBILE_LINES: { id: string; selector: string; line: string }[] = [
  { id: 'projects', selector: '#projects', line: 'Slide through builds.' },
  { id: 'skills', selector: '#services', line: 'Tap a skill to trace.' },
  { id: 'experience', selector: '#experience', line: 'Busy year.' },
  { id: 'wins', selector: '#certifications', line: '1st of 806!' },
  { id: 'sayhello', selector: '#contact', line: "Don't be shy." },
];

const MOBILE_TAP_LINES = [
  'Tap my portrait above!',
  'Ctrl+K or scroll around.',
  'Built with care.',
];

const MascotSprites: React.FC<{
  activeState: CursorState;
  size: number;
  centered?: boolean;
}> = ({ activeState, size, centered = false }) => {
  const animClass =
    activeState === 'click'
      ? 'mascot-click-pop'
      : activeState === 'hover'
      ? 'mascot-hover-bounce'
      : 'mascot-float';
  const posClass = centered ? 'left-1/2 -translate-x-1/2' : 'left-0';

  return (
    <span
      className={`relative block ${animClass}`}
      style={{ height: size, width: size }}
    >
      {SPRITE_ASSETS.map(({ state, src }) => (
        <img
          key={state}
          src={src}
          alt=""
          width={size}
          height={size}
          draggable={false}
          style={{ height: size }}
          className={`pointer-events-none select-none absolute top-0 ${posClass} w-auto max-w-none transition-opacity duration-75 ${
            activeState === state ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
    </span>
  );
};

function readHiddenPref(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function writeHiddenPref(hidden: boolean): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, hidden ? 'true' : 'false');
  } catch {
    // Ignore storage unavailability in private browsing or restricted iframes
  }
}

export const MascotCursor: React.FC = () => {
  const [mode, setMode] = useState<MascotMode>('off');
  const [hiddenByUser, setHiddenByUser] = useState<boolean>(() => readHiddenPref());
  const [cursorState, setCursorState] = useState<CursorState>('idle');
  const [mobileState, setMobileState] = useState<CursorState>('idle');
  const [visible, setVisible] = useState(false);
  const [bubbleText, setBubbleText] = useState<string | null>(null);
  const [mobileBubble, setMobileBubble] = useState<string | null>(null);
  const [flipBubbleLeft, setFlipBubbleLeft] = useState(false);

  const mascotWrapRef = useRef<HTMLDivElement>(null);
  const mascotTiltRef = useRef<HTMLDivElement>(null);
  const pointerDotRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<CursorState>('idle');
  const visibleRef = useRef(false);
  const clickTimerRef = useRef<number>(0);
  const bubbleTimerRef = useRef<number>(0);
  const mobileTimerRef = useRef<number>(0);
  const mobileBubbleTimerRef = useRef<number>(0);
  const mobileTapCountRef = useRef(0);
  const seenZonesRef = useRef<Set<string>>(new Set());
  const seenMobileZonesRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const fineMq = window.matchMedia('(pointer: fine)');
    const hoverMq = window.matchMedia('(any-hover: hover)');
    const narrowMq = window.matchMedia('(max-width: 767px)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncMode = () => {
      if (reducedMq.matches) {
        setMode('off');
      } else if (fineMq.matches && hoverMq.matches && !narrowMq.matches) {
        setMode('desktop');
      } else {
        setMode('mobile');
      }
    };

    syncMode();
    fineMq.addEventListener('change', syncMode);
    hoverMq.addEventListener('change', syncMode);
    narrowMq.addEventListener('change', syncMode);
    reducedMq.addEventListener('change', syncMode);

    return () => {
      fineMq.removeEventListener('change', syncMode);
      hoverMq.removeEventListener('change', syncMode);
      narrowMq.removeEventListener('change', syncMode);
      reducedMq.removeEventListener('change', syncMode);
    };
  }, []);

  useEffect(() => {
    if (mode !== 'desktop' || hiddenByUser) {
      document.documentElement.classList.remove('mascot-cursor-active');
      setVisible(false);
      setBubbleText(null);
      return;
    }

    document.documentElement.classList.add('mascot-cursor-active');
    let rafId = 0;
    let targetX = -200;
    let targetY = -200;
    let currX = targetX;
    let currY = targetY;
    let dotX = targetX;
    let dotY = targetY;
    let smoothTilt = 0;

    const setVisibility = (next: boolean) => {
      if (visibleRef.current === next) return;
      visibleRef.current = next;
      document.documentElement.classList.toggle('mascot-cursor-active', next);
      setVisible(next);
    };

    const resolveHoverState = (target: EventTarget | null): CursorState => {
      if (target instanceof Element && target.closest(INTERACTIVE_SELECTOR)) {
        return 'hover';
      }
      return 'idle';
    };

    const applyState = (next: CursorState) => {
      if (stateRef.current === next) return;
      stateRef.current = next;
      setCursorState(next);
    };

    const maybeSpeak = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return;
      for (const item of SPEECH_TRIGGERS) {
        if (seenZonesRef.current.has(item.id)) continue;
        if (target.closest(item.selector)) {
          seenZonesRef.current.add(item.id);
          window.clearTimeout(bubbleTimerRef.current);
          setBubbleText(item.line);
          bubbleTimerRef.current = window.setTimeout(() => {
            setBubbleText(null);
          }, 2000);
          break;
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        return;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      setFlipBubbleLeft(window.innerWidth - targetX < 210);

      if (e.target instanceof Element && e.target.closest(HIDDEN_OVER_SELECTOR)) {
        setVisibility(false);
        return;
      }

      if (!visibleRef.current) {
        currX = targetX;
        currY = targetY;
        dotX = targetX;
        dotY = targetY;
      }
      setVisibility(true);
      maybeSpeak(e.target);

      if (stateRef.current !== 'click') {
        applyState(resolveHoverState(e.target));
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        return;
      }
      if (e.target instanceof Element && e.target.closest(HIDDEN_OVER_SELECTOR)) {
        return;
      }
      window.clearTimeout(clickTimerRef.current);
      applyState('click');
      clickTimerRef.current = window.setTimeout(() => {
        const el = document.elementFromPoint(targetX, targetY);
        applyState(resolveHoverState(el));
      }, 220);
    };

    const onMouseLeave = () => setVisibility(false);
    const onMouseEnter = () => setVisibility(true);

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      dotX += (targetX - dotX) * 0.82;
      dotY += (targetY - dotY) * 0.82;
      if (pointerDotRef.current) {
        pointerDotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
      }

      const vx = targetX - currX;
      currX += vx * 0.3;
      currY += (targetY - currY) * 0.3;
      const targetTilt = Math.max(-14, Math.min(14, vx * 0.38));
      smoothTilt += (targetTilt - smoothTilt) * 0.25;

      if (mascotWrapRef.current) {
        mascotWrapRef.current.style.transform = `translate3d(${currX + 18}px, ${currY + 18}px, 0)`;
      }
      if (mascotTiltRef.current) {
        mascotTiltRef.current.style.transform = `rotate(${smoothTilt.toFixed(2)}deg)`;
      }
    };

    rafId = requestAnimationFrame(animate);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(clickTimerRef.current);
      window.clearTimeout(bubbleTimerRef.current);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.documentElement.classList.remove('mascot-cursor-active');
      visibleRef.current = false;
    };
  }, [mode, hiddenByUser]);

  // Mobile touch companion: wave and share one-time speech bubbles while scrolling sections
  useEffect(() => {
    if (mode !== 'mobile' || hiddenByUser) {
      setMobileBubble(null);
      setMobileState('idle');
      return;
    }

    const triggerMobileLine = (line: string) => {
      window.clearTimeout(mobileTimerRef.current);
      window.clearTimeout(mobileBubbleTimerRef.current);
      setMobileState('hover');
      setMobileBubble(line);
      mobileTimerRef.current = window.setTimeout(() => setMobileState('idle'), 900);
      mobileBubbleTimerRef.current = window.setTimeout(() => setMobileBubble(null), 2400);
    };

    const onScroll = () => {
      const midY = window.innerHeight * 0.55;
      for (const item of MOBILE_LINES) {
        if (seenMobileZonesRef.current.has(item.id)) continue;
        const el = document.querySelector(item.selector);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= midY && r.bottom >= 80) {
          seenMobileZonesRef.current.add(item.id);
          triggerMobileLine(item.line);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(mobileTimerRef.current);
      window.clearTimeout(mobileBubbleTimerRef.current);
    };
  }, [mode, hiddenByUser]);

  if (mode === 'off') return null;

  const toggleHidden = () => {
    setHiddenByUser((prev) => {
      const next = !prev;
      writeHiddenPref(next);
      return next;
    });
  };

  const handleMobileTap = () => {
    window.clearTimeout(mobileTimerRef.current);
    window.clearTimeout(mobileBubbleTimerRef.current);
    setMobileState('click');
    const line = MOBILE_TAP_LINES[mobileTapCountRef.current % MOBILE_TAP_LINES.length];
    mobileTapCountRef.current += 1;
    setMobileBubble(line);
    mobileTimerRef.current = window.setTimeout(() => {
      setMobileState('hover');
      mobileTimerRef.current = window.setTimeout(() => setMobileState('idle'), 700);
    }, 220);
    mobileBubbleTimerRef.current = window.setTimeout(() => setMobileBubble(null), 2400);
  };

  if (mode === 'mobile') {
    return (
      <>
        {!hiddenByUser ? (
          <div className="fixed bottom-4 right-4 z-40 flex items-center gap-1.5">
            {mobileBubble && (
              <div className="pointer-events-none rounded-md border border-line bg-raised px-2.5 py-1 text-[0.8125rem] font-medium text-fg whitespace-nowrap">
                {mobileBubble}
              </div>
            )}

            <button
              type="button"
              onClick={handleMobileTap}
              aria-label="Mascot companion, tap to wave"
              className="min-h-[44px] min-w-[44px] rounded-full border border-edge bg-raised/95 px-1.5 flex items-center justify-center cursor-pointer"
            >
              <MascotSprites activeState={mobileState} size={34} centered />
            </button>

            <button
              type="button"
              onClick={toggleHidden}
              aria-label="Hide mascot"
              className="min-h-[44px] min-w-[44px] rounded-full border border-line bg-surface/95 flex items-center justify-center text-fg-3 hover:text-fg hover:border-edge transition-colors cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={toggleHidden}
            className="fixed bottom-4 right-4 z-40 rounded-md border border-edge bg-raised px-3 min-h-[44px] text-[0.875rem] font-medium text-fg-2 hover:text-fg hover:border-fg transition-colors cursor-pointer"
          >
            Show mascot
          </button>
        )}
      </>
    );
  }

  return (
    <>
      {!hiddenByUser && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-40 transition-opacity duration-150 ${
            visible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Theme-matched coloured circle pointer replacing the default arrow */}
          <div
            ref={pointerDotRef}
            className="pointer-events-none fixed left-0 top-0 flex items-center justify-center"
            style={{ willChange: 'transform' }}
          >
            <span
              className={`rounded-full border-2 transition-all duration-150 flex items-center justify-center ${
                cursorState === 'click'
                  ? 'h-8 w-8 border-vermilion bg-vermilion/25 scale-75'
                  : cursorState === 'hover'
                  ? 'h-8 w-8 border-vermilion bg-vermilion/15 scale-110'
                  : 'h-5 w-5 border-vermilion/70 bg-vermilion/10 scale-100'
              }`}
            >
              <span
                className={`block rounded-full bg-vermilion transition-transform duration-150 ${
                  cursorState === 'click'
                    ? 'h-2.5 w-2.5 scale-125'
                    : cursorState === 'hover'
                    ? 'h-2 w-2 scale-90'
                    : 'h-2.5 w-2.5 scale-100'
                }`}
              />
            </span>
          </div>

          <div
            ref={mascotWrapRef}
            className="pointer-events-none fixed left-0 top-0"
            style={{ willChange: 'transform' }}
          >
            <div ref={mascotTiltRef} style={{ willChange: 'transform' }}>
              <div className="relative h-[40px]">
                <MascotSprites activeState={cursorState} size={40} />

                {bubbleText && (
                  <div
                    className={`pointer-events-none absolute top-1 rounded-md border border-line bg-raised px-2.5 py-1 text-[0.875rem] font-medium text-fg whitespace-nowrap ${
                      flipBubbleLeft ? 'right-[48px]' : 'left-[48px]'
                    }`}
                  >
                    {bubbleText}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={toggleHidden}
        className="fixed bottom-4 right-4 z-40 rounded-md border border-edge bg-raised px-3 min-h-[44px] text-[0.875rem] font-medium text-fg-2 hover:text-fg hover:border-fg transition-colors cursor-pointer"
      >
        {hiddenByUser ? 'Show mascot' : 'Hide mascot'}
      </button>
    </>
  );
};
