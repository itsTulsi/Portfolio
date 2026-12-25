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
  depth = 12,
  children,
}) => {
  const [hovered, setHovered] = useState(false);
  const reduced = Boolean(useReducedMotion());

  const x = useTransform(mouseX, [-1, 1], reduced ? [0, 0] : [-depth, depth]);
  const y = useTransform(mouseY, [-1, 1], reduced ? [0, 0] : [-depth * 0.8, depth * 0.8]);

  return (
    <motion.div
      style={{ x, y }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="relative group rounded-xl border border-line bg-surface p-4 sm:p-5 flex flex-col justify-between gap-3 select-none transition-colors hover:border-edge"
    >
      <div className="w-full aspect-square flex items-center justify-center">
        {children(hovered, reduced)}
      </div>

      <div>
        <p className="text-base font-semibold text-fg">{label}</p>
        <p className="text-[0.9375rem] text-fg-3">{subtitle}</p>
      </div>
    </motion.div>
  );
};

/* 1. Aegis — Security capability graph */
export const AegisArtifact: React.FC<{
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}> = ({ mouseX, mouseY }) => {
  const nodes = [
    { cx: 100, cy: 36, r: 8 },
    { cx: 158, cy: 76, r: 8 },
    { cx: 138, cy: 148, r: 8 },
    { cx: 62, cy: 148, r: 8 },
    { cx: 42, cy: 76, r: 8 },
  ];

  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 0],
    [0, 2],
  ];

  return (
    <ArtifactShell
      label="Aegis"
      subtitle="MCP capability graph"
      mouseX={mouseX}
      mouseY={mouseY}
      depth={10}
    >
      {(hovered, reduced) => (
        <svg viewBox="0 0 200 200" className="w-full h-full max-w-[160px]" aria-hidden="true">
          <circle
            cx="100"
            cy="100"
            r="72"
            fill="none"
            className="stroke-line"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />

          {edges.map(([a, b], idx) => (
            <line
              key={idx}
              x1={nodes[a].cx}
              y1={nodes[a].cy}
              x2={nodes[b].cx}
              y2={nodes[b].cy}
              className="stroke-fg-2"
              strokeWidth={hovered ? '2.2' : '1.5'}
            />
          ))}

          {/* Base plum hexagon */}
          <polygon
            points="100,64 130,81 130,115 100,132 70,115 70,81"
            className="fill-plum stroke-fg-2"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Key sand jewel */}
          <polygon
            points="100,82 114,98 100,114 86,98"
            className="fill-sand"
          />

          {nodes.map((node, i) => (
            <motion.circle
              key={i}
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              className={i === 0 ? 'fill-vermilion stroke-fg' : 'fill-raised stroke-fg-2'}
              strokeWidth="1.8"
              animate={
                reduced
                  ? undefined
                  : { scale: hovered ? [1, 1.15, 1] : [1, 1.06, 1] }
              }
              transition={{ duration: 2.2, delay: i * 0.25, repeat: Infinity }}
              style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
            />
          ))}
        </svg>
      )}
    </ArtifactShell>
  );
};

/* 2. Recallify — Stacked memory vault */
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
      depth={12}
    >
      {(hovered, reduced) => (
        <svg viewBox="0 0 200 200" className="w-full h-full max-w-[160px]" aria-hidden="true">
          {/* Base plum vault card */}
          <rect
            x="42"
            y="42"
            width="96"
            height="112"
            rx="10"
            className="fill-plum stroke-fg-2"
            strokeWidth="1.8"
          />
          {/* Middle raised card */}
          <motion.g
            animate={reduced ? undefined : { y: hovered ? -6 : -3 }}
            transition={{ duration: 0.25 }}
          >
            <rect
              x="54"
              y="48"
              width="96"
              height="112"
              rx="10"
              className="fill-raised stroke-fg-2"
              strokeWidth="1.8"
            />
          </motion.g>
          {/* Key sand front card */}
          <motion.g
            animate={reduced ? undefined : { y: hovered ? -10 : -4, x: hovered ? 6 : 2 }}
            transition={{ duration: 0.25 }}
          >
            <rect
              x="66"
              y="56"
              width="92"
              height="108"
              rx="10"
              className="fill-surface stroke-sand"
              strokeWidth="2"
            />
            <circle cx="84" cy="76" r="5" className="fill-vermilion" />
            <line x1="80" y1="100" x2="142" y2="100" className="stroke-fg-2" strokeWidth="3" strokeLinecap="round" />
            <line x1="80" y1="116" x2="132" y2="116" className="stroke-fg-2" strokeWidth="3" strokeLinecap="round" />
            <line x1="80" y1="132" x2="118" y2="132" className="stroke-sand" strokeWidth="3" strokeLinecap="round" />
          </motion.g>
        </svg>
      )}
    </ArtifactShell>
  );
};

