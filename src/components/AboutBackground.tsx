import React from 'react';
import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';

interface AboutBackgroundProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

interface DriftParticle {
  id: string;
  left: string;
  top: string;
  size: number;
  tone: 'steel' | 'vermilion' | 'sand';
  duration: number;
  delay: number;
  driftY: number;
}

const PARTICLES: DriftParticle[] = [
  { id: 'p1', left: '14%', top: '26%', size: 4, tone: 'steel', duration: 7.5, delay: 0.2, driftY: -18 },
  { id: 'p2', left: '24%', top: '68%', size: 3, tone: 'vermilion', duration: 9, delay: 1.1, driftY: -22 },
  { id: 'p3', left: '36%', top: '16%', size: 3, tone: 'sand', duration: 8.2, delay: 0.6, driftY: -14 },
  { id: 'p4', left: '66%', top: '19%', size: 4, tone: 'steel', duration: 10.5, delay: 1.8, driftY: -20 },
  { id: 'p5', left: '78%', top: '34%', size: 3, tone: 'vermilion', duration: 8.8, delay: 0.4, driftY: -16 },
  { id: 'p6', left: '84%', top: '62%', size: 4, tone: 'sand', duration: 9.6, delay: 1.5, driftY: -24 },
  { id: 'p7', left: '63%', top: '82%', size: 3, tone: 'steel', duration: 7.8, delay: 0.9, driftY: -15 },
  { id: 'p8', left: '29%', top: '85%', size: 4, tone: 'sand', duration: 11, delay: 2.1, driftY: -19 },
  { id: 'p9', left: '9%', top: '52%', size: 3, tone: 'vermilion', duration: 8.4, delay: 1.3, driftY: -17 },
  { id: 'p10', left: '91%', top: '48%', size: 3, tone: 'steel', duration: 9.2, delay: 0.7, driftY: -16 },
];

