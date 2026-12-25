import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ChevronLeft, ChevronRight, Trophy, Award, Code2, X } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { useDialogA11y } from '../lib/useDialogA11y';

interface WinItem {
  number: string;
  result: string;
  event: string;
  issuer: string;
  context: string;
  description: string;
  tags: string[];
  iconType: 'trophy' | 'award' | 'code';
}

const WINS: WinItem[] = [
  {
    number: '01',
    result: '1st of 806',
    event: 'NitroStack × MCP To The Moon Buildathon',
    issuer: 'NitroStack × MCP Buildathon',
    context: 'Selected from 806 participants',
    description:
      'Won 1st place out of 806 participants with my team by building Aegis, a capability-graph MCP security server that detects risky tool permission combinations.',
    tags: ['Agentic AI', 'MCP', 'Hackathon'],
    iconType: 'trophy',
  },
  {
    number: '02',
    result: '3rd place',
    event: 'The Last Commit — Agentic AI Hackathon',
    issuer: 'SRMIST',
    context: 'Agentic AI Hackathon',
    description:
      'Earned 3rd place at The Last Commit Agentic AI Hackathon at SRMIST by designing and presenting a working intelligent agent workflow under competition deadlines.',
    tags: ['Agentic AI', 'SRMIST', 'Hackathon'],
    iconType: 'award',
  },
  {
    number: '03',
    result: 'Top 12 teams',
    event: 'Kernel Panic — DevFest On Campus',
    issuer: 'GDG SRM',
    context: '500+ participants',
    description:
      'Ranked among the Top 12 teams out of 500+ participants at GDG SRM Kernel Panic during DevFest On Campus.',
    tags: ['DevFest', 'GDG SRM', 'Hackathon'],
    iconType: 'award',
  },
  {
    number: '04',
    result: '1st place',
    event: 'Techknow — Certificate of Merit',
    issuer: 'SRMIST',
    context: 'Certificate of Merit',
    description:
      'Awarded 1st place and the Certificate of Merit at Techknow, SRMIST for technical presentation and engineering execution.',
    tags: ['Techknow', 'SRMIST', 'Merit'],
    iconType: 'trophy',
  },
  {
    number: '05',
    result: 'Workshop',
    event: 'ENDURO Software Training & Personality Workshop',
    issuer: 'IIT Hyderabad collaboration',
    context: 'Software & Leadership Training',
    description:
      'Completed the intensive ENDURO Software Training & Inner Personality Development Workshop conducted in collaboration with IIT Hyderabad.',
    tags: ['Software training', 'IIT Hyderabad'],
    iconType: 'code',
  },
];

const Dots806Canvas: React.FC<{ reduced: boolean }> = ({ reduced }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animatedOnceRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const readPalette = () => {
      const styles = getComputedStyle(document.documentElement);
      return {
        vermilion: styles.getPropertyValue('--color-vermilion').trim() || 'rgb(255, 98, 64)',
      };
    };
    let { vermilion } = readPalette();
    const nightMuted = 'rgba(10, 10, 10, 0.24)';
    let currentProgress = 0;

    const COLS = 31;
    const ROWS = 26; // 31 * 26 = 806 exact dots
    const TOTAL = COLS * ROWS;
    const HIGHLIGHT_IDX = 394; // prominent interior dot landing last

    const drawDots = (progress: number) => {
      currentProgress = progress;
      const rect = canvas.getBoundingClientRect();
      const cssW = Math.max(220, rect.width || 280);
      const cssH = Math.max(104, rect.height || 120);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      const padX = 6;
      const padY = 6;
      const stepX = (cssW - padX * 2) / (COLS - 1);
      const stepY = (cssH - padY * 2) / (ROWS - 1);
      const visibleCount = Math.floor(progress * (TOTAL - 1));

      let drawn = 0;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const idx = r * COLS + c;
          if (idx === HIGHLIGHT_IDX) continue;
          if (drawn <= visibleCount || progress >= 1) {
            ctx.beginPath();
            ctx.arc(padX + c * stepX, padY + r * stepY, 1.4, 0, Math.PI * 2);
            ctx.fillStyle = nightMuted;
            ctx.fill();
          }
          drawn++;
        }
      }

      // Draw vermilion dot last at the end of the 700ms reveal
      if (progress >= 0.96) {
        const hr = Math.floor(HIGHLIGHT_IDX / COLS);
        const hc = HIGHLIGHT_IDX % COLS;
        ctx.beginPath();
        ctx.arc(padX + hc * stepX, padY + hr * stepY, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = vermilion;
        ctx.fill();
      }
    };

    const mo = new MutationObserver(() => {
      ({ vermilion } = readPalette());
      drawDots(currentProgress);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    if (reduced || animatedOnceRef.current) {
      drawDots(1);
      const onResize = () => drawDots(1);
      window.addEventListener('resize', onResize, { passive: true });
      return () => {
        mo.disconnect();
        window.removeEventListener('resize', onResize);
      };
    }

    let rafId = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        animatedOnceRef.current = true;
        const start = performance.now();
        const duration = 700;

        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          drawDots(t);
          if (t < 1) {
            rafId = window.requestAnimationFrame(tick);
          }
        };
        rafId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    drawDots(0);
    io.observe(canvas);

    return () => {
      mo.disconnect();
      io.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [reduced]);

  return (
    <div data-mascot-zone="dots-806" className="my-4">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="806 dots with one highlighted"
        className="w-full h-[112px] block"
      />
      <p className="mt-2 text-[0.9375rem] font-medium text-ink">
        806 people took part. My team came first.
      </p>
    </div>
  );
};

