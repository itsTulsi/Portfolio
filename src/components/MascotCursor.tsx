import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import idleImg from '../assets/cursor/idle.png';
import hoverImg from '../assets/cursor/hover.png';
import clickImg from '../assets/cursor/click.png';

type CursorState = 'idle' | 'hover' | 'click';
type MascotMood = 'idle' | 'hover' | 'click' | 'excited' | 'spin' | 'peek';
type Tone = 'vermilion' | 'steel' | 'sand';

type MascotMode = 'off' | 'desktop' | 'mobile';

interface BubblePayload {
  id: number;
  text: string;
  tone: Tone;
}

const SPRITE_ASSETS: { state: CursorState; src: string }[] = [
  { state: 'idle', src: idleImg },
  { state: 'hover', src: hoverImg },
  { state: 'click', src: clickImg },
];

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], .contact-btn, #magnetWrap';
const EXCITED_HOVER_SELECTOR =
  '.contact-btn, .see-projects-btn, #magnetWrap, [aria-label*="case study"], [aria-label="Replay spread"]';
const HIDDEN_OVER_SELECTOR =
  'input, textarea, select, [contenteditable="true"], [role="dialog"]';
const STORAGE_KEY = 'tulsi-mascot-hidden';

interface SpeechPool {
  id: string;
  selector: string;
  tone: Tone;
  lines: string[];
  excited?: boolean;
}

const SPEECH_POOLS: SpeechPool[] = [
  {
    id: 'portrait',
    selector: '#magnetWrap',
    tone: 'vermilion',
    excited: true,
    lines: [
      'Poke her nose!',
      'Try pulling her hair!',
      'Drag gently — she reacts!',
      'Double-click anywhere too!',
    ],
  },
  {
    id: 'aegis',
    selector: '[data-mascot-zone="aegis-poster"]',
    tone: 'steel',
    lines: ['Try breaking Aegis!', 'Spot the toxic chain?', 'MCP capability graph live.'],
  },
  {
    id: 'dots',
    selector: '[data-mascot-zone="dots-806"]',
    tone: 'sand',
    excited: true,
    lines: ["That's us — 1st of 806!", 'NitroStack × MCP winners!', 'One wild hackathon sprint.'],
  },
  {
    id: 'cta',
    selector: '.contact-btn, .see-projects-btn',
    tone: 'vermilion',
    excited: true,
    lines: ["Let's build something!", 'Two-line emails work great.', 'Jump right in!'],
  },
  {
    id: 'ctrlk',
    selector: '[aria-label*="command palette"]',
    tone: 'steel',
    lines: ['Fast jump with Ctrl+K!', 'Search builds & shortcuts.'],
  },
  {
    id: 'theme',
    selector: '[aria-label*="theme"]',
    tone: 'sand',
    lines: ['Ooh, switching themes?', 'Check light & dark palettes!'],
  },
  {
    id: 'about',
    selector: '#about',
    tone: 'steel',
    lines: ['Scroll to watch Voice AI build!', 'Click the floppy stack too!', 'Try tapping the 3D icons.'],
  },
  {
    id: 'projects',
    selector: '#projects button, #projects [role="button"]',
    tone: 'vermilion',
    lines: ['Drag cards up or down!', 'Click any screen for notes.', '6 shipped builds inside!'],
  },
  {
    id: 'skills',
    selector: '#services button',
    tone: 'steel',
    lines: ['Click a skill to trace!', 'Watch the connections glow.', 'Map links every project!'],
  },
  {
    id: 'experience',
    selector: '#experience button',
    tone: 'sand',
    lines: ['Click a row to expand!', 'Busy year at SRMIST.', 'Built across 5 teams!'],
  },
  {
    id: 'wins',
    selector: '#certifications button, #certifications [tabindex]',
    tone: 'sand',
    lines: ['Scroll or drag sideways!', 'Watch that 3D CD unfurl.', '5 hackathon wins & honors!'],
  },
  {
    id: 'sayhello',
    selector: '#contact a, #contact button',
    tone: 'vermilion',
    excited: true,
    lines: ["Don't be shy — say hi!", 'Email copies in one click.', 'Ready to ship together!'],
  },
];

