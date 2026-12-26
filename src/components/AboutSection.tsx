import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { FadeIn } from './FadeIn';
import { AboutBackground } from './AboutBackground';
import {
  VoiceBioParagraph,
  VoiceAboutConsole,
  type WaveformMode,
} from './AboutVoiceTransition';
import {
  AegisArtifact,
  RecallifyArtifact,
  EcoScanArtifact,
  QBitXArtifact,
} from './AboutProjectArtifacts';

const ABOUT_P1 =
  'I like problems where the obvious answer is not quite right. That led me to agent security, where every permission looks reasonable until you see two of them together.';
const ABOUT_P2 =
  "I'm in my second year of B.Tech CSE (Cloud Computing) at SRMIST, with a 9.3 CGPA. I build web interfaces with SRM Insider and dBug Labs, and I learn fastest by shipping something, breaking it and fixing it.";

const P1_HIGHLIGHTS = new Set(['agent', 'security,']);
const P2_HIGHLIGHTS = new Set(['9.3', 'CGPA.']);
const SYNTHESIS_DURATION_MS = 3800;

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const crestRef = useRef<HTMLDivElement>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null);
  const wordElementsRef = useRef<Map<number, HTMLSpanElement>>(new Map());
  const hasTriggeredOnScrollRef = useRef(false);

  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isInView, setIsInView] = useState(false);
  const [mode, setMode] = useState<WaveformMode>('dot');
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [runId, setRunId] = useState(0);
  const [progressNum, setProgressNum] = useState(prefersReducedMotion ? 1 : 0);

  const p1Words = useMemo(() => ABOUT_P1.split(' '), []);
  const p2Words = useMemo(() => ABOUT_P2.split(' '), []);
  const totalWords = p1Words.length + p2Words.length;

  // Watch page scroll position around #about:
  // - Above #about (progress == 0): keep bio blank ("Listening...")
  // - As user scrolls into #about (progress > 0): automatically launch full Dot-grid synthesis (0 -> 1)
  // - If user scrolls all the way back above #about: reset cleanly to blank so next scroll-down rebuilds
  const { scrollY } = useScroll();

  const startSynthesisRun = useCallback(() => {
    if (prefersReducedMotion) return;
    setProgressNum(0);
    setIsSynthesizing(true);
    setRunId((id) => id + 1);
  }, [prefersReducedMotion]);

  const checkScrollTrigger = useCallback(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const vh = window.innerHeight || 900;

    // Reset back to blank Listening state when scrolled cleanly back above #about
    if (rect.top > vh * 0.86) {
      if (hasTriggeredOnScrollRef.current || progressNum > 0 || isSynthesizing) {
        hasTriggeredOnScrollRef.current = false;
        setIsSynthesizing(false);
        setProgressNum(0);
      }
      return;
    }

    // Trigger full automatic synthesis once #about (plus bottom waveform) reaches the reading zone
    if (!hasTriggeredOnScrollRef.current && rect.top <= vh * 0.52 && rect.bottom >= 140) {
      hasTriggeredOnScrollRef.current = true;
      startSynthesisRun();
    }
  }, [prefersReducedMotion, progressNum, isSynthesizing, startSynthesisRun]);

  useMotionValueEvent(scrollY, 'change', checkScrollTrigger);

  // Check on mount too in case user loads straight at #about
  useEffect(() => {
    checkScrollTrigger();
  }, [checkScrollTrigger]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useSpring(rawX, { stiffness: 120, damping: 20 });
  const mouseY = useSpring(rawY, { stiffness: 120, damping: 20 });

  const registerWordEl = useCallback((globalIdx: number, el: HTMLSpanElement | null) => {
    if (el) wordElementsRef.current.set(globalIdx, el);
    else wordElementsRef.current.delete(globalIdx);
  }, []);

  const triggerReplay = useCallback(() => {
    hasTriggeredOnScrollRef.current = true;
    startSynthesisRun();
  }, [startSynthesisRun]);

  const handleModeChange = useCallback(
    (nextMode: WaveformMode) => {
      setMode(nextMode);
      hasTriggeredOnScrollRef.current = true;
      startSynthesisRun();
    },
    [startSynthesisRun]
  );

  // Track viewport visibility so offscreen 60fps canvas rAF pauses automatically
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.06 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Automatic Voice-AI synthesis sweep (runs 0 -> 1 over SYNTHESIS_DURATION_MS on scroll entry, Replay, or mode toggle)
  useEffect(() => {
    if (prefersReducedMotion) {
      setProgressNum(1);
      setIsSynthesizing(false);
      return;
    }
    if (!isSynthesizing || runId === 0) return;

    let rafId = 0;
    const startTs = performance.now();

    const step = (now: number) => {
      const ratio = Math.min(1, (now - startTs) / SYNTHESIS_DURATION_MS);
      setProgressNum(ratio);
      if (ratio < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setIsSynthesizing(false);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isSynthesizing, runId, prefersReducedMotion]);

  const activeProgress = prefersReducedMotion ? 1 : progressNum;
  const revealCursor = activeProgress * (totalWords + 1.5);
  const isListeningEmpty = !prefersReducedMotion && !isSynthesizing && activeProgress < 0.01;
  const elapsedSec = activeProgress * 4;
  const activeWordIdx = Math.min(totalWords - 1, Math.max(0, Math.floor(revealCursor)));

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    rawX.set(nx);
    rawY.set(ny);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative bg-plum min-h-[720px] flex flex-col items-center justify-center py-[clamp(64px,8vw,112px)] px-[clamp(20px,5vw,64px)] overflow-hidden"
    >
      <AboutBackground mouseX={mouseX} mouseY={mouseY} />

      {/* Section-wide particle stream overlay: waveform apex -> word being built */}
      {!prefersReducedMotion && (
        <canvas
          ref={overlayCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        />
      )}

      {/* Desktop 4 Corner Animated Artworks */}
      <FadeIn
        delay={0.05}
        y={12}
        className="hidden md:block relative z-10 md:absolute top-[6%] left-[2%] lg:left-[4%] w-[160px] lg:w-[230px]"
      >
        <AegisArtifact mouseX={mouseX} mouseY={mouseY} />
      </FadeIn>

      <FadeIn
        delay={0.12}
        y={12}
        className="hidden md:block relative z-10 md:absolute bottom-[8%] left-[3%] lg:left-[6%] w-[160px] lg:w-[230px]"
      >
        <EcoScanArtifact mouseX={mouseX} mouseY={mouseY} />
      </FadeIn>

      <FadeIn
        delay={0.08}
        y={12}
        className="hidden md:block relative z-10 md:absolute top-[6%] right-[2%] lg:right-[4%] w-[160px] lg:w-[230px]"
      >
        <RecallifyArtifact mouseX={mouseX} mouseY={mouseY} />
      </FadeIn>

      <FadeIn
        delay={0.16}
        y={12}
        className="hidden md:block relative z-10 md:absolute bottom-[8%] right-[3%] lg:right-[6%] w-[160px] lg:w-[230px]"
      >
        <QBitXArtifact mouseX={mouseX} mouseY={mouseY} />
      </FadeIn>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center gap-7 sm:gap-8 max-w-[460px] lg:max-w-[520px] w-full">
        <h2 className="text-center">About me</h2>

        {/* Reserved zero-CLS bio space: starts blank ("Listening...") and auto-synthesizes on scroll */}
        <div className="relative flex flex-col gap-5 w-full">
          {isListeningEmpty && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 font-mono text-[1rem] sm:text-[1.125rem] text-fg-3/70 tracking-tight"
            >
              Listening...
            </span>
          )}

          <VoiceBioParagraph
            words={p1Words}
            startOffset={0}
            revealCursor={revealCursor}
            mode={mode}
            highlightSet={P1_HIGHLIGHTS}
            reducedMotion={prefersReducedMotion}
            onRegisterWordEl={registerWordEl}
            className="text-[1.15rem] sm:text-[1.25rem] leading-[1.55] text-left max-w-[65ch]"
          />
          <VoiceBioParagraph
            words={p2Words}
            startOffset={p1Words.length}
            revealCursor={revealCursor}
            mode={mode}
            highlightSet={P2_HIGHLIGHTS}
            reducedMotion={prefersReducedMotion}
            onRegisterWordEl={registerWordEl}
            className="text-[1.15rem] sm:text-[1.25rem] leading-[1.55] text-left max-w-[65ch]"
          />
        </div>

        {/* Voice AI Waveform Concept Bar (Concept B Dot Grid + Concept A ASCII + Replay) */}
        <VoiceAboutConsole
          mode={mode}
          onModeChange={handleModeChange}
          isTranscribing={isSynthesizing}
          isListeningEmpty={isListeningEmpty}
          elapsedSec={elapsedSec}
          onReplay={triggerReplay}
          isInView={isInView}
          reducedMotion={prefersReducedMotion}
          sectionRef={sectionRef}
          crestRef={crestRef}
          overlayCanvasRef={overlayCanvasRef}
          activeWordIdx={activeWordIdx}
          wordElementsRef={wordElementsRef}
        />

        {/* Phone Fallback Row (zero corner overlap on small screens) */}
        <div className="grid grid-cols-2 gap-4 w-full max-w-[320px] pt-2 md:hidden">
          <AegisArtifact mouseX={mouseX} mouseY={mouseY} />
          <RecallifyArtifact mouseX={mouseX} mouseY={mouseY} />
          <EcoScanArtifact mouseX={mouseX} mouseY={mouseY} />
          <QBitXArtifact mouseX={mouseX} mouseY={mouseY} />
        </div>
      </div>
    </section>
  );
};