const WinIcon: React.FC<{
  type: WinItem['iconType'];
  active: boolean;
  reduced: boolean;
}> = ({ type, active, reduced }) => {
  const boxClass = active
    ? 'border-ink/25 bg-ink/10 text-ink'
    : 'border-line bg-surface text-fg-2';

  return (
    <motion.div
      key={active ? 'active' : 'side'}
      initial={reduced ? false : { rotateY: active ? -180 : 0, scale: active ? 0.88 : 1 }}
      animate={
        reduced || !active
          ? { rotateY: 0, scale: 1 }
          : { y: [0, -3, 0], rotateY: [-10, 10, -10], rotateX: [3, -3, 3], scale: 1 }
      }
      transition={
        active && !reduced
          ? {
              rotateY: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
              rotateX: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
              y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
              scale: { duration: 0.35, ease: 'easeOut' },
            }
          : { duration: 0.35, ease: 'easeOut' }
      }
      style={{ transformPerspective: 500 }}
      className={`h-11 w-11 rounded-md border flex items-center justify-center shrink-0 ${boxClass}`}
    >
      {type === 'trophy' && <Trophy className="h-5 w-5" aria-hidden="true" />}
      {type === 'award' && <Award className="h-5 w-5" aria-hidden="true" />}
      {type === 'code' && <Code2 className="h-5 w-5" aria-hidden="true" />}
    </motion.div>
  );
};

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const OCTA_VERTS: Vec3[] = [
  { x: 0, y: 1.18, z: 0 },
  { x: 0.95, y: 0, z: 0 },
  { x: 0, y: 0, z: 0.95 },
  { x: -0.95, y: 0, z: 0 },
  { x: 0, y: 0, z: -0.95 },
  { x: 0, y: -1.18, z: 0 },
];

const OCTA_FACES: [number, number, number][] = [
  [0, 1, 2],
  [0, 2, 3],
  [0, 3, 4],
  [0, 4, 1],
  [5, 2, 1],
  [5, 3, 2],
  [5, 4, 3],
  [5, 1, 4],
];