const DBLCLICK_LINES = ['Wheee!! 360°!', 'Spin move unlocked!', 'Turbo mascot!', 'Hello there!!'];
const STREAK_LINES = ['Click speedrun?!', 'Combo ×4!', 'Steady, turbo clicker!'];
const IDLE_PEEK_LINES = [
  'Psst — press Ctrl+K anytime!',
  'Try scrolling sideways in Wins!',
  'Double-click for a spin!',
  'Poke Tulsi in the Hero section!',
];

const MOBILE_SCROLL_LINES: { id: string; selector: string; line: string; tone: Tone }[] = [
  { id: 'about', selector: '#about', line: 'Watch Voice AI type live!', tone: 'steel' },
  { id: 'focus', selector: '#focus', line: 'Teams & stack converge.', tone: 'sand' },
  { id: 'projects', selector: '#projects', line: 'Slide through 6 builds!', tone: 'vermilion' },
  { id: 'skills', selector: '#services', line: 'Tap a skill to trace.', tone: 'steel' },
  { id: 'experience', selector: '#experience', line: 'Tap any role for details!', tone: 'sand' },
  { id: 'wins', selector: '#certifications', line: '1st of 806 — swipe right!', tone: 'vermilion' },
  { id: 'process', selector: '#process', line: 'Discover to Docker.', tone: 'steel' },
  { id: 'sayhello', selector: '#contact', line: "Don't be shy — say hi!", tone: 'vermilion' },
];

const MOBILE_TAP_LINES = [
  'Hey! Tap again for a spin!',
  'Ctrl+K or swipe around!',
  'Wheee!! 360° flip!',
  'Poke my hero portrait!',
  'Swipe the Wins cards too!',
];

const spriteForMood = (mood: MascotMood): CursorState => {
  if (mood === 'click' || mood === 'spin') return 'click';
  if (mood === 'hover' || mood === 'excited') return 'hover';
  return 'idle';
};

const animClassForMood = (mood: MascotMood): string => {
  switch (mood) {
    case 'spin':
      return 'mascot-spin-jump';
    case 'click':
      return 'mascot-click-pop';
    case 'excited':
      return 'mascot-excited';
    case 'hover':
      return 'mascot-hover-bounce';
    case 'peek':
      return 'mascot-peek';
    default:
      return 'mascot-float';
  }
};