export const AboutBackground: React.FC<AboutBackgroundProps> = ({ mouseX, mouseY }) => {
  const prefersReducedMotion = useReducedMotion();

  const gridX = useTransform(mouseX, [-1, 1], [-12, 12]);
  const gridY = useTransform(mouseY, [-1, 1], [-10, 10]);
  const orbitX = useTransform(mouseX, [-1, 1], [14, -14]);
  const orbitY = useTransform(mouseY, [-1, 1], [10, -10]);
  const glowX = useTransform(mouseX, [-1, 1], [-22, 22]);
  const glowY = useTransform(mouseY, [-1, 1], [-18, 18]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0 select-none"
    >
      {/* Layer 1: Architectural dot-matrix grid with radial vignette & subtle cursor parallax */}
      <motion.div
        style={{
          x: prefersReducedMotion ? 0 : gridX,
          y: prefersReducedMotion ? 0 : gridY,
          backgroundImage:
            'radial-gradient(rgb(var(--rgb-fg) / 0.22) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'radial-gradient(ellipse 84% 78% at 50% 50%, black 30%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 84% 78% at 50% 50%, black 30%, transparent 96%)',
        }}
        className="absolute -inset-6 opacity-55"
      />

      {/* Layer 2: Dual atmospheric washes matching steel & vermilion portfolio accents */}
      <motion.div
        style={{
          x: prefersReducedMotion ? 0 : glowX,
          y: prefersReducedMotion ? 0 : glowY,
          background:
            'radial-gradient(circle, rgb(var(--rgb-steel) / 0.22) 0%, transparent 68%)',
        }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.1, 0.96, 1],
                opacity: [0.55, 0.85, 0.65, 0.55],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 left-[8%] h-[420px] w-[420px] rounded-full blur-3xl"
      />

      <motion.div
        style={{
          x: prefersReducedMotion ? 0 : orbitX,
          y: prefersReducedMotion ? 0 : orbitY,
          background:
            'radial-gradient(circle, rgb(var(--rgb-vermilion) / 0.16) 0%, transparent 68%)',
        }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1.05, 0.95, 1.1, 1.05],
                opacity: [0.5, 0.78, 0.55, 0.5],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-28 right-[10%] h-[460px] w-[460px] rounded-full blur-3xl"
      />

      {/* Layer 3: Kinetic Constellation SVG connecting the 4 corner artifacts & framing center copy */}
      <motion.svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        style={{
          x: prefersReducedMotion ? 0 : orbitX,
          y: prefersReducedMotion ? 0 : orbitY,
        }}
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="aboutConstellationSteel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(var(--rgb-steel))" stopOpacity="0.38" />
            <stop offset="50%" stopColor="rgb(var(--rgb-sand))" stopOpacity="0.22" />
            <stop offset="100%" stopColor="rgb(var(--rgb-vermilion))" stopOpacity="0.34" />
          </linearGradient>
        </defs>

        {/* Outer dashed orbital ellipse framing the whole About canvas */}
        <motion.g
          style={{ transformOrigin: '720px 380px' }}
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 72, repeat: Infinity, ease: 'linear' }}
        >
          <ellipse
            cx="720"
            cy="380"
            rx="530"
            ry="290"
            fill="none"
            stroke="rgb(var(--rgb-steel) / 0.18)"
            strokeWidth="1.2"
            strokeDasharray="6 14"
          />
          <circle cx="190" cy="380" r="3.5" fill="rgb(var(--rgb-steel) / 0.55)" />
          <circle cx="1250" cy="380" r="3.5" fill="rgb(var(--rgb-vermilion) / 0.6)" />
        </motion.g>

        {/* Counter-rotating inner telemetry ring framing center text safely */}
        <motion.g
          style={{ transformOrigin: '720px 380px' }}
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx="720"
            cy="380"
            r="325"
            fill="none"
            stroke="rgb(var(--rgb-sand) / 0.14)"
            strokeWidth="1"
            strokeDasharray="2 10"
          />
          <circle cx="720" cy="55" r="3" fill="rgb(var(--rgb-sand) / 0.5)" />
          <circle cx="720" cy="705" r="3" fill="rgb(var(--rgb-steel) / 0.5)" />
        </motion.g>

        {/* Faint curved signal bridges between the 4 corner artifacts */}
        <path
          d="M 180 155 Q 720 42 1260 155"
          fill="none"
          stroke="rgb(var(--rgb-fg) / 0.08)"
          strokeWidth="1"
        />
        <path
          d="M 185 605 Q 720 715 1255 605"
          fill="none"
          stroke="rgb(var(--rgb-fg) / 0.08)"
          strokeWidth="1"
        />
        <path
          d="M 145 190 Q 345 380 170 570"
          fill="none"
          stroke="rgb(var(--rgb-fg) / 0.07)"
          strokeWidth="1"
        />
        <path
          d="M 1295 190 Q 1095 380 1270 570"
          fill="none"
          stroke="rgb(var(--rgb-fg) / 0.07)"
          strokeWidth="1"
        />

        {/* Animated signal pulses travelling smoothly along top and bottom bridges */}
        {!prefersReducedMotion && (
          <>
            <motion.path
              d="M 180 155 Q 720 42 1260 155"
              fill="none"
              stroke="url(#aboutConstellationSteel)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="90 1200"
              initial={{ strokeDashoffset: 1290 }}
              animate={{ strokeDashoffset: -1290 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            />
            <motion.path
              d="M 1255 605 Q 720 715 185 605"
              fill="none"
              stroke="url(#aboutConstellationSteel)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="90 1200"
              initial={{ strokeDashoffset: 1290 }}
              animate={{ strokeDashoffset: -1290 }}
              transition={{ duration: 9.5, delay: 1.5, repeat: Infinity, ease: 'linear' }}
            />
          </>
        )}
      </motion.svg>

      {/* Layer 4: Floating coordinate micro-particles around outer margins */}
      {PARTICLES.map((p) => {
        const toneColor =
          p.tone === 'vermilion'
            ? 'bg-vermilion/60'
            : p.tone === 'sand'
              ? 'bg-sand/55'
              : 'bg-steel/60';

        return (
          <motion.span
            key={p.id}
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, p.driftY, 0],
                    opacity: [0.22, 0.8, 0.22],
                    scale: [1, 1.35, 1],
                  }
            }
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`absolute rounded-full ${toneColor}`}
          />
        );
      })}
    </div>
  );
};
