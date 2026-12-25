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
      className="bg-night border-b border-line py-[clamp(72px,9vw,128px)] px-[clamp(20px,5vw,64px)] overflow-x-clip"
    >
      <div className="max-w-page mx-auto grid grid-cols-1 min-[900px]:grid-cols-2 items-center gap-12 lg:gap-16">
        {/* Left: Heading + Bio */}
        <div className="flex flex-col items-start gap-6">
          <FadeIn delay={0} y={12}>
            <h2>About me</h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_P1}
            className="text-[1.25rem] leading-[1.55] max-w-[65ch] text-left"
          />

          <AnimatedText
            text={ABOUT_P2}
            className="text-[1.25rem] leading-[1.55] max-w-[65ch] text-left"
          />
        </div>

        {/* Right: 2x2 Project Artworks Grid */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          <FadeIn delay={0.05} y={12}>
            <AegisArtifact mouseX={mouseX} mouseY={mouseY} />
          </FadeIn>
          <FadeIn delay={0.1} y={12}>
            <RecallifyArtifact mouseX={mouseX} mouseY={mouseY} />
          </FadeIn>
          <FadeIn delay={0.15} y={12}>
            <EcoScanArtifact mouseX={mouseX} mouseY={mouseY} />
          </FadeIn>
          <FadeIn delay={0.2} y={12}>
            <QBitXArtifact mouseX={mouseX} mouseY={mouseY} />
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
