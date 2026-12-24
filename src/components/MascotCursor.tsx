import React, { useEffect, useRef, useState } from 'react';
import idleImg from '../assets/cursor/idle.png';
import hoverImg from '../assets/cursor/hover.png';
import clickImg from '../assets/cursor/click.png';

type CursorState = 'idle' | 'hover' | 'click';

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], .contact-btn, .cursor-pointer, #magnetWrap';

export const MascotCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [cursorState, setCursorState] = useState<CursorState>('idle');
  const [visible, setVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const mascotWrapRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<CursorState>('idle');
  const clickTimerRef = useRef<number>(0);

  useEffect(() => {
    const fineMq = window.matchMedia('(pointer: fine)');
    const hoverMq = window.matchMedia('(any-hover: hover)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const shouldEnable = () => fineMq.matches && hoverMq.matches && !reducedMq.matches;

    let active = false;
    let rafId = 0;
    let isVisible = false;
    let targetX = -200;
    let targetY = -200;
    let currX = targetX;
    let currY = targetY;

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

      // Keep the tiny hotspot dot locked 1:1 to exact pointer coordinates for zero-lag clicking
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX - 3}px, ${targetY - 3}px, 0)`;
      }

      if (!isVisible) {
        currX = targetX;
        currY = targetY;
        isVisible = true;
        setVisible(true);
      }

      if (stateRef.current !== 'click') {
        applyState(resolveHoverState(e.target));
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        return;
      }
      window.clearTimeout(clickTimerRef.current);
      applyState('click');
      clickTimerRef.current = window.setTimeout(() => {
        const el = document.elementFromPoint(targetX, targetY);
        applyState(resolveHoverState(el));
      }, 240);
    };

    const onMouseLeave = () => {
      isVisible = false;
      setVisible(false);
    };

    const onMouseEnter = () => {
      isVisible = true;
      setVisible(true);
    };

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!mascotWrapRef.current) return;

      currX += (targetX - currX) * 0.48;
      currY += (targetY - currY) * 0.48;

      // Position compact 40px mascot neatly below-right of the pinpoint dot
      mascotWrapRef.current.style.transform = `translate3d(${currX + 9}px, ${currY + 9}px, 0)`;
    };

    const start = () => {
      if (active) return;
      active = true;
      setEnabled(true);
      document.body.classList.add('has-mascot-cursor');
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
      document.body.classList.remove('has-mascot-cursor');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      isVisible = false;
      setVisible(false);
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
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Precision 6px hotspot dot at exact pointer coordinates */}
      <div
        ref={dotRef}
        className={`pointer-events-none fixed left-0 top-0 h-[6px] w-[6px] rounded-full transition-colors duration-100 ${
          cursorState === 'click'
            ? 'bg-[#D946EF] scale-75'
            : cursorState === 'hover'
            ? 'bg-[#C084FC]'
            : 'bg-[#D7E2EA]'
        }`}
        style={{
          willChange: 'transform',
          boxShadow: '0 0 0 1px rgba(12, 12, 12, 0.75)',
        }}
      />

      {/* Compact 40px Mascot Companion */}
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
            draggable={false}
            className={`pointer-events-none select-none absolute left-0 top-0 h-[40px] w-auto max-w-none transition-opacity duration-75 ${
              cursorState === 'idle' ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <img
            src={hoverImg}
            alt=""
            draggable={false}
            className={`pointer-events-none select-none absolute left-0 top-0 h-[40px] w-auto max-w-none transition-opacity duration-75 ${
              cursorState === 'hover' ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <img
            src={clickImg}
            alt=""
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
