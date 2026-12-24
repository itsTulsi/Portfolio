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
  depth = 18,
  children,
}) => {
  const [hovered, setHovered] = useState(false);
  const reduced = Boolean(useReducedMotion());

  const x = useTransform(mouseX, [-1, 1], reduced ? [0, 0] : [-depth, depth]);
  const y = useTransform(mouseY, [-1, 1], reduced ? [0, 0] : [-depth * 0.8, depth * 0.8]);
  const rotateY = useTransform(mouseX, [-1, 1], reduced ? [0, 0] : [-9, 9]);
  const rotateX = useTransform(mouseY, [-1, 1], reduced ? [0, 0] : [8, -8]);

  return (
    <motion.div
      style={{ x, y, rotateX, rotateY, transformPerspective: 800 }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      data-cursor="hover"
      className="relative group cursor-pointer select-none"
      whileHover={reduced ? undefined : { scale: 1.07 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
    >
      {children(hovered, reduced)}

      {/* Subtle glass caption pill revealed on hover */}
      <div
        className={`pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-5 whitespace-nowrap rounded-full border border-white/15 bg-[#0C0C0C]/85 backdrop-blur-md px-3 py-0.5 text-[10px] tracking-[0.16em] uppercase text-[#D7E2EA] transition-all duration-200 ${
          hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
        }`}
      >
        <span className="font-semibold text-[#C084FC]">{label}</span>
        <span className="text-[#D7E2EA]/60"> · {subtitle}</span>
      </div>
    </motion.div>
  );
};

/* ============================================================================
 * 1. AEGIS — Holographic AI Security Network (Top-Left)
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
      subtitle="MCP Security Graph"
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
          <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
            <defs>
              <radialGradient id="aegis-aura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.34" />
                <stop offset="55%" stopColor="#06B6D4" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#0C0C0C" stopOpacity="0" />
              </radialGradient>

              <linearGradient id="aegis-chrome" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="35%" stopColor="#94A3B8" />
                <stop offset="68%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#A855F7" />
              </linearGradient>

              <linearGradient id="aegis-glass-facet-1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.55" />
                <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0.88" />
              </linearGradient>

              <linearGradient id="aegis-glass-facet-2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.45" />
                <stop offset="55%" stopColor="#6D28D9" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#090D16" stopOpacity="0.92" />
              </linearGradient>

              <radialGradient id="aegis-node-gloss" cx="32%" cy="28%" r="70%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="28%" stopColor="#67E8F9" />
                <stop offset="72%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#1E1B4B" />
              </radialGradient>

              <linearGradient id="aegis-edge-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22D3EE" />
                <stop offset="50%" stopColor="#818CF8" />
                <stop offset="100%" stopColor="#C084FC" />
              </linearGradient>
            </defs>

            {/* Ambient holographic glow */}
            <circle cx="100" cy="100" r="88" fill="url(#aegis-aura)" />

            {/* Outer tilted frosted chrome ring */}
            <ellipse
              cx="100"
              cy="100"
              rx="74"
              ry="70"
              fill="none"
              stroke="url(#aegis-chrome)"
              strokeOpacity={hovered ? 0.5 : 0.25}
              strokeWidth="1.2"
              strokeDasharray="6 6"
            />

            {/* Network connections (base + animated packet pulse) */}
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
                    stroke="#64748B"
                    strokeOpacity="0.32"
                    strokeWidth="1.4"
                  />
                  <line
                    x1={nA.cx}
                    y1={nA.cy}
                    x2={nB.cx}
                    y2={nB.cy}
                    stroke="url(#aegis-edge-grad)"
                    strokeWidth={hovered ? 2.2 : 1.7}
                    strokeLinecap="round"
                    strokeDasharray="16 84"
                    className={reduced ? '' : 'artifact-edge-flow'}
                    style={{ animationDelay: `${idx * 0.35}s` }}
                  />
                </g>
              );
            })}

            {/* Spokes from center AI security core to nodes */}
            {nodes.map((n, idx) => (
              <line
                key={`spoke-${idx}`}
                x1="100"
                y1="98"
                x2={n.cx}
                y2={n.cy}
                stroke="url(#aegis-edge-grad)"
                strokeOpacity={hovered ? 0.65 : 0.38}
                strokeWidth="1.2"
              />
            ))}

            {/* 3D Faceted Glass & Chrome Central Security Shield Core */}
            <g>
              {/* Outer 3D hexagon prism */}
              <polygon
                points="100,64 130,81 130,115 100,132 70,115 70,81"
                fill="url(#aegis-glass-facet-2)"
                stroke="url(#aegis-chrome)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Top-left bright specular facet */}
              <polygon
                points="100,64 130,81 100,98 70,81"
                fill="url(#aegis-glass-facet-1)"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="0.9"
              />
              {/* Right shaded facet */}
              <polygon
                points="130,81 130,115 100,132 100,98"
                fill="rgba(124, 58, 237, 0.28)"
              />
              {/* Chrome inner core jewel */}
              <polygon
                points="100,82 114,98 100,114 86,98"
                fill="url(#aegis-node-gloss)"
                stroke="#E0F2FE"
                strokeWidth="1"
              />
            </g>

            {/* Sequentially illuminated glossy 3D satellite nodes */}
            {nodes.map((node) => (
              <g key={node.id}>
                {/* Sequential pulse halo */}
                <motion.circle
                  cx={node.cx}
                  cy={node.cy}
                  r={node.r + 5}
                  fill="none"
                  stroke="#22D3EE"
                  strokeWidth="1.4"
                  animate={
                    reduced
                      ? { opacity: 0.35 }
                      : {
                          opacity: [0.1, 0.9, 0.1],
                          scale: [0.9, 1.35, 0.9],
                        }
                  }
                  transition={{
                    duration: hovered ? 1.5 : 2.3,
                    delay: node.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
                />
                {/* Glossy 3D orb */}
                <motion.circle
                  cx={node.cx}
                  cy={node.cy}
                  r={node.r}
                  fill="url(#aegis-node-gloss)"
                  stroke="#E2E8F0"
                  strokeOpacity="0.7"
                  strokeWidth="1"
                  animate={
                    reduced
                      ? undefined
                      : {
                          filter: [
                            'brightness(0.95)',
                            'brightness(1.45)',
                            'brightness(0.95)',
                          ],
                        }
                  }
                  transition={{
                    duration: hovered ? 1.5 : 2.3,
                    delay: node.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                {/* Specular dot */}
                <circle
                  cx={node.cx - node.r * 0.3}
                  cy={node.cy - node.r * 0.32}
                  r={node.r * 0.24}
                  fill="#FFFFFF"
                  opacity="0.88"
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
      subtitle="Digital Memory Vault"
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
          {/* Ambient iridescent backdrop glow */}
          <div
            className="pointer-events-none absolute inset-4 rounded-full blur-2xl opacity-55 transition-opacity duration-300"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(168,85,247,0.42), rgba(56,189,248,0.2) 55%, transparent 75%)',
              opacity: hovered ? 0.8 : 0.5,
            }}
          />

          {/* 3D Vault Pedestal Ring */}
          <svg
            viewBox="0 0 200 200"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <defs>
              <linearGradient id="vault-ring" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#A855F7" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#C084FC" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <ellipse
              cx="100"
              cy="158"
              rx="64"
              ry="16"
              fill="rgba(124, 58, 237, 0.14)"
              stroke="url(#vault-ring)"
              strokeWidth="1.6"
            />
            <ellipse
              cx="100"
              cy="158"
              rx="42"
              ry="9"
              fill="none"
              stroke="#E2E8F0"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
          </svg>

          {/* Back Translucent Memory Card */}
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
            className="absolute w-[56%] h-[62%] rounded-2xl border border-purple-300/35 backdrop-blur-md shadow-[0_8px_24px_rgba(124,58,237,0.3)]"
            style={{
              background:
                'linear-gradient(135deg, rgba(168,85,247,0.32) 0%, rgba(30,27,75,0.68) 100%)',
              transformOrigin: 'center center',
            }}
          />

          {/* Middle Iridescent Glass Card */}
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
            className="absolute w-[56%] h-[62%] rounded-2xl border border-cyan-300/45 backdrop-blur-md p-2.5 flex flex-col justify-between shadow-[0_12px_28px_rgba(6,182,212,0.25)]"
            style={{
              background:
                'linear-gradient(145deg, rgba(56,189,248,0.28) 0%, rgba(124,58,237,0.26) 55%, rgba(12,12,24,0.72) 100%)',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#22D3EE]" />
              <span className="h-1 w-8 rounded-full bg-white/30" />
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-4/5 rounded-full bg-gradient-to-r from-cyan-300/70 to-purple-400/50" />
              <div className="h-1.5 w-3/5 rounded-full bg-white/25" />
            </div>
          </motion.div>

          {/* Front Hero Chrome-Beveled Memory Card (gently flips/tilts) */}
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
            className="relative w-[56%] h-[62%] rounded-2xl border border-white/45 backdrop-blur-lg p-3 flex flex-col justify-between overflow-hidden shadow-[0_14px_30px_rgba(0,0,0,0.55)]"
            style={{
              background:
                'linear-gradient(155deg, rgba(255,255,255,0.24) 0%, rgba(168,85,247,0.26) 42%, rgba(34,211,238,0.18) 100%)',
            }}
          >
            {/* Glossy diagonal glass sheen */}
            <div
              className="pointer-events-none absolute -top-1/2 -left-1/2 w-[160%] h-[80%] rotate-[-25deg] opacity-35"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 100%)',
              }}
            />
            <div className="relative flex items-center justify-between">
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-purple-400 to-cyan-300 shadow-[0_0_8px_#C084FC]" />
              <span className="h-1.5 w-7 rounded-full bg-white/45" />
            </div>

            <div className="relative space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-white/70 via-cyan-300/70 to-purple-400/70" />
              <div className="h-1.5 w-4/5 rounded-full bg-white/40" />
              <div className="h-1.5 w-2/3 rounded-full bg-purple-300/45" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </ArtifactShell>
  );
};

/* ============================================================================
 * 3. ECOSCAN — Holographic Globe with Location Pin & Routes (Bottom-Left)
 * ============================================================================ */
export const EcoScanArtifact: React.FC<{
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}> = ({ mouseX, mouseY }) => {
  return (
    <ArtifactShell
      label="EcoScan"
      subtitle="Civic Geo-Vision"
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
          <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
            <defs>
              <radialGradient id="eco-aura" cx="50%" cy="54%" r="50%">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.32" />
                <stop offset="60%" stopColor="#7C3AED" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#0C0C0C" stopOpacity="0" />
              </radialGradient>

              {/* 3D glossy globe sphere shading */}
              <radialGradient id="eco-sphere" cx="34%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.48" />
                <stop offset="28%" stopColor="#2563EB" stopOpacity="0.42" />
                <stop offset="68%" stopColor="#31105E" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#090714" stopOpacity="0.98" />
              </radialGradient>

              <linearGradient id="eco-rim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.85" />
                <stop offset="45%" stopColor="#22D3EE" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#A855F7" stopOpacity="0.75" />
              </linearGradient>

              <linearGradient id="eco-route" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#A855F7" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#67E8F9" />
              </linearGradient>

              <radialGradient id="eco-pin-gloss" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="25%" stopColor="#67E8F9" />
                <stop offset="70%" stopColor="#9333EA" />
                <stop offset="100%" stopColor="#3B0764" />
              </radialGradient>

              <clipPath id="eco-clip">
                <circle cx="96" cy="112" r="58" />
              </clipPath>
            </defs>

            {/* Ambient glow */}
            <circle cx="96" cy="112" r="82" fill="url(#eco-aura)" />

            {/* Glossy 3D Globe */}
            <circle
              cx="96"
              cy="112"
              r="58"
              fill="url(#eco-sphere)"
              stroke="url(#eco-rim)"
              strokeWidth="1.8"
            />

            {/* Latitude & Longitude Holographic Wireframe */}
            <g clipPath="url(#eco-clip)" opacity={hovered ? 0.85 : 0.6}>
              <ellipse
                cx="96"
                cy="112"
                rx="58"
                ry="19"
                fill="none"
                stroke="#67E8F9"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              <ellipse
                cx="96"
                cy="90"
                rx="52"
                ry="13"
                fill="none"
                stroke="#A855F7"
                strokeOpacity="0.32"
                strokeWidth="0.9"
              />
              <ellipse
                cx="96"
                cy="134"
                rx="52"
                ry="13"
                fill="none"
                stroke="#A855F7"
                strokeOpacity="0.32"
                strokeWidth="0.9"
              />
              <ellipse
                cx="96"
                cy="112"
                rx="24"
                ry="58"
                fill="none"
                stroke="#38BDF8"
                strokeOpacity="0.36"
                strokeWidth="1"
              />
              <ellipse
                cx="96"
                cy="112"
                rx="44"
                ry="58"
                fill="none"
                stroke="#38BDF8"
                strokeOpacity="0.22"
                strokeWidth="0.9"
              />

              {/* Glossy curved glass specular highlight */}
              <path
                d="M 52 84 C 66 64, 98 58, 124 68 C 98 68, 70 80, 52 104 Z"
                fill="rgba(255,255,255,0.22)"
              />
            </g>

            {/* Glowing Map Route Arc across globe */}
            <path
              d="M 56 128 Q 88 86 132 82"
              fill="none"
              stroke="rgba(34, 211, 238, 0.25)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M 56 128 Q 88 86 132 82"
              fill="none"
              stroke="url(#eco-route)"
              strokeWidth={hovered ? 3 : 2.5}
              strokeLinecap="round"
              strokeDasharray="20 75"
              className={reduced ? '' : 'artifact-route-flow'}
            />

            {/* Secondary route */}
            <path
              d="M 76 146 Q 112 128 132 82"
              fill="none"
              stroke="url(#eco-route)"
              strokeOpacity="0.55"
              strokeWidth="1.6"
              strokeDasharray="14 60"
              className={reduced ? '' : 'artifact-route-flow-slow'}
            />

            {/* Waypoint Marker Dots */}
            <circle cx="56" cy="128" r="4" fill="#A855F7" stroke="#E0F2FE" strokeWidth="1" />
            <circle cx="76" cy="146" r="3.2" fill="#22D3EE" stroke="#E0F2FE" strokeWidth="0.8" />

            {/* Pulse ring at primary location pin landing */}
            <motion.ellipse
              cx="132"
              cy="82"
              rx="10"
              ry="4.5"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="1.4"
              animate={
                reduced
                  ? { opacity: 0.5 }
                  : { opacity: [0.85, 0.1, 0.85], scale: [0.7, 1.45, 0.7] }
              }
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '132px 82px' }}
            />

            {/* Gently Bouncing 3D Glossy Location Pin */}
            <motion.g
              animate={reduced ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M 132 80 C 132 80, 118 63, 118 53 A 14 14 0 1 1 146 53 C 146 63, 132 80, 132 80 Z"
                fill="url(#eco-pin-gloss)"
                stroke="#E0F2FE"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <circle cx="132" cy="53" r="5" fill="#090714" stroke="#67E8F9" strokeWidth="1.2" />
              <circle cx="127" cy="46" r="2.2" fill="#FFFFFF" opacity="0.85" />
            </motion.g>
          </svg>
        </motion.div>
      )}
    </ArtifactShell>
  );
};