const WinTrophy3DCanvas: React.FC<{ activeIndex: number; reduced: boolean }> = ({
  activeIndex,
  reduced,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spinBoostRef = useRef(0);
  const pointerTiltRef = useRef({ x: 0, y: 0, inside: false });

  useEffect(() => {
    if (!reduced) {
      spinBoostRef.current = 0.16;
    }
  }, [activeIndex, reduced]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const readPalette = () => {
      const styles = getComputedStyle(document.documentElement);
      return {
        vermilion: styles.getPropertyValue('--color-vermilion').trim() || 'rgb(255, 98, 64)',
        sand: styles.getPropertyValue('--color-sand').trim() || 'rgb(233, 216, 188)',
        steel: styles.getPropertyValue('--color-steel').trim() || 'rgb(141, 180, 220)',
        ringFront: document.documentElement.dataset.theme === 'light'
          ? 'rgba(146, 84, 18, 0.55)'
          : 'rgba(233, 216, 188, 0.55)',
      };
    };
    let palette = readPalette();
    let { vermilion, sand, steel } = palette;

    const mo = new MutationObserver(() => {
      palette = readPalette();
      ({ vermilion, sand, steel } = palette);
      if (reduced) drawScene();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    let angleY = 0.55;
    let angleX = 0.36;
    let ringAngle = 0;
    let inView = true;
    let rafId = 0;
    let lastTime = performance.now();

    const rotatePoint = (v: Vec3, rx: number, ry: number): Vec3 => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = v.x * cosY + v.z * sinY;
      const z1 = -v.x * sinY + v.z * cosY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = v.y * cosX - z1 * sinX;
      const z2 = v.y * sinX + z1 * cosX;

      return { x: x1, y: y2, z: z2 };
    };

    const project = (v: Vec3, cx: number, cy: number, scale: number) => {
      const dist = 3.4;
      const factor = dist / (dist - v.z);
      return {
        x: cx + v.x * scale * factor,
        y: cy - v.y * scale * factor,
        z: v.z,
      };
    };

    const drawScene = () => {
      const rect = canvas.getBoundingClientRect();
      const size = Math.max(76, Math.round(rect.width || 88));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
        canvas.width = size * dpr;
        canvas.height = size * dpr;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const scale = size * 0.27;

      // Back orbital 3D ring segments
      const RING_STEPS = 40;
      const ringPts: { x: number; y: number; z: number }[] = [];
      for (let i = 0; i <= RING_STEPS; i++) {
        const theta = (i / RING_STEPS) * Math.PI * 2;
        const base: Vec3 = {
          x: Math.cos(theta) * 1.48,
          y: Math.sin(theta) * 0.24,
          z: Math.sin(theta) * 1.48,
        };
        const tilted = rotatePoint(base, angleX * 0.65 + 0.35, ringAngle);
        ringPts.push(project(tilted, cx, cy, scale));
      }

      // Draw rear half of 3D orbital ring behind the crystal
      ctx.lineWidth = 1.25;
      for (let i = 0; i < RING_STEPS; i++) {
        if ((ringPts[i].z + ringPts[i + 1].z) * 0.5 < 0) {
          ctx.beginPath();
          ctx.moveTo(ringPts[i].x, ringPts[i].y);
          ctx.lineTo(ringPts[i + 1].x, ringPts[i + 1].y);
          ctx.strokeStyle = 'rgba(141, 180, 220, 0.26)';
          ctx.stroke();
        }
      }

      // Project 3D octahedron facets sorted back-to-front
      const rotatedVerts = OCTA_VERTS.map((v) => rotatePoint(v, angleX, angleY));
      const projectedVerts = rotatedVerts.map((v) => project(v, cx, cy, scale));

      const faces = OCTA_FACES.map(([i0, i1, i2], fIdx) => {
        const v0 = rotatedVerts[i0];
        const v1 = rotatedVerts[i1];
        const v2 = rotatedVerts[i2];
        const ux = v1.x - v0.x;
        const uy = v1.y - v0.y;
        const uz = v1.z - v0.z;
        const vx = v2.x - v0.x;
        const vy = v2.y - v0.y;
        const vz = v2.z - v0.z;

        const nx = uy * vz - uz * vy;
        const ny = uz * vx - ux * vz;
        const nz = ux * vy - uy * vx;
        const len = Math.hypot(nx, ny, nz) || 1;
        const light = Math.max(0.15, (nx * 0.38 + ny * 0.62 + nz * 0.68) / len);

        return {
          i0,
          i1,
          i2,
          fIdx,
          avgZ: (v0.z + v1.z + v2.z) / 3,
          light,
          frontFacing: nz > -0.15,
        };
      }).sort((a, b) => a.avgZ - b.avgZ);

      for (const face of faces) {
        if (!face.frontFacing) continue;
        const p0 = projectedVerts[face.i0];
        const p1 = projectedVerts[face.i1];
        const p2 = projectedVerts[face.i2];

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.closePath();

        if (face.fIdx % 4 === 0) {
          ctx.fillStyle = vermilion;
          ctx.globalAlpha = 0.3 + face.light * 0.58;
        } else if (face.fIdx < 4) {
          ctx.fillStyle = sand;
          ctx.globalAlpha = 0.22 + face.light * 0.5;
        } else {
          ctx.fillStyle = steel;
          ctx.globalAlpha = 0.14 + face.light * 0.34;
        }
        ctx.fill();

        ctx.globalAlpha = 0.72;
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = sand;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Draw front half of 3D orbital ring in front of the crystal
      for (let i = 0; i < RING_STEPS; i++) {
        if ((ringPts[i].z + ringPts[i + 1].z) * 0.5 >= 0) {
          ctx.beginPath();
          ctx.moveTo(ringPts[i].x, ringPts[i].y);
          ctx.lineTo(ringPts[i + 1].x, ringPts[i + 1].y);
          ctx.strokeStyle = palette.ringFront;
          ctx.stroke();
        }
      }

      // Orbiting 3D marker node on the ring
      const orbBase: Vec3 = {
        x: Math.cos(-ringAngle * 1.4) * 1.48,
        y: Math.sin(-ringAngle * 1.4) * 0.24,
        z: Math.sin(-ringAngle * 1.4) * 1.48,
      };
      const orbProj = project(rotatePoint(orbBase, angleX * 0.65 + 0.35, ringAngle), cx, cy, scale);
      ctx.beginPath();
      ctx.arc(orbProj.x, orbProj.y, orbProj.z > 0 ? 3.1 : 2.1, 0, Math.PI * 2);
      ctx.fillStyle = vermilion;
      ctx.fill();
    };

    if (reduced) {
      drawScene();
      const onResize = () => drawScene();
      window.addEventListener('resize', onResize, { passive: true });
      return () => {
        mo.disconnect();
        window.removeEventListener('resize', onResize);
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!inView) {
        lastTime = now;
        return;
      }
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      spinBoostRef.current *= Math.exp(-dt * 4.2);
      const tiltTargetX = pointerTiltRef.current.inside ? pointerTiltRef.current.y * 0.48 : 0.36;
      const yawSpeed = 0.72 + spinBoostRef.current * 24 + (pointerTiltRef.current.inside ? pointerTiltRef.current.x * 1.6 : 0);

      angleY += yawSpeed * dt;
      angleX += (tiltTargetX - angleX) * Math.min(1, dt * 6);
      ringAngle -= (0.45 + spinBoostRef.current * 10) * dt;

      drawScene();
    };

    drawScene();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      mo.disconnect();
      io.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [reduced]);

  return (
    <div
      data-mascot-zone="wins-3d"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        pointerTiltRef.current = {
          x: ((e.clientX - r.left) / r.width - 0.5) * 2,
          y: ((e.clientY - r.top) / r.height - 0.5) * 2,
          inside: true,
        };
      }}
      onPointerLeave={() => {
        pointerTiltRef.current = { x: 0, y: 0, inside: false };
      }}
      className="h-[88px] w-[88px] rounded-xl border border-line bg-raised/70 flex items-center justify-center shrink-0"
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive 3D rotating achievement prism"
        className="w-[84px] h-[84px] block"
      />
    </div>
  );
};

interface WinCard3DProps {
  item: WinItem;
  index: number;
  position: 'left' | 'center' | 'right';
  reduced: boolean;
  onSelectCenter: (item: WinItem) => void;
  onPromoteSide: (index: number) => void;
}

const WinCard3D: React.FC<WinCard3DProps> = ({
  item,
  index,
  position,
  reduced,
  onSelectCenter,
  onPromoteSide,
}) => {
  const isCenter = position === 'center';
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 220, damping: 24 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 220, damping: 24 });

  const stageRotateY = reduced ? 0 : position === 'left' ? 11 : position === 'right' ? -11 : 0;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-ny * 8);
    tiltY.set(nx * 10);
  };

  const handlePointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.div
      layout={!reduced}
      initial={reduced ? false : { opacity: 0, y: 14, scale: 0.94, rotateY: stageRotateY }}
      animate={{
        opacity: isCenter ? 1 : 0.88,
        y: isCenter ? 0 : 8,
        scale: isCenter ? 1.02 : 0.94,
        rotateY: stageRotateY,
      }}
      whileHover={reduced ? undefined : { y: isCenter ? -6 : 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 240, damping: 26 }}
      style={{ transformPerspective: 1200 }}
      className={isCenter ? 'z-10' : 'z-0'}
    >
      <motion.article
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          reduced
            ? undefined
            : {
                transformPerspective: 1100,
                rotateX: smoothTiltX,
                rotateY: smoothTiltY,
              }
        }
        className={`flex flex-col justify-between rounded-xl border p-6 sm:p-7 min-h-[350px] h-full transition-colors duration-150 ${
          isCenter
            ? 'bg-sand text-ink border-sand'
            : 'bg-raised text-fg border-line hover:border-edge'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-3 mb-5">
            <div>
              <p className={`text-[0.9375rem] font-medium ${isCenter ? 'text-ink' : 'text-fg-2'}`}>
                {item.number} · {item.issuer}
              </p>
              <p className={`text-[0.9375rem] ${isCenter ? 'text-ink' : 'text-fg-3'}`}>
                {item.context}
              </p>
            </div>
            <WinIcon type={item.iconType} active={isCenter} reduced={reduced} />
          </div>

          <motion.p
            key={`${item.number}-${isCenter ? 'center' : 'side'}`}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`text-3xl sm:text-4xl font-bold tracking-[-0.02em] leading-none mb-2 ${
              isCenter ? 'text-ink' : 'text-sand-fg'
            }`}
          >
            {item.result}
          </motion.p>

          <h3 className={`text-xl font-semibold leading-snug mb-3 ${isCenter ? 'text-ink' : 'text-fg'}`}>
            {item.event}
          </h3>

          {isCenter && item.number === '01' ? (
            <Dots806Canvas reduced={reduced} />
          ) : (
            <p className={`text-[1.0625rem] leading-[1.6] max-w-[65ch] ${isCenter ? 'text-ink' : 'text-fg-2'}`}>
              {item.description}
            </p>
          )}
        </div>

        <div className="pt-5 flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className={`rounded-md border px-2.5 py-1 text-[0.875rem] ${
                  isCenter ? 'border-ink/30 text-ink' : 'border-line text-fg-2'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>

          <div>
            {isCenter ? (
              <button
                type="button"
                onClick={() => onSelectCenter(item)}
                className="btn bg-ink text-sand hover:bg-raised hover:text-fg text-[0.9375rem] cursor-pointer"
              >
                View details
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onPromoteSide(index)}
                className="btn btn-line text-[0.9375rem] cursor-pointer"
              >
                Show
              </button>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
};

export const CertificationsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedWin, setSelectedWin] = useState<WinItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  useDialogA11y(Boolean(selectedWin), () => setSelectedWin(null), dialogRef);

  const total = WINS.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const visibleSlots = [
    { item: WINS[prevIndex], index: prevIndex, position: 'left' as const },
    { item: WINS[activeIndex], index: activeIndex, position: 'center' as const },
    { item: WINS[nextIndex], index: nextIndex, position: 'right' as const },
  ];

  const handleDeckKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex(prevIndex);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex(nextIndex);
    }
  };

  return (
    <section
      id="certifications"
      className="bg-night border-b border-line py-[clamp(72px,9vw,128px)] px-[clamp(20px,5vw,64px)]"
    >
      <div className="max-w-page mx-auto">
        <FadeIn delay={0} y={12} className="mb-10 sm:mb-12">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2>Wins</h2>
              <p className="text-[1.25rem] text-fg-2 mt-3 max-w-[65ch]">
                Hackathons, mostly. Little sleep, good teams.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <WinTrophy3DCanvas activeIndex={activeIndex} reduced={prefersReducedMotion} />
              <p className="text-[0.9375rem] font-medium text-fg-3">
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Desktop 3D Perspective 3-Card Deck */}
        <div
          onKeyDown={handleDeckKeyDown}
          className="hidden lg:grid lg:grid-cols-3 gap-6 items-stretch"
        >
          {visibleSlots.map(({ item, index, position }) => (
            <WinCard3D
              key={item.number}
              item={item}
              index={index}
              position={position}
              reduced={prefersReducedMotion}
              onSelectCenter={setSelectedWin}
              onPromoteSide={setActiveIndex}
            />
          ))}
        </div>

        {/* Mobile Swipeable Scroll-Snap Row */}
        <div className="flex lg:hidden overflow-x-auto snap-x snap-mandatory gap-4 pb-4">
          {WINS.map((item, idx) => {
            const isCenter = idx === activeIndex;
            return (
              <article
                key={item.number}
                className={`snap-center shrink-0 w-[86vw] sm:w-[70vw] flex flex-col justify-between rounded-xl border p-6 min-h-[340px] transition-colors duration-150 ${
                  isCenter ? 'bg-sand text-ink border-sand' : 'bg-raised text-fg border-line'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div>
                      <p className={`text-[0.9375rem] font-medium ${isCenter ? 'text-ink' : 'text-fg-2'}`}>
                        {item.number} · {item.issuer}
                      </p>
                      <p className={`text-[0.9375rem] ${isCenter ? 'text-ink' : 'text-fg-3'}`}>
                        {item.context}
                      </p>
                    </div>
                    <WinIcon type={item.iconType} active={isCenter} reduced={prefersReducedMotion} />
                  </div>

                  <p className={`text-3xl font-bold leading-none mb-2 ${isCenter ? 'text-ink' : 'text-sand-fg'}`}>
                    {item.result}
                  </p>
                  <h3 className={`text-xl font-semibold leading-snug mb-3 ${isCenter ? 'text-ink' : 'text-fg'}`}>
                    {item.event}
                  </h3>
                  {isCenter && item.number === '01' ? (
                    <Dots806Canvas reduced={prefersReducedMotion} />
                  ) : (
                    <p className={`text-[1.0625rem] leading-[1.6] ${isCenter ? 'text-ink' : 'text-fg-2'}`}>
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="pt-5 flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-md border px-2.5 py-1 text-[0.875rem] ${
                          isCenter ? 'border-ink/30 text-ink' : 'border-line text-fg-2'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div>
                    {isCenter ? (
                      <button
                        type="button"
                        onClick={() => setSelectedWin(item)}
                        className="btn bg-ink text-sand hover:bg-raised hover:text-fg text-[0.9375rem] cursor-pointer"
                      >
                        View details
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className="btn btn-line text-[0.9375rem] cursor-pointer"
                      >
                        Show
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Desktop Carousel Controls with Animated Active Indicator */}
        <div className="mt-8 hidden lg:flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous win"
            onClick={() => setActiveIndex(prevIndex)}
            className="min-h-[44px] min-w-[44px] rounded-md border border-edge bg-raised hover:border-fg text-fg flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Wins slides">
            {WINS.map((win, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={win.number}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show ${win.event}`}
                  onClick={() => setActiveIndex(idx)}
                  className="relative min-h-[44px] min-w-[32px] flex items-center justify-center cursor-pointer"
                >
                  {active ? (
                    <motion.span
                      layoutId="wins-active-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="block h-2 w-8 rounded-full bg-vermilion"
                    />
                  ) : (
                    <span className="block h-2 w-3 rounded-full bg-edge hover:bg-fg-2 transition-colors" />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Next win"
            onClick={() => setActiveIndex(nextIndex)}
            className="min-h-[44px] min-w-[44px] rounded-md border border-edge bg-raised hover:border-fg text-fg flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Win Details Dialog */}
      <AnimatePresence>
        {selectedWin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-night/85 p-4 sm:p-6"
            onClick={() => setSelectedWin(null)}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="win-dialog-title"
              tabIndex={-1}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative w-full max-w-xl rounded-xl border border-line bg-raised p-6 sm:p-8 text-fg"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedWin(null)}
                aria-label="Close win details"
                className="absolute right-5 top-5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-edge text-fg hover:border-fg hover:bg-surface transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-[0.9375rem] font-medium text-sand-fg mb-1 pr-12">
                {selectedWin.number} · {selectedWin.result}
              </p>

              <h3 id="win-dialog-title" className="text-2xl sm:text-3xl font-bold text-fg leading-tight mb-2 pr-12">
                {selectedWin.event}
              </h3>

              <p className="text-[0.9375rem] text-fg-3 mb-5">
                {selectedWin.issuer} · {selectedWin.context}
              </p>

              <p className="text-[1.0625rem] text-fg-2 leading-[1.6] max-w-[65ch] mb-6">
                {selectedWin.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedWin.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex justify-end">
                <a
                  href="/Tulsi_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-main text-[0.9375rem]"
                >
                  Verify on resume PDF
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