/* 3. EcoScan — Civic geo globe & pin */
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
      depth={10}
    >
      {(hovered, reduced) => (
        <svg viewBox="0 0 200 200" className="w-full h-full max-w-[160px]" aria-hidden="true">
          {/* Base plum globe */}
          <circle
            cx="96"
            cy="112"
            r="56"
            className="fill-plum stroke-fg-2"
            strokeWidth="2"
          />
          <ellipse cx="96" cy="112" rx="56" ry="20" fill="none" className="stroke-fg-2" strokeWidth="1.4" />
          <ellipse cx="96" cy="112" rx="22" ry="56" fill="none" className="stroke-fg-2" strokeWidth="1.4" />

          {/* Route arc */}
          <path
            d="M 56 126 Q 92 84 132 82"
            fill="none"
            className="stroke-sand"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="56" cy="126" r="4.5" className="fill-vermilion" />

          {/* Pin in sand with vermilion center dot */}
          <motion.g
            animate={reduced ? undefined : { y: hovered ? [-2, -7, -2] : [0, -4, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M 132 82 C 132 82, 118 65, 118 55 A 14 14 0 1 1 146 55 C 146 65, 132 82, 132 82 Z"
              className="fill-sand stroke-fg-2"
              strokeWidth="1.5"
            />
            <circle cx="132" cy="55" r="5" className="fill-vermilion" />
          </motion.g>
        </svg>
      )}
    </ArtifactShell>
  );
};

/* 4. QBitX — Orbital rings & signal wave */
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
      depth={12}
    >
      {(hovered, reduced) => (
        <svg viewBox="0 0 200 200" className="w-full h-full max-w-[160px]" aria-hidden="true">
          <motion.g
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{ duration: hovered ? 10 : 18, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '100px 88px' }}
          >
            <ellipse
              cx="100"
              cy="88"
              rx="68"
              ry="24"
              transform="rotate(-24 100 88)"
              fill="none"
              className="stroke-fg-2"
              strokeWidth="2"
            />
            <circle cx="160" cy="60" r="5" className="fill-sand" />
          </motion.g>

          <motion.g
            animate={reduced ? undefined : { rotate: -360 }}
            transition={{ duration: hovered ? 12 : 22, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '100px 88px' }}
          >
            <ellipse
              cx="100"
              cy="88"
              rx="64"
              ry="22"
              transform="rotate(34 100 88)"
              fill="none"
              className="stroke-fg-2"
              strokeWidth="1.8"
            />
            <circle cx="44" cy="54" r="4.5" className="fill-vermilion" />
          </motion.g>

          {/* Base plum core sphere */}
          <circle
            cx="100"
            cy="88"
            r="22"
            className="fill-plum stroke-sand"
            strokeWidth="2"
          />

          {/* Waveform box */}
          <rect
            x="34"
            y="142"
            width="132"
            height="32"
            rx="8"
            className="fill-raised stroke-line"
            strokeWidth="1.5"
          />
          <path
            d="M 46 158 Q 62 146 78 158 T 110 158 T 142 158 T 156 158"
            fill="none"
            className="stroke-sand"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      )}
    </ArtifactShell>
  );
};
