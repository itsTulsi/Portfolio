import React, { useState } from 'react';
import { motion, MotionValue, useReducedMotion, useTransform } from 'framer-motion';

interface ArtifactWrapperProps {
  label: string;
  subtitle: string;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  depth?: number;
  children: (hovered: boolean, reduced: boolean) => React.ReactNode;
}

const ArtifactShell: React.FC<ArtifactWrapperProps> = ({
  label,
  subtitle,
  mouseX,
  mouseY,
  depth = 16,
  children,
}) => {
  const [hovered, setHovered] = useState(false);
  const reduced = Boolean(useReducedMotion());

  const x = useTransform(mouseX, [-1, 1], reduced ? [0, 0] : [-depth, depth]);
  const y = useTransform(mouseY, [-1, 1], reduced ? [0, 0] : [-depth * 0.8, depth * 0.8]);
  const rotateY = useTransform(mouseX, [-1, 1], reduced ? [0, 0] : [-8, 8]);
  const rotateX = useTransform(mouseY, [-1, 1], reduced ? [0, 0] : [7, -7]);

  return (
    <motion.div
      style={{ x, y, rotateX, rotateY, transformPerspective: 800 }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      whileHover={reduced ? undefined : { scale: 1.06 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="relative group select-none cursor-pointer"
    >
      {children(hovered, reduced)}

      <div
        className={`pointer-events-none hidden md:block absolute left-1/2 -translate-x-1/2 -bottom-7 whitespace-nowrap rounded-md border border-line bg-raised px-3 py-1 text-[0.875rem] text-fg transition-all duration-150 ${
          hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
        }`}
      >
        <span className="font-semibold text-sand">{label}</span>
        <span className="text-fg-3"> · {subtitle}</span>
      </div>
    </motion.div>
  );
};

/* ============================================================================
 * 1. AEGIS — Security Capability Network (Top-Left)
 * ============================================================================ */
export const AegisArtifact: React.FC<{
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}> = ({ mouseX, mouseY }) => {
  const nodes = [
    { id: 0, cx: 100, cy: 36, r: 8.5, delay: 0 },
    { id: 1, cx: 158, cy: 76, r: 8, delay: 0.45 },
    { id: 2, cx: 138, cy: 148, r: 8.5, delay: 0.9 },
    { id: 3, cx: 62, cy: 148, r: 8, delay: 1.35 },
    { id: 4, cx: 42, cy: 76, r: 8.5, delay: 1.8 },
  ];

  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 0],
    [0, 2],
    [1, 4],
  ];

  return (
    <ArtifactShell
      label="Aegis"
      subtitle="MCP capability graph"
      mouseX={mouseX}
      mouseY={mouseY}
      depth={16}
    >
      {(hovered, reduced) => (
        <motion.div
          animate={reduced ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-full aspect-square"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible" aria-hidden="true">
            <motion.circle
              cx="100"
              cy="100"
              r="74"
              fill="none"
              className="stroke-line"
              strokeWidth="1.4"
              strokeDasharray="6 6"
              animate={reduced ? undefined : { rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '100px 100px' }}
            />

            {edges.map(([a, b], idx) => {
              const nA = nodes[a];
              const nB = nodes[b];
              return (
                <g key={idx}>
                  <line
                    x1={nA.cx}
                    y1={nA.cy}
                    x2={nB.cx}
                    y2={nB.cy}
                    className="stroke-line"
                    strokeWidth="1.5"
                  />
                  <motion.line
                    x1={nA.cx}
                    y1={nA.cy}
                    x2={nB.cx}
                    y2={nB.cy}
                    className="stroke-fg-2"
                    strokeWidth={hovered ? '2.2' : '1.7'}
                    strokeLinecap="round"
                    strokeDasharray="16 84"
                    animate={reduced ? undefined : { strokeDashoffset: [100, 0] }}
                    transition={{
                      duration: hovered ? 1.5 : 2.3,
                      delay: idx * 0.3,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                </g>
              );
            })}

            {nodes.map((n, idx) => (
              <line
                key={`spoke-${idx}`}
                x1="100"
                y1="98"
                x2={n.cx}
                y2={n.cy}
                className="stroke-fg-3"
                strokeWidth="1.1"
              />
            ))}

            {/* Base plum hexagon core with sand inner diamond */}
            <polygon
              points="100,64 130,81 130,115 100,132 70,115 70,81"
              className="fill-plum stroke-fg-2"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="100,82 114,98 100,114 86,98"
              className="fill-sand stroke-fg"
              strokeWidth="1"
            />

            {/* Sequentially pulsed satellite nodes */}
            {nodes.map((node) => (
              <g key={node.id}>
                <motion.circle
                  cx={node.cx}
                  cy={node.cy}
                  r={node.r + 5}
                  fill="none"
                  className={node.id === 0 ? 'stroke-vermilion' : 'stroke-sand'}
                  strokeWidth="1.4"
                  animate={
                    reduced
                      ? { opacity: 0.45 }
                      : { opacity: [0.15, 0.9, 0.15], scale: [0.9, 1.3, 0.9] }
                  }
                  transition={{
                    duration: hovered ? 1.5 : 2.3,
                    delay: node.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
                />
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={node.r}
                  className={node.id === 0 ? 'fill-vermilion stroke-fg' : 'fill-raised stroke-fg-2'}
                  strokeWidth="1.4"
                />
              </g>
            ))}
          </svg>
        </motion.div>
      )}
    </ArtifactShell>
  );
};

/* ============================================================================
 * 2. RECALLIFY — Floating Digital Memory Vault (Top-Right)
 * ============================================================================ */
export const RecallifyArtifact: React.FC<{
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}> = ({ mouseX, mouseY }) => {
  return (
    <ArtifactShell
      label="Recallify"
      subtitle="Offline memory vault"
      mouseX={mouseX}
      mouseY={mouseY}
      depth={20}
    >
      {(hovered, reduced) => (
        <motion.div
          animate={reduced ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="relative w-full aspect-square flex items-center justify-center"
          style={{ perspective: 720, transformStyle: 'preserve-3d' }}
        >
          {/* Pedestal Rings */}
          <svg
            viewBox="0 0 200 200"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <ellipse
              cx="100"
              cy="158"
              rx="64"
              ry="16"
              className="fill-plum stroke-fg-3"
              strokeWidth="1.4"
            />
            <ellipse
              cx="100"
              cy="158"
              rx="42"
              ry="9"
              fill="none"
              className="stroke-line"
              strokeWidth="1"
            />
          </svg>

          {/* Back Card in Plum */}
          <motion.div
            animate={
              reduced
                ? { rotateX: 16, rotateY: -22, rotateZ: -6 }
                : {
                    rotateX: [16, 20, 16],
                    rotateY: hovered ? [-30, -14, -30] : [-24, -10, -24],
                    rotateZ: [-8, -5, -8],
                    y: hovered ? [-10, -15, -10] : [-4, -8, -4],
                  }
            }
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-[56%] h-[62%] rounded-xl border border-fg-3 bg-plum"
            style={{ transformOrigin: 'center center' }}
          />

          {/* Middle Card in Raised */}
          <motion.div
            animate={
              reduced
                ? { rotateX: 14, rotateY: -16 }
                : {
                    rotateX: [14, 10, 14],
                    rotateY: hovered ? [-12, 16, -12] : [-16, 4, -16],
                    y: hovered ? [0, -4, 0] : [2, -2, 2],
                  }
            }
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            className="absolute w-[56%] h-[62%] rounded-xl border border-fg-2 bg-raised p-2.5 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="h-2 w-2 rounded-full bg-vermilion" />
              <span className="h-1.5 w-8 rounded-sm bg-fg-3" />
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-4/5 rounded-sm bg-sand" />
              <div className="h-1.5 w-3/5 rounded-sm bg-line" />
            </div>
          </motion.div>

          {/* Front Highlight Card */}
          <motion.div
            animate={
              reduced
                ? { rotateX: 10, rotateY: -8 }
                : {
                    rotateX: [10, 4, 10],
                    rotateY: hovered ? [8, 28, 8] : [-6, 18, -6],
                    y: hovered ? [8, 3, 8] : [7, 2, 7],
                    x: hovered ? [10, 14, 10] : [6, 9, 6],
                  }
            }
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="relative w-[56%] h-[62%] rounded-xl border border-sand bg-surface p-3 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="h-2.5 w-2.5 rounded-full bg-sand" />
              <span className="h-1.5 w-7 rounded-sm bg-fg-2" />
            </div>

            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-sm bg-fg" />
              <div className="h-1.5 w-4/5 rounded-sm bg-fg-2" />
              <div className="h-1.5 w-2/3 rounded-sm bg-vermilion" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </ArtifactShell>
  );
};

/* ============================================================================
 * 3. ECOSCAN — Globe with Location Pin & Animated Route (Bottom-Left)
 * ============================================================================ */
export const EcoScanArtifact: React.FC<{
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}> = ({ mouseX, mouseY }) => {
  return (
    <ArtifactShell
      label="EcoScan"
      subtitle="Civic vision map"
      mouseX={mouseX}
      mouseY={mouseY}
      depth={18}
    >
      {(hovered, reduced) => (
        <motion.div
          animate={reduced ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          className="relative w-full aspect-square"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible" aria-hidden="true">
            <defs>
              <clipPath id="eco-globe-clip">
                <circle cx="96" cy="112" r="58" />
              </clipPath>
            </defs>

            {/* Base plum sphere */}
            <circle
              cx="96"
              cy="112"
              r="58"
              className="fill-plum stroke-fg-2"
              strokeWidth="1.8"
            />

            {/* Latitude & Longitude Wireframe */}
            <g clipPath="url(#eco-globe-clip)" opacity={hovered ? 0.95 : 0.75}>
              <ellipse cx="96" cy="112" rx="58" ry="19" fill="none" className="stroke-fg-2" strokeWidth="1" />
              <ellipse cx="96" cy="90" rx="52" ry="13" fill="none" className="stroke-fg-3" strokeWidth="0.9" />
              <ellipse cx="96" cy="134" rx="52" ry="13" fill="none" className="stroke-fg-3" strokeWidth="0.9" />
              <ellipse cx="96" cy="112" rx="24" ry="58" fill="none" className="stroke-fg-2" strokeWidth="1" />
              <ellipse cx="96" cy="112" rx="44" ry="58" fill="none" className="stroke-fg-3" strokeWidth="0.9" />
            </g>

            {/* Route Arc & Live Animated Dash */}
            <path
              d="M 56 128 Q 88 86 132 82"
              fill="none"
              className="stroke-line"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <motion.path
              d="M 56 128 Q 88 86 132 82"
              fill="none"
              className="stroke-sand"
              strokeWidth={hovered ? '3' : '2.5'}
              strokeLinecap="round"
              strokeDasharray="20 75"
              animate={reduced ? undefined : { strokeDashoffset: [95, 0] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'linear' }}
            />

            <motion.path
              d="M 76 146 Q 112 128 132 82"
              fill="none"
              className="stroke-fg-2"
              strokeWidth="1.5"
              strokeDasharray="14 60"
              animate={reduced ? undefined : { strokeDashoffset: [74, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />

            <circle cx="56" cy="128" r="4.2" className="fill-vermilion stroke-fg" strokeWidth="1" />
            <circle cx="76" cy="146" r="3.4" className="fill-sand stroke-night" strokeWidth="0.8" />

            {/* Landing Pulse Ring */}
            <motion.ellipse
              cx="132"
              cy="82"
              rx="10"
              ry="4.5"
              fill="none"
              className="stroke-vermilion"
              strokeWidth="1.4"
              animate={
                reduced
                  ? { opacity: 0.5 }
                  : { opacity: [0.9, 0.15, 0.9], scale: [0.7, 1.45, 0.7] }
              }
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '132px 82px' }}
            />

            {/* Gently Bouncing Location Pin */}
            <motion.g
              animate={reduced ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M 132 80 C 132 80, 118 63, 118 53 A 14 14 0 1 1 146 53 C 146 63, 132 80, 132 80 Z"
                className="fill-sand stroke-fg"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <circle cx="132" cy="53" r="5" className="fill-vermilion" />
            </motion.g>
          </svg>
        </motion.div>
      )}
    </ArtifactShell>
  );
};

/* ============================================================================
 * 4. QBITX — Orbital Rings & Animated Waveform (Bottom-Right)
 * ============================================================================ */
export const QBitXArtifact: React.FC<{
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}> = ({ mouseX, mouseY }) => {
  return (
    <ArtifactShell
      label="QBitX"
      subtitle="Quantum noise lab"
      mouseX={mouseX}
      mouseY={mouseY}
      depth={20}
    >
      {(hovered, reduced) => (
        <motion.div
          animate={reduced ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          className="relative w-full aspect-square"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible" aria-hidden="true">
            <defs>
              <clipPath id="qbit-wave-clip-box">
                <rect x="34" y="140" width="132" height="36" rx="10" />
              </clipPath>
            </defs>

            {/* Orbital Ring 1 */}
            <motion.g
              animate={reduced ? undefined : { rotate: 360 }}
              transition={{ duration: hovered ? 10 : 18, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '100px 88px' }}
            >
              <ellipse
                cx="100"
                cy="88"
                rx="72"
                ry="26"
                transform="rotate(-24 100 88)"
                fill="none"
                className="stroke-fg-2"
                strokeWidth="2.2"
              />
              <circle cx="164" cy="60" r="4.8" className="fill-sand stroke-fg" strokeWidth="1.2" />
            </motion.g>

            {/* Orbital Ring 2 */}
            <motion.g
              animate={reduced ? undefined : { rotate: -360 }}
              transition={{ duration: hovered ? 13 : 22, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '100px 88px' }}
            >
              <ellipse
                cx="100"
                cy="88"
                rx="68"
                ry="24"
                transform="rotate(34 100 88)"
                fill="none"
                className="stroke-fg-3"
                strokeWidth="2"
              />
              <circle cx="44" cy="51" r="4.5" className="fill-vermilion stroke-fg" strokeWidth="1.2" />
            </motion.g>

            {/* Outer dashed equator */}
            <motion.g
              animate={reduced ? undefined : { rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '100px 88px' }}
            >
              <ellipse
                cx="100"
                cy="88"
                rx="54"
                ry="54"
                fill="none"
                className="stroke-line"
                strokeWidth="1.2"
                strokeDasharray="10 8"
              />
            </motion.g>

            {/* Core Sphere in Plum + Sand Rim */}
            <circle
              cx="100"
              cy="88"
              r="24"
              className="fill-plum stroke-sand"
              strokeWidth="1.8"
            />
            <circle cx="92" cy="79" r="4" className="fill-fg" opacity="0.7" />

            {/* Waveform Box */}
            <rect
              x="34"
              y="140"
              width="132"
              height="36"
              rx="10"
              className="fill-raised stroke-line"
              strokeWidth="1.2"
            />

            {/* Continuously Animated Quantum Sine Waveform */}
            <g clipPath="url(#qbit-wave-clip-box)">
              <motion.path
                d="M 0 158 Q 16 144 33 158 T 66 158 T 99 158 T 132 158 T 165 158 T 198 158 T 231 158"
                fill="none"
                className="stroke-sand"
                strokeWidth="2.4"
                strokeLinecap="round"
                animate={reduced ? undefined : { x: [0, -66] }}
                transition={{ duration: hovered ? 1.4 : 2.4, repeat: Infinity, ease: 'linear' }}
              />
              <motion.path
                d="M 0 158 Q 16 169 33 158 T 66 158 T 99 158 T 132 158 T 165 158 T 198 158 T 231 158"
                fill="none"
                className="stroke-vermilion"
                strokeWidth="1.5"
                strokeLinecap="round"
                animate={reduced ? undefined : { x: [-33, 33] }}
                transition={{ duration: hovered ? 1.8 : 3.1, repeat: Infinity, ease: 'linear' }}
              />
            </g>
          </svg>
        </motion.div>
      )}
    </ArtifactShell>
  );
};
