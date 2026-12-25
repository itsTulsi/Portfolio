import React, { useEffect, useRef, useState } from 'react';
import idleImg from '../assets/cursor/idle.png';
import hoverImg from '../assets/cursor/hover.png';
import clickImg from '../assets/cursor/click.png';

type CursorState = 'idle' | 'hover' | 'click';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], .contact-btn, #magnetWrap';
const HIDDEN_OVER_SELECTOR =
  'input, textarea, select, [contenteditable="true"], [role="dialog"]';

export const MascotCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [cursorState, setCursorState] = useState<CursorState>('idle');
  const [visible, setVisible] = useState(false);

  const mascotWrapRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<CursorState>('idle');
  const visibleRef = useRef(false);
  const clickTimerRef = useRef<number>(0);

  useEffect(() => {
    const fineMq = window.matchMedia('(pointer: fine)');
    const hoverMq = window.matchMedia('(any-hover: hover)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const shouldEnable = () => fineMq.matches && hoverMq.matches && !reducedMq.matches;

    let active = false;
    let rafId = 0;
    let targetX = -200;
    let targetY = -200;
    let currX = targetX;
    let currY = targetY;

    const setVisibility = (next: boolean) => {
      if (visibleRef.current === next) return;
      visibleRef.current = next;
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

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        return;
      }
      targetX = e.clientX;
      targetY = e.clientY;

      if (e.target instanceof Element && e.target.closest(HIDDEN_OVER_SELECTOR)) {
        setVisibility(false);
        return;
      }

      if (!visibleRef.current) {
        currX = targetX;
        currY = targetY;
      }
      setVisibility(true);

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
      if (!mascotWrapRef.current) return;

      currX += (targetX - currX) * 0.35;
      currY += (targetY - currY) * 0.35;

      mascotWrapRef.current.style.transform = `translate3d(${currX + 14}px, ${currY + 14}px, 0)`;
    };

    const start = () => {
      if (active) return;
      active = true;
      setEnabled(true);
      rafId = requestAnimationFrame(animate);
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
      document.addEventListener('mouseleave', onMouseLeave);
      document.addEventListener('mouseenter', onMouseEnter);
    };

    const stop = () => {
      if (!active) return;
      active = false;
      cancelAnimationFrame(rafId);
      window.clearTimeout(clickTimerRef.current);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      setVisibility(false);
      setEnabled(false);
    };

    const syncCapability = () => {
      if (shouldEnable()) start();
      else stop();
    };

    syncCapability();
    fineMq.addEventListener('change', syncCapability);
    hoverMq.addEventListener('change', syncCapability);
    reducedMq.addEventListener('change', syncCapability);

    return () => {
      fineMq.removeEventListener('change', syncCapability);
      hoverMq.removeEventListener('change', syncCapability);
      reducedMq.removeEventListener('change', syncCapability);
      stop();
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-40 transition-opacity duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={mascotWrapRef}
        className="pointer-events-none fixed left-0 top-0"
        style={{ willChange: 'transform' }}
      >
        <div
          className={`relative h-[40px] mascot-float ${
            cursorState === 'click' ? 'mascot-click-pop' : ''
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
        </div>
      </div>
    </div>
  );
};
