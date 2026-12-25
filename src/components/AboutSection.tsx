import React, { useRef } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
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

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useSpring(rawX, { stiffness: 120, damping: 20 });
  const mouseY = useSpring(rawY, { stiffness: 120, damping: 20 });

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
      className="relative bg-plum min-h-[720px] flex flex-col items-center justify-center py-[clamp(72px,9vw,128px)] px-[clamp(20px,5vw,64px)] overflow-hidden"
    >
      {/* Desktop 4 Corner Animated Artworks */}
      <FadeIn
        delay={0.05}
        y={12}
        className="hidden md:block absolute top-[6%] left-[2%] lg:left-[4%] w-[160px] lg:w-[230px]"
      >
        <AegisArtifact mouseX={mouseX} mouseY={mouseY} />
      </FadeIn>

      <FadeIn
        delay={0.12}
        y={12}
        className="hidden md:block absolute bottom-[8%] left-[3%] lg:left-[6%] w-[160px] lg:w-[230px]"
      >
        <EcoScanArtifact mouseX={mouseX} mouseY={mouseY} />
      </FadeIn>

      <FadeIn
        delay={0.08}
        y={12}
        className="hidden md:block absolute top-[6%] right-[2%] lg:right-[4%] w-[160px] lg:w-[230px]"
      >
        <RecallifyArtifact mouseX={mouseX} mouseY={mouseY} />
      </FadeIn>

      <FadeIn
        delay={0.16}
        y={12}
        className="hidden md:block absolute bottom-[8%] right-[3%] lg:right-[6%] w-[160px] lg:w-[230px]"
      >
        <QBitXArtifact mouseX={mouseX} mouseY={mouseY} />
      </FadeIn>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center gap-8 sm:gap-10 max-w-[440px] lg:max-w-[500px] w-full">
        <FadeIn delay={0} y={12}>
          <h2 className="text-center">About me</h2>
        </FadeIn>

        <div className="flex flex-col gap-5 w-full">
          <AnimatedText
            text={ABOUT_P1}
            baseClassName="text-fg-2"
            highlight={['agent', 'security,']}
            className="text-[1.25rem] leading-[1.55] text-left max-w-[65ch]"
          />
          <AnimatedText
            text={ABOUT_P2}
            baseClassName="text-fg-2"
            highlight={['9.3', 'CGPA.']}
            className="text-[1.25rem] leading-[1.55] text-left max-w-[65ch]"
          />
        </div>

        {/* Phone Fallback Row (zero corner overlap on small screens) */}
        <div className="grid grid-cols-2 gap-4 w-full max-w-[320px] pt-4 md:hidden">
          <AegisArtifact mouseX={mouseX} mouseY={mouseY} />
          <RecallifyArtifact mouseX={mouseX} mouseY={mouseY} />
          <EcoScanArtifact mouseX={mouseX} mouseY={mouseY} />
          <QBitXArtifact mouseX={mouseX} mouseY={mouseY} />
        </div>
      </div>
    </section>
  );
};
