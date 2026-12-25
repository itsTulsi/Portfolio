import React, { useEffect, useRef, useState } from 'react';
import idleImg from '../assets/cursor/idle.png';
import hoverImg from '../assets/cursor/hover.png';
import clickImg from '../assets/cursor/click.png';

type CursorState = 'idle' | 'hover' | 'click';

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
  const [capable, setCapable] = useState(false);
  const [hiddenByUser, setHiddenByUser] = useState<boolean>(() => readHiddenPref());
  const [cursorState, setCursorState] = useState<CursorState>('idle');
  const [visible, setVisible] = useState(false);
  const [bubbleText, setBubbleText] = useState<string | null>(null);
  const [flipBubbleLeft, setFlipBubbleLeft] = useState(false);

  const mascotWrapRef = useRef<HTMLDivElement>(null);
  const mascotTiltRef = useRef<HTMLDivElement>(null);
  const pointerDotRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<CursorState>('idle');
  const visibleRef = useRef(false);
  const clickTimerRef = useRef<number>(0);
  const bubbleTimerRef = useRef<number>(0);
  const seenZonesRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const fineMq = window.matchMedia('(pointer: fine)');
    const hoverMq = window.matchMedia('(any-hover: hover)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapable = () => {
      setCapable(fineMq.matches && hoverMq.matches && !reducedMq.matches);
    };

    syncCapable();
    fineMq.addEventListener('change', syncCapable);
    hoverMq.addEventListener('change', syncCapable);
    reducedMq.addEventListener('change', syncCapable);

    return () => {
      fineMq.removeEventListener('change', syncCapable);
      hoverMq.removeEventListener('change', syncCapable);
      reducedMq.removeEventListener('change', syncCapable);
    };
  }, []);

  useEffect(() => {
    if (!capable || hiddenByUser) {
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
  }, [capable, hiddenByUser]);

  if (!capable) return null;

  const toggleHidden = () => {
    setHiddenByUser((prev) => {
      const next = !prev;
      writeHiddenPref(next);
      return next;
    });
  };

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
              <div
                className={`relative h-[40px] ${
                  cursorState === 'click'
                    ? 'mascot-click-pop'
                    : cursorState === 'hover'
                    ? 'mascot-hover-bounce'
                    : 'mascot-float'
                }`}
              >
              <img
                src={idleImg}
                alt=""
                width={40}
                height={40}
                draggable={false}
                className={`pointer-events-none select-none absolute left-0 top-0 h-[40px] w-auto max-w-none transition-opacity duration-75 ${
                  cursorState === 'idle' ? 'opacity-100' : 'opacity-0'
                }`}
              />
              <img
                src={hoverImg}
                alt=""
                width={40}
                height={40}
                draggable={false}
                className={`pointer-events-none select-none absolute left-0 top-0 h-[40px] w-auto max-w-none transition-opacity duration-75 ${
                  cursorState === 'hover' ? 'opacity-100' : 'opacity-0'
                }`}
              />
              <img
                src={clickImg}
                alt=""
                width={40}
                height={40}
                draggable={false}
                className={`pointer-events-none select-none absolute left-0 top-0 h-[40px] w-auto max-w-none transition-opacity duration-75 ${
                  cursorState === 'click' ? 'opacity-100' : 'opacity-0'
                }`}
              />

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
