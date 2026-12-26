import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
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
        <span className="font-semibold text-sand-fg">{label}</span>
        <span className="text-fg-2"> · {subtitle}</span>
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
              className="stroke-fg-3"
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
                    className="stroke-fg-3"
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

            {/* Sand hexagon core with plum inner diamond */}
            <polygon
              points="100,64 130,81 130,115 100,132 70,115 70,81"
              className="fill-sand stroke-night"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="100,82 114,98 100,114 86,98"
              className="fill-plum stroke-night"
              strokeWidth="1.4"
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
                  className={node.id === 0 ? 'fill-vermilion stroke-night' : 'fill-steel stroke-night'}
                  strokeWidth="1.6"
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
 * 2. RECALLIFY — Choreographed 3.5" HD Floppy Disk Stack (Top-Right)
 * ============================================================================ */
interface FloppySpec {
  id: string;
  label: string;
  code: string;
  shellClass: string;
  edgeClass: string;
  shutterBgClass: string;
  shutterInkClass: string;
  decalBgClass: string;
  decalInkClass: string;
  accentClass: string;
  glyph: 'cluster' | 'burst' | 'cards' | 'orbit' | 'wave';
}

const FLOPPY_DISKS: FloppySpec[] = [
  {
    id: 'recallify',
    label: 'Recallify',
    code: 'SA 001',
    shellClass: 'bg-raised border-edge/60 text-fg',
    edgeClass: 'border-fg/15',
    shutterBgClass: 'bg-gradient-to-br from-fg-2 via-fg-3/90 to-fg-2 border-night/40',
    shutterInkClass: 'text-night',
    decalBgClass: 'bg-night border-edge/40',
    decalInkClass: 'text-fg',
    accentClass: 'bg-steel',
    glyph: 'cluster',
  },
  {
    id: 'traces',
    label: 'Traces',
    code: 'SA 002',
    shellClass: 'bg-sand border-ink/25 text-ink',
    edgeClass: 'border-ink/20',
    shutterBgClass: 'bg-gradient-to-br from-vermilion via-vermilion-hover to-vermilion border-ink/25',
    shutterInkClass: 'text-on-vermilion',
    decalBgClass: 'bg-surface border-line',
    decalInkClass: 'text-fg',
    accentClass: 'bg-vermilion',
    glyph: 'burst',
  },
  {
    id: 'diagrams',
    label: 'Diagrams',
    code: 'SA 003',
    shellClass: 'bg-plum border-edge/60 text-fg',
    edgeClass: 'border-fg/15',
    shutterBgClass: 'bg-gradient-to-r from-steel via-sand to-vermilion border-night/30',
    shutterInkClass: 'text-ink',
    decalBgClass: 'bg-night/95 border-edge/40',
    decalInkClass: 'text-fg',
    accentClass: 'bg-sand',
    glyph: 'cards',
  },
  {
    id: 'context',
    label: 'Context',
    code: 'SA 004',
    shellClass: 'bg-steel-card border-ink/25 text-ink',
    edgeClass: 'border-ink/20',
    shutterBgClass: 'bg-gradient-to-br from-sand via-sand/85 to-vermilion/80 border-ink/25',
    shutterInkClass: 'text-ink',
    decalBgClass: 'bg-raised border-edge/50',
    decalInkClass: 'text-fg',
    accentClass: 'bg-steel',
    glyph: 'orbit',
  },
  {
    id: 'snapshot',
    label: 'Snapshot',
    code: 'SA 005',
    shellClass: 'bg-steel border-ink/25 text-ink',
    edgeClass: 'border-ink/20',
    shutterBgClass: 'bg-gradient-to-br from-fg via-steel-card to-fg-2 border-ink/25',
    shutterInkClass: 'text-ink',
    decalBgClass: 'bg-night border-edge/40',
    decalInkClass: 'text-fg',
    accentClass: 'bg-vermilion',
    glyph: 'wave',
  },
];