/* ============================================================================
 * 4. QBITX — Futuristic Quantum Object with Orbital Rings & Waveform (Bottom-Right)
 * ============================================================================ */
export const QBitXArtifact: React.FC<{
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}> = ({ mouseX, mouseY }) => {
  return (
    <ArtifactShell
      label="QBitX"
      subtitle="Quantum Noise Lab"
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
          <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
            <defs>
              <radialGradient id="qbit-aura" cx="50%" cy="46%" r="50%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.38" />
                <stop offset="55%" stopColor="#22D3EE" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#0C0C0C" stopOpacity="0" />
              </radialGradient>

              <radialGradient id="qbit-core" cx="32%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="20%" stopColor="#67E8F9" />
                <stop offset="55%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#1E103C" />
              </radialGradient>

              <linearGradient id="qbit-ring-1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22D3EE" />
                <stop offset="50%" stopColor="#E2E8F0" />
                <stop offset="100%" stopColor="#A855F7" />
              </linearGradient>

              <linearGradient id="qbit-ring-2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#C084FC" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>

              <linearGradient id="qbit-wave" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#A855F7" stopOpacity="0.15" />
                <stop offset="30%" stopColor="#22D3EE" />
                <stop offset="70%" stopColor="#C084FC" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.15" />
              </linearGradient>

              <clipPath id="qbit-wave-clip">
                <rect x="34" y="140" width="132" height="36" rx="14" />
              </clipPath>
            </defs>

            {/* Ambient glow */}
            <circle cx="100" cy="88" r="82" fill="url(#qbit-aura)" />

            {/* Orbital Ring 1 (slowly rotating) */}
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
                stroke="url(#qbit-ring-1)"
                strokeWidth="2.4"
                strokeOpacity="0.82"
              />
              {/* Orbiting chrome qubit */}
              <circle cx="164" cy="60" r="4.8" fill="#67E8F9" stroke="#FFFFFF" strokeWidth="1.2" />
            </motion.g>

            {/* Orbital Ring 2 (counter-rotating) */}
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
                stroke="url(#qbit-ring-2)"
                strokeWidth="2.2"
                strokeOpacity="0.78"
              />
              <circle cx="44" cy="51" r="4.5" fill="#C084FC" stroke="#FFFFFF" strokeWidth="1.2" />
            </motion.g>

            {/* Outer subtle chrome equator ring */}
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
                stroke="#E2E8F0"
                strokeOpacity="0.28"
                strokeWidth="1.2"
                strokeDasharray="10 8"
              />
            </motion.g>

            {/* Glossy 3D Quantum Core Sphere */}
            <circle
              cx="100"
              cy="88"
              r="24"
              fill="url(#qbit-core)"
              stroke="#E0F2FE"
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
            <ellipse
              cx="92"
              cy="79"
              rx="8"
              ry="4.5"
              transform="rotate(-28 92 79)"
              fill="#FFFFFF"
              opacity="0.7"
            />

            {/* Frosted Glass Quantum Waveform Plate */}
            <rect
              x="34"
              y="140"
              width="132"
              height="36"
              rx="14"
              fill="rgba(16, 14, 32, 0.72)"
              stroke="rgba(187, 204, 215, 0.3)"
              strokeWidth="1.1"
            />

            {/* Continuously Animated Quantum Sine Waveform */}
            <g clipPath="url(#qbit-wave-clip)">
              <motion.path
                d="M 0 158 Q 16 144 33 158 T 66 158 T 99 158 T 132 158 T 165 158 T 198 158 T 231 158"
                fill="none"
                stroke="url(#qbit-wave)"
                strokeWidth="2.4"
                strokeLinecap="round"
                animate={reduced ? undefined : { x: [0, -66] }}
                transition={{ duration: hovered ? 1.4 : 2.4, repeat: Infinity, ease: 'linear' }}
              />
              <motion.path
                d="M 0 158 Q 16 169 33 158 T 66 158 T 99 158 T 132 158 T 165 158 T 198 158 T 231 158"
                fill="none"
                stroke="#C084FC"
                strokeOpacity="0.45"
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
