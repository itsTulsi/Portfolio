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

const ABOUT_PARAGRAPHS = [
  "I'm a sophomore B.Tech Computer Science & Cloud Computing student at SRMIST, Chennai, focused on Agentic AI, MCP security systems, and full-stack development.",
  'From winning 1st place at the NitroStack MCP Buildathon to building and shipping web experiences with SRM Insider and dBug Labs, I enjoy taking ideas beyond prototypes and turning them into meaningful products.',
  "I'm particularly drawn to problems that challenge conventional thinking, whether it's designing intelligent systems, experimenting with emerging technologies, or creating applications that solve real-world problems.",
  'Beyond code, I enjoy hackathons, collaborating with curious minds, and taking on responsibilities that push me outside my comfort zone. I believe the best way to learn technology is to build with it, break things, and keep making them better.',
];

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
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden"
    >
      {/* Top-Left: Aegis Holographic AI Security Network */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px]"
      >
        <AegisArtifact mouseX={mouseX} mouseY={mouseY} />
      </FadeIn>

      {/* Bottom-Left: EcoScan Holographic Globe & Map Routes */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px]"
      >
        <EcoScanArtifact mouseX={mouseX} mouseY={mouseY} />
      </FadeIn>

      {/* Top-Right: Recallify Floating Digital Memory Vault */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px]"
      >
        <RecallifyArtifact mouseX={mouseX} mouseY={mouseY} />
      </FadeIn>

      {/* Bottom-Right: QBitX Quantum Orbital Rings & Waveform */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px]"
      >
        <QBitXArtifact mouseX={mouseX} mouseY={mouseY} />
      </FadeIn>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-12 md:gap-14 my-8">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </h2>
        </FadeIn>

        <div className="flex flex-col items-center gap-4 sm:gap-5 max-w-[580px]">
          {ABOUT_PARAGRAPHS.map((paragraph, index) => (
            <AnimatedText
              key={index}
              text={paragraph}
              className="text-[#D7E2EA] font-medium text-center leading-relaxed"
              style={{ fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)' }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