const FloppyGlyph: React.FC<{ kind: FloppySpec['glyph'] }> = ({ kind }) => {
  switch (kind) {
    case 'cluster':
      return (
        <svg viewBox="0 0 48 36" className="w-8 h-6" aria-hidden="true">
          <circle cx="19" cy="11" r="5" className="fill-vermilion" />
          <circle cx="29" cy="11" r="5" className="fill-sand" />
          <circle cx="19" cy="21" r="5" className="fill-steel" />
          <circle cx="29" cy="21" r="5" className="fill-plum stroke-fg/40" strokeWidth="1" />
          <circle cx="19" cy="30" r="4.5" className="fill-sand/85" />
        </svg>
      );
    case 'burst':
      return (
        <svg viewBox="0 0 48 36" className="w-8 h-6" aria-hidden="true">
          {[0, 30, 60, 90, 120, 150].map((deg) => (
            <rect
              key={deg}
              x="22.5"
              y="4"
              width="3"
              height="28"
              rx="1.5"
              className="fill-vermilion/85"
              transform={`rotate(${deg} 24 18)`}
            />
          ))}
          <circle cx="24" cy="18" r="3.5" className="fill-sand" />
        </svg>
      );
    case 'cards':
      return (
        <svg viewBox="0 0 48 36" className="w-8 h-6" aria-hidden="true">
          <rect x="10" y="7" width="13" height="10" rx="2" className="fill-steel" />
          <rect x="25" y="7" width="13" height="10" rx="2" className="fill-vermilion" />
          <rect x="17" y="19" width="14" height="10" rx="2" className="fill-sand" />
          <path d="M 23 12 L 25 12 M 24 17 L 24 19" className="stroke-fg-2" strokeWidth="1.4" />
        </svg>
      );
    case 'orbit':
      return (
        <svg viewBox="0 0 48 36" className="w-8 h-6" aria-hidden="true">
          <circle cx="24" cy="18" r="9" fill="none" className="stroke-steel" strokeWidth="2" />
          <ellipse cx="24" cy="18" rx="15" ry="6" fill="none" className="stroke-sand" strokeWidth="1.6" transform="rotate(-24 24 18)" />
          <circle cx="24" cy="18" r="3.2" className="fill-vermilion" />
        </svg>
      );
    case 'wave':
      return (
        <svg viewBox="0 0 48 36" className="w-8 h-6" aria-hidden="true">
          <path d="M 6 18 Q 15 6 24 18 T 42 18" fill="none" className="stroke-steel" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 6 22 Q 15 30 24 20 T 42 16" fill="none" className="stroke-sand" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
};

export const RecallifyArtifact: React.FC<{
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}> = ({ mouseX, mouseY }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [leavingIdx, setLeavingIdx] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const leaveTimerRef = useRef<number | null>(null);
  const reduced = Boolean(useReducedMotion());

  const cycleNext = useCallback(() => {
    setActiveIdx((current) => {
      const next = (current + 1) % FLOPPY_DISKS.length;
      setLeavingIdx(current);
      if (leaveTimerRef.current !== null) window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = window.setTimeout(() => {
        setLeavingIdx(null);
      }, 740);
      return next;
    });
  }, []);

  useEffect(() => {
    if (reduced || isPaused) return;
    const timer = window.setInterval(cycleNext, 2200);
    return () => window.clearInterval(timer);
  }, [cycleNext, isPaused, reduced]);

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current !== null) window.clearTimeout(leaveTimerRef.current);
    };
  }, []);

  return (
    <ArtifactShell
      label="Recallify"
      subtitle="Offline memory vault"
      mouseX={mouseX}
      mouseY={mouseY}
      depth={20}
    >
      {(hovered, isReduced) => (
        <motion.div
          onClick={cycleNext}
          onPointerEnter={() => setIsPaused(true)}
          onPointerLeave={() => setIsPaused(false)}
          animate={isReduced ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          className="relative w-full aspect-square flex items-center justify-center"
          style={{ perspective: 780 }}
          title="Click to cycle memory cartridges"
        >
          {FLOPPY_DISKS.map((disk, idx) => {
            const total = FLOPPY_DISKS.length;
            const slot = (idx - activeIdx + total) % total;
            const justSentToBack = !isReduced && idx === leavingIdx;

            const restY = 14 - slot * 8.5;
            const restX = -slot * 3;
            const restRotate = 6 - slot * 3.6;
            const restScale = 1 - slot * 0.042;
            const restZ = 50 - slot * 10;

            return (
              <motion.div
                key={disk.id}
                initial={false}
                animate={
                  justSentToBack
                    ? {
                        y: [14, 58, restY],
                        x: [0, 10, restX],
                        rotateZ: [6, 12, restRotate],
                        scale: [1, 1.04, restScale],
                        opacity: [1, 0.92, 1],
                        zIndex: [50, 55, restZ],
                      }
                    : {
                        y: restY,
                        x: hovered && slot === 0 ? 3 : restX,
                        rotateZ: hovered && slot === 0 ? 3 : restRotate,
                        scale: hovered && slot === 0 ? 1.04 : restScale,
                        opacity: 1,
                        zIndex: restZ,
                      }
                }
                transition={
                  justSentToBack
                    ? {
                        duration: 0.72,
                        times: [0, 0.42, 1],
                        ease: [0.22, 1, 0.36, 1],
                      }
                    : {
                        duration: 0.52,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
                className={`absolute w-[66%] h-[71%] rounded-md border shadow-[0_14px_26px_rgb(var(--rgb-night)/0.45)] overflow-hidden flex flex-col justify-between p-1.5 ${disk.shellClass}`}
                style={{
                  clipPath: 'polygon(0 0, 88% 0, 100% 11%, 100% 100%, 0 100%)',
                }}
              >
                {/* Top Zone: Shutter + Grip ridges + HD stamp & LED indicator */}
                <div className="relative flex items-start justify-between h-[37%] px-0.5 pt-0.5">
                  {/* Left lock notch + ridges */}
                  <div className="flex flex-col items-start gap-1">
                    <span className={`block h-1.5 w-1.5 rounded-[1px] border ${disk.edgeClass} opacity-75`} />
                    <div className="flex gap-[1.5px] opacity-40">
                      <span className="h-2 w-[1px] bg-current" />
                      <span className="h-2 w-[1px] bg-current" />
                      <span className="h-2 w-[1px] bg-current" />
                    </div>
                  </div>

                  {/* Brushed Metal Sliding Shutter (glides laterally on hero hold) */}
                  <motion.div
                    animate={
                      slot === 0 && !isReduced
                        ? { x: [0, 5, 0] }
                        : { x: 0 }
                    }
                    transition={
                      slot === 0 && !isReduced
                        ? { duration: 1.5, ease: 'easeInOut' }
                        : { duration: 0.25 }
                    }
                    className={`relative w-[56%] h-full rounded-b-[3px] border px-1.5 py-1 flex items-center justify-between shadow-inner ${disk.shutterBgClass} ${disk.shutterInkClass}`}
                  >
                    <div className="flex flex-col justify-between h-full">
                      <span className="text-[6px] font-mono font-bold tracking-tight opacity-75 leading-none">
                        3.5&quot; 2HD
                      </span>
                      <span className="text-[5.5px] font-mono opacity-65 leading-none">
                        MEM/VAULT
                      </span>
                    </div>
                    {/* Rectangular shutter magnetic aperture slot */}
                    <span className="w-[24%] h-[82%] rounded-[1.5px] bg-night/85 border border-fg/10" />
                  </motion.div>

                  {/* Embossed HD Stamp + Status LED Slit */}
                  <div className="flex flex-col items-end gap-1.5 pr-1 pt-0.5">
                    <span className="text-[8px] font-black tracking-tighter opacity-65 leading-none">
                      HD
                    </span>
                    <span
                      className={`h-[2.5px] w-2.5 rounded-full transition-opacity duration-200 ${disk.accentClass} ${
                        slot === 0 ? 'opacity-100' : 'opacity-30'
                      }`}
                    />
                  </div>
                </div>

                {/* Bottom Recessed Glossy Label Decal */}
                <div
                  className={`relative h-[58%] rounded-[4px] border px-2 py-1.5 flex flex-col justify-between ${disk.decalBgClass} ${disk.decalInkClass}`}
                >
                  <div className="flex items-center justify-between opacity-50 text-[5px] font-mono">
                    <span>+</span>
                    <span className={`h-1 w-3 rounded-full ${disk.accentClass}`} />
                    <span>+</span>
                  </div>

                  <div className="flex items-center justify-center my-auto">
                    <FloppyGlyph kind={disk.glyph} />
                  </div>

                  <div className="flex items-end justify-between gap-1">
                    <span className="text-[8.5px] font-semibold tracking-tight leading-none truncate">
                      {disk.label}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="flex gap-[1px] items-end opacity-65">
                        <span className="w-[1px] h-1.5 bg-current" />
                        <span className="w-[1.5px] h-1.5 bg-current" />
                        <span className="w-[1px] h-1.5 bg-current" />
                        <span className="w-[1.5px] h-1.5 bg-current" />
                      </span>
                      <span className="text-[5px] font-mono opacity-65 leading-none">
                        {disk.code}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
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
  const clipId = `eco-globe-clip-${useId().replace(/:/g, '')}`;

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
              <clipPath id={clipId}>
                <circle cx="96" cy="112" r="58" />
              </clipPath>
            </defs>

            {/* Steel globe sphere */}
            <circle
              cx="96"
              cy="112"
              r="58"
              className="fill-steel stroke-night"
              strokeWidth="2"
            />

            {/* Latitude & Longitude Wireframe */}
            <g clipPath={`url(#${clipId})`} opacity={hovered ? 0.85 : 0.65}>
              <ellipse cx="96" cy="112" rx="58" ry="19" fill="none" className="stroke-night" strokeWidth="1.1" />
              <ellipse cx="96" cy="90" rx="52" ry="13" fill="none" className="stroke-night" strokeWidth="1" />
              <ellipse cx="96" cy="134" rx="52" ry="13" fill="none" className="stroke-night" strokeWidth="1" />
              <ellipse cx="96" cy="112" rx="24" ry="58" fill="none" className="stroke-night" strokeWidth="1.1" />
              <ellipse cx="96" cy="112" rx="44" ry="58" fill="none" className="stroke-night" strokeWidth="1" />
            </g>

            {/* Route Arc & Moving Vermilion Dash */}
            <path
              d="M 56 128 Q 88 86 132 82"
              fill="none"
              className="stroke-night"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <motion.path
              d="M 56 128 Q 88 86 132 82"
              fill="none"
              className="stroke-vermilion"
              strokeWidth={hovered ? '3' : '2.5'}
              strokeLinecap="round"
              strokeDasharray="20 75"
              animate={reduced ? undefined : { strokeDashoffset: [95, 0] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'linear' }}
            />

            <path
              d="M 76 146 Q 112 128 132 82"
              fill="none"
              className="stroke-night"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />

            <circle cx="56" cy="128" r="4.2" className="fill-vermilion stroke-night" strokeWidth="1.2" />
            <circle cx="76" cy="146" r="3.4" className="fill-sand stroke-night" strokeWidth="1" />

            {/* Landing Pulse Ring */}
            <motion.ellipse
              cx="132"
              cy="82"
              rx="10"
              ry="4.5"
              fill="none"
              className="stroke-vermilion"
              strokeWidth="1.6"
              animate={
                reduced
                  ? { opacity: 0.6 }
                  : { opacity: [0.9, 0.2, 0.9], scale: [0.7, 1.45, 0.7] }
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
                className="fill-sand stroke-night"
                strokeWidth="1.6"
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
  const clipId = `qbit-wave-clip-box-${useId().replace(/:/g, '')}`;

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
              <clipPath id={clipId}>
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
              <circle cx="164" cy="60" r="4.8" className="fill-sand stroke-night" strokeWidth="1.4" />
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
              <circle cx="44" cy="51" r="4.5" className="fill-steel stroke-night" strokeWidth="1.4" />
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
                className="stroke-fg-3"
                strokeWidth="1.2"
                strokeDasharray="10 8"
              />
            </motion.g>

            {/* Centre Ball in Vermilion */}
            <circle
              cx="100"
              cy="88"
              r="24"
              className="fill-vermilion stroke-night"
              strokeWidth="2"
            />
            <circle cx="92" cy="79" r="4" className="fill-sand" />

            {/* Wave Box in Night */}
            <rect
              x="34"
              y="140"
              width="132"
              height="36"
              rx="10"
              className="fill-night stroke-night"
              strokeWidth="1.6"
            />

            {/* Continuously Animated Quantum Sine Waveform */}
            <g clipPath={`url(#${clipId})`}>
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