const MascotSprites: React.FC<{
  mood: MascotMood;
  size: number;
  centered?: boolean;
}> = ({ mood, size, centered = false }) => {
  const activeState = spriteForMood(mood);
  const animClass = animClassForMood(mood);
  const posClass = centered ? 'left-1/2 -translate-x-1/2' : 'left-0';
  const showSparks = mood === 'spin' || mood === 'excited';

  return (
    <span
      className={`relative block ${animClass}`}
      style={{ height: size, width: size }}
    >
      {showSparks && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1 -right-1 h-1.5 w-1.5 rounded-full bg-vermilion animate-ping"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 -left-1 h-1.5 w-1.5 rounded-full bg-sand"
          />
        </>
      )}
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

/** Fast incremental reveal inside the speech pill so every line enters like live dialogue. */
const TypedBubbleText: React.FC<{ text: string }> = ({ text }) => {
  const [shownCount, setShownCount] = useState(0);

  useEffect(() => {
    setShownCount(0);
    let idx = 0;
    const stepMs = Math.max(10, Math.min(20, Math.round(210 / Math.max(1, text.length))));
    const timer = window.setInterval(() => {
      idx += 1;
      setShownCount(idx);
      if (idx >= text.length) window.clearInterval(timer);
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [text]);

  return <span>{text.slice(0, shownCount)}</span>;
};

const SpeechBubble: React.FC<{
  bubble: BubblePayload;
  className?: string;
  tailSide?: 'left' | 'right';
}> = ({ bubble, className = '', tailSide = 'left' }) => {
  const dotClass =
    bubble.tone === 'vermilion'
      ? 'bg-vermilion'
      : bubble.tone === 'steel'
      ? 'bg-steel'
      : 'bg-sand';

  return (
    <div
      key={bubble.id}
      className={`mascot-bubble-in pointer-events-none relative rounded-lg border border-edge bg-raised/95 px-2.5 py-1.5 text-[0.8125rem] sm:text-[0.875rem] font-medium text-fg whitespace-nowrap shadow-[0_10px_28px_rgb(var(--rgb-night)/0.6)] flex items-center gap-2 ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full shrink-0 ${dotClass}`}
      />
      <TypedBubbleText text={bubble.text} />
      <span
        aria-hidden="true"
        className={`absolute top-1/2 -translate-y-1/2 w-2 h-2 rotate-45 bg-raised border-edge ${
          tailSide === 'left'
            ? '-left-[5px] border-l border-b'
            : '-right-[5px] border-r border-t'
        }`}
      />
    </div>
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
    // Ignore storage unavailability
  }
}

export const MascotCursor: React.FC = () => {
  const [mode, setMode] = useState<MascotMode>('off');
  const [hiddenByUser, setHiddenByUser] = useState<boolean>(() => readHiddenPref());
  const [mood, setMood] = useState<MascotMood>('idle');
  const [clickBurstId, setClickBurstId] = useState<number>(0);
  const [mobileMood, setMobileMood] = useState<MascotMood>('idle');
  const [visible, setVisible] = useState(false);
  const [bubble, setBubble] = useState<BubblePayload | null>(null);
  const [mobileBubble, setMobileBubble] = useState<BubblePayload | null>(null);
  const [flipBubbleLeft, setFlipBubbleLeft] = useState(false);

  const mascotWrapRef = useRef<HTMLDivElement>(null);
  const mascotTiltRef = useRef<HTMLDivElement>(null);
  const pointerDotRef = useRef<HTMLDivElement>(null);
  const moodRef = useRef<MascotMood>('idle');
  const visibleRef = useRef(false);
  const clickTimerRef = useRef<number>(0);
  const spinTimerRef = useRef<number>(0);
  const bubbleTimerRef = useRef<number>(0);
  const idleTimerRef = useRef<number>(0);
  const mobileTimerRef = useRef<number>(0);
  const mobileBubbleTimerRef = useRef<number>(0);
  const mobileTapCountRef = useRef(0);
  const bubbleIdRef = useRef(0);
  const poolIndexRef = useRef<Record<string, number>>({});
  const poolCooldownRef = useRef<Record<string, number>>({});
  const lastSpokeAtRef = useRef<number>(0);
  const recentClicksRef = useRef<number[]>([]);
  const idleTipIdxRef = useRef(0);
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
      setBubble(null);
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

    const applyMood = (next: MascotMood) => {
      if (moodRef.current === next) return;
      moodRef.current = next;
      setMood(next);
    };

    const resolveHoverMood = (target: EventTarget | null): MascotMood => {
      if (!(target instanceof Element)) return 'idle';
      if (target.closest(EXCITED_HOVER_SELECTOR)) return 'excited';
      if (target.closest(INTERACTIVE_SELECTOR)) return 'hover';
      return 'idle';
    };

    const speak = (text: string, tone: Tone = 'vermilion', duration = 2600) => {
      window.clearTimeout(bubbleTimerRef.current);
      bubbleIdRef.current += 1;
      lastSpokeAtRef.current = performance.now();
      setBubble({ id: bubbleIdRef.current, text, tone });
      bubbleTimerRef.current = window.setTimeout(() => {
        setBubble(null);
      }, duration);
    };

    const maybeSpeakZone = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return;
      const now = performance.now();
      if (now - lastSpokeAtRef.current < 2400) return;

      for (const pool of SPEECH_POOLS) {
        if (!target.closest(pool.selector)) continue;
        const nextAllowed = poolCooldownRef.current[pool.id] ?? 0;
        if (now < nextAllowed) break;

        const idx = poolIndexRef.current[pool.id] ?? 0;
        const line = pool.lines[idx % pool.lines.length];
        poolIndexRef.current[pool.id] = idx + 1;
        poolCooldownRef.current[pool.id] = now + 10000;
        speak(line, pool.tone);
        break;
      }
    };

    const resetIdlePeek = () => {
      window.clearTimeout(idleTimerRef.current);
      if (moodRef.current === 'peek') {
        const el = document.elementFromPoint(targetX, targetY);
        applyMood(resolveHoverMood(el));
      }
      idleTimerRef.current = window.setTimeout(() => {
        if (!visibleRef.current) return;
        if (moodRef.current === 'idle') {
          applyMood('peek');
          if (performance.now() - lastSpokeAtRef.current > 9000) {
            const line = IDLE_PEEK_LINES[idleTipIdxRef.current % IDLE_PEEK_LINES.length];
            idleTipIdxRef.current += 1;
            speak(line, 'steel', 2800);
          }
        }
      }, 6500);
    };

    const triggerSpin = (line?: string, tone: Tone = 'sand') => {
      window.clearTimeout(spinTimerRef.current);
      window.clearTimeout(clickTimerRef.current);
      applyMood('spin');
      if (line) speak(line, tone, 2500);
      spinTimerRef.current = window.setTimeout(() => {
        const el = document.elementFromPoint(targetX, targetY);
        applyMood(resolveHoverMood(el));
      }, 620);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        return;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      setFlipBubbleLeft(window.innerWidth - targetX < 245);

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
      resetIdlePeek();
      maybeSpeakZone(e.target);

      if (moodRef.current !== 'click' && moodRef.current !== 'spin') {
        applyMood(resolveHoverMood(e.target));
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        return;
      }
      if (e.target instanceof Element && e.target.closest(HIDDEN_OVER_SELECTOR)) {
        return;
      }

      setClickBurstId((n) => n + 1);
      resetIdlePeek();

      const now = performance.now();
      recentClicksRef.current = recentClicksRef.current.filter((t) => now - t < 2200);
      recentClicksRef.current.push(now);

      if (recentClicksRef.current.length >= 4) {
        recentClicksRef.current = [];
        const line = STREAK_LINES[Math.floor(Math.random() * STREAK_LINES.length)];
        triggerSpin(line, 'vermilion');
        return;
      }

      if (moodRef.current === 'spin') return;
      window.clearTimeout(clickTimerRef.current);
      applyMood('click');
      clickTimerRef.current = window.setTimeout(() => {
        if (moodRef.current === 'spin') return;
        const el = document.elementFromPoint(targetX, targetY);
        applyMood(resolveHoverMood(el));
      }, 240);
    };

    const onDoubleClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest(HIDDEN_OVER_SELECTOR)) {
        return;
      }
      const line = DBLCLICK_LINES[Math.floor(Math.random() * DBLCLICK_LINES.length)];
      triggerSpin(line, 'sand');
    };

    const onPortraitInteract = (e: Event) => {
      const detail = (e as CustomEvent<{ type?: string; zone?: string }>).detail;
      if (!detail || performance.now() - lastSpokeAtRef.current < 1500) return;
      if (detail.type === 'pull') {
        triggerSpin('Whoa, stretchy cheeks!', 'vermilion');
      } else if (detail.zone === 'hair') {
        speak('Nice new hair vibe!', 'steel', 2200);
      } else if (detail.zone === 'nose') {
        speak('Boop! Haha!', 'vermilion', 2000);
      }
    };

    const onMouseLeave = () => {
      window.clearTimeout(idleTimerRef.current);
      setVisibility(false);
    };
    const onMouseEnter = () => {
      setVisibility(true);
      resetIdlePeek();
    };

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      dotX += (targetX - dotX) * 0.84;
      dotY += (targetY - dotY) * 0.84;
      if (pointerDotRef.current) {
        pointerDotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
      }

      const vx = targetX - currX;
      currX += vx * 0.3;
      currY += (targetY - currY) * 0.3;
      const targetTilt = Math.max(-16, Math.min(16, vx * 0.42));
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
    window.addEventListener('dblclick', onDoubleClick, { passive: true });
    window.addEventListener('portrait-interact', onPortraitInteract);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(clickTimerRef.current);
      window.clearTimeout(spinTimerRef.current);
      window.clearTimeout(bubbleTimerRef.current);
      window.clearTimeout(idleTimerRef.current);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('dblclick', onDoubleClick);
      window.removeEventListener('portrait-interact', onPortraitInteract);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.documentElement.classList.remove('mascot-cursor-active');
      visibleRef.current = false;
    };
  }, [mode, hiddenByUser]);

  // Mobile companion: react smoothly while scrolling sections and tapping
  useEffect(() => {
    if (mode !== 'mobile' || hiddenByUser) {
      setMobileBubble(null);
      setMobileMood('idle');
      return;
    }

    const triggerMobileLine = (line: string, tone: Tone) => {
      window.clearTimeout(mobileTimerRef.current);
      window.clearTimeout(mobileBubbleTimerRef.current);
      bubbleIdRef.current += 1;
      setMobileMood('excited');
      setMobileBubble({ id: bubbleIdRef.current, text: line, tone });
      mobileTimerRef.current = window.setTimeout(() => setMobileMood('idle'), 950);
      mobileBubbleTimerRef.current = window.setTimeout(() => setMobileBubble(null), 2600);
    };

    const onScroll = () => {
      const midY = window.innerHeight * 0.55;
      for (const item of MOBILE_SCROLL_LINES) {
        if (seenMobileZonesRef.current.has(item.id)) continue;
        const el = document.querySelector(item.selector);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= midY && r.bottom >= 80) {
          seenMobileZonesRef.current.add(item.id);
          triggerMobileLine(item.line, item.tone);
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
    const tapIdx = mobileTapCountRef.current;
    mobileTapCountRef.current += 1;
    const isSpin = tapIdx % 3 === 2;

    setMobileMood(isSpin ? 'spin' : 'click');
    bubbleIdRef.current += 1;
    const line = MOBILE_TAP_LINES[tapIdx % MOBILE_TAP_LINES.length];
    setMobileBubble({
      id: bubbleIdRef.current,
      text: line,
      tone: isSpin ? 'sand' : 'vermilion',
    });

    mobileTimerRef.current = window.setTimeout(
      () => {
        setMobileMood('hover');
        mobileTimerRef.current = window.setTimeout(() => setMobileMood('idle'), 750);
      },
      isSpin ? 620 : 240,
    );
    mobileBubbleTimerRef.current = window.setTimeout(() => setMobileBubble(null), 2600);
  };

  const pointerRingTone =
    mood === 'spin'
      ? 'h-9 w-9 border-sand bg-sand/20 scale-110'
      : mood === 'click'
      ? 'h-8 w-8 border-vermilion bg-vermilion/25 scale-75'
      : mood === 'excited'
      ? 'h-8 w-8 border-vermilion bg-vermilion/20 scale-125'
      : mood === 'hover'
      ? 'h-8 w-8 border-vermilion bg-vermilion/15 scale-110'
      : 'h-5 w-5 border-vermilion/70 bg-vermilion/10 scale-100';

  if (mode === 'mobile') {
    return (
      <>
        {!hiddenByUser ? (
          <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
            {mobileBubble && <SpeechBubble bubble={mobileBubble} tailSide="right" />}

            <button
              type="button"
              onClick={handleMobileTap}
              aria-label="Mascot companion, tap to wave or spin"
              className="min-h-[44px] min-w-[44px] rounded-full border border-edge bg-raised/95 px-1.5 flex items-center justify-center cursor-pointer"
            >
              <MascotSprites mood={mobileMood} size={34} centered />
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
          {/* Theme-matched pointer reticle + expanding click ripple */}
          <div
            ref={pointerDotRef}
            className="pointer-events-none fixed left-0 top-0 flex items-center justify-center"
            style={{ willChange: 'transform' }}
          >
            {clickBurstId > 0 && (
              <span
                key={clickBurstId}
                className="mascot-click-ripple absolute h-7 w-7 rounded-full border border-vermilion/80"
              />
            )}
            <span
              className={`rounded-full border-2 transition-all duration-150 flex items-center justify-center ${pointerRingTone}`}
            >
              <span
                className={`block rounded-full transition-transform duration-150 ${
                  mood === 'spin'
                    ? 'h-2.5 w-2.5 bg-sand scale-125'
                    : mood === 'click'
                    ? 'h-2.5 w-2.5 bg-vermilion scale-125'
                    : mood === 'hover' || mood === 'excited'
                    ? 'h-2 w-2 bg-vermilion scale-90'
                    : 'h-2.5 w-2.5 bg-vermilion scale-100'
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
              <div className="relative h-[42px]">
                <MascotSprites mood={mood} size={42} />

                {bubble && (
                  <SpeechBubble
                    bubble={bubble}
                    tailSide={flipBubbleLeft ? 'right' : 'left'}
                    className={`absolute top-1 ${
                      flipBubbleLeft ? 'right-[52px]' : 'left-[52px]'
                    }`}
                  />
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
