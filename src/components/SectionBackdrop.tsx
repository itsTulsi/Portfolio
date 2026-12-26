import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export type SectionBackdropVariant =
  | 'hero'
  | 'marquee'
  | 'focus'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'wins'
  | 'process'
  | 'contact';

interface SectionBackdropProps {
  variant: SectionBackdropVariant;
  /** Used on adaptive light-surface slides in Projects (bg-sand / bg-steel-card). */
  lightSurface?: boolean;
}

const WIN_SPARKLES = [
  { x: '7%', y: '74%', size: 8, delay: '0s', dur: '6.4s', tone: 'sand' },
  { x: '14%', y: '34%', size: 6, delay: '1.1s', dur: '5.5s', tone: 'vermilion' },
  { x: '23%', y: '84%', size: 7, delay: '2.2s', dur: '7.0s', tone: 'steel' },
  { x: '32%', y: '22%', size: 9, delay: '0.5s', dur: '6.1s', tone: 'sand' },
  { x: '43%', y: '80%', size: 6, delay: '1.7s', dur: '6.8s', tone: 'vermilion' },
  { x: '54%', y: '26%', size: 7, delay: '0.9s', dur: '5.9s', tone: 'steel' },
  { x: '66%', y: '79%', size: 9, delay: '2.0s', dur: '6.6s', tone: 'sand' },
  { x: '74%', y: '20%', size: 6, delay: '0.3s', dur: '6.2s', tone: 'steel' },
  { x: '84%', y: '66%', size: 8, delay: '2.7s', dur: '7.1s', tone: 'sand' },
  { x: '91%', y: '32%', size: 7, delay: '1.4s', dur: '5.8s', tone: 'vermilion' },
  { x: '19%', y: '56%', size: 5, delay: '3.1s', dur: '6.4s', tone: 'sand' },
  { x: '79%', y: '52%', size: 5, delay: '2.1s', dur: '6.0s', tone: 'vermilion' },
] as const;

const CONTACT_SPARKS = [
  { x: '58%', y: '78%', size: 6, delay: '0s', dur: '6.2s', tone: 'sand' },
  { x: '68%', y: '28%', size: 5, delay: '1.3s', dur: '5.8s', tone: 'vermilion' },
  { x: '77%', y: '70%', size: 7, delay: '2.1s', dur: '6.9s', tone: 'steel' },
  { x: '86%', y: '36%', size: 5, delay: '0.7s', dur: '6.0s', tone: 'sand' },
  { x: '91%', y: '62%', size: 6, delay: '2.8s', dur: '6.5s', tone: 'vermilion' },
  { x: '63%', y: '52%', size: 4, delay: '1.8s', dur: '5.4s', tone: 'steel' },
] as const;

const EXPERIENCE_LANES = [
  { left: '12%', delay: '0s', dur: '6.2s', tone: 'steel' },
  { left: '28%', delay: '2.1s', dur: '7.8s', tone: 'vermilion' },
  { left: '50%', delay: '0.9s', dur: '6.9s', tone: 'sand' },
  { left: '72%', delay: '3.0s', dur: '7.4s', tone: 'steel' },
  { left: '88%', delay: '1.5s', dur: '6.5s', tone: 'vermilion' },
] as const;

const SKILL_BEAM_NODES = [
  { cx: 140, cy: 130, r: 4.5, tone: 'steel', delay: '0s' },
  { cx: 340, cy: 250, r: 4, tone: 'vermilion', delay: '0.9s' },
  { cx: 560, cy: 110, r: 5, tone: 'sand', delay: '1.7s' },
  { cx: 790, cy: 290, r: 4, tone: 'steel', delay: '2.3s' },
  { cx: 1020, cy: 165, r: 5, tone: 'vermilion', delay: '0.4s' },
  { cx: 240, cy: 460, r: 4, tone: 'sand', delay: '1.3s' },
  { cx: 610, cy: 410, r: 4.5, tone: 'steel', delay: '2.1s' },
  { cx: 920, cy: 480, r: 4.5, tone: 'vermilion', delay: '1.0s' },
] as const;

/**
 * Ambient section-matched animated background layers.
 * Strictly pointer-events-none at z-0, CSS-token themed for Dark/Light parity,
 * and paused automatically while scrolled out of view or under reduced motion.
 */
export const SectionBackdrop: React.FC<SectionBackdropProps> = ({
  variant,
  lightSurface = false,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0, rootMargin: '120px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playState: React.CSSProperties['animationPlayState'] =
    !reduced && inView ? 'running' : 'paused';

  const animStyle = (extra?: React.CSSProperties): React.CSSProperties => ({
    animationPlayState: playState,
    ...extra,
  });

  const fgRgb = lightSurface ? 'var(--rgb-ink)' : 'var(--rgb-fg)';

  return (
    <div
      ref={rootRef}
      data-section-backdrop={variant}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
    >
      {variant === 'hero' && (
        <>
          {/* Central breathing studio aura behind Living Portrait */}
          <div
            className="bg-anim-breathe absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[min(96vw,840px)] aspect-square rounded-full"
            style={animStyle({
              background:
                'radial-gradient(circle, rgb(var(--rgb-steel) / 0.18) 0%, rgb(var(--rgb-plum) / 0.18) 38%, rgb(var(--rgb-vermilion) / 0.09) 60%, transparent 76%)',
            })}
          />
          {/* Flanking diagonal drifting glows */}
          <div
            className="bg-anim-drift-diag absolute left-[-10%] top-[24%] w-[460px] h-[360px] rounded-full"
            style={animStyle({
              background:
                'radial-gradient(circle, rgb(var(--rgb-steel) / 0.16) 0%, transparent 72%)',
            })}
          />
          <div
            className="bg-anim-drift-diag absolute right-[-10%] bottom-[16%] w-[480px] h-[380px] rounded-full"
            style={animStyle({
              animationDelay: '4.2s',
              background:
                'radial-gradient(circle, rgb(var(--rgb-vermilion) / 0.14) 0%, rgb(var(--rgb-plum) / 0.14) 46%, transparent 74%)',
            })}
          />

          {/* Slow panning dot matrix */}
          <div
            className="bg-anim-grid-pan absolute -inset-12 opacity-45"
            style={animStyle({
              animationDuration: '34s',
              backgroundImage:
                'radial-gradient(rgb(var(--rgb-fg) / 0.18) 1px, transparent 1px)',
              backgroundSize: '34px 34px',
              maskImage:
                'radial-gradient(ellipse 78% 68% at 50% 52%, black 22%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 78% 68% at 50% 52%, black 22%, transparent 100%)',
            })}
          />

          {/* Subtle sonar rings expanding outward behind portrait */}
          {[0, 2.7].map((delay, idx) => (
            <div
              key={idx}
              className="bg-anim-sonar absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[min(64vw,380px)] aspect-square rounded-full border"
              style={animStyle({
                animationDelay: `${delay}s`,
                animationDuration: '5.8s',
                borderColor:
                  idx === 0
                    ? 'rgb(var(--rgb-steel) / 0.28)'
                    : 'rgb(var(--rgb-vermilion) / 0.22)',
              })}
            />
          ))}

          {/* Horizontal scanner light beams near hero margins */}
          <div
            className="bg-anim-sweep absolute top-[21%] left-0 h-[1.5px] w-[38%]"
            style={animStyle({
              animationDuration: '10.5s',
              background:
                'linear-gradient(90deg, transparent, rgb(var(--rgb-steel) / 0.62), rgb(var(--rgb-sand) / 0.42), transparent)',
            })}
          />
          <div
            className="bg-anim-sweep absolute bottom-[22%] left-0 h-[1.5px] w-[42%]"
            style={animStyle({
              animationDelay: '4.5s',
              animationDuration: '12.5s',
              background:
                'linear-gradient(90deg, transparent, rgb(var(--rgb-vermilion) / 0.52), rgb(var(--rgb-steel) / 0.42), transparent)',
            })}
          />

          {/* Orbital telemetry rings & satellites framing the portrait */}
          <svg
            viewBox="0 0 800 800"
            className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[min(94vw,690px)] h-auto opacity-75"
            fill="none"
          >
            <g
              className="bg-anim-spin"
              style={{ ...animStyle({ animationDuration: '52s' }), transformOrigin: '400px 400px' }}
            >
              <circle
                cx="400"
                cy="400"
                r="328"
                stroke="rgb(var(--rgb-steel) / 0.28)"
                strokeWidth="1.1"
                strokeDasharray="8 12"
              />
              <circle cx="400" cy="72" r="4.5" fill="rgb(var(--rgb-vermilion) / 0.85)" />
              <circle cx="400" cy="728" r="4" fill="rgb(var(--rgb-steel) / 0.85)" />
              <circle cx="728" cy="400" r="3.5" fill="rgb(var(--rgb-sand) / 0.8)" />
            </g>
            <g
              className="bg-anim-spin-rev"
              style={{ ...animStyle({ animationDuration: '70s' }), transformOrigin: '400px 400px' }}
            >
              <circle
                cx="400"
                cy="400"
                r="256"
                stroke="rgb(var(--rgb-fg) / 0.16)"
                strokeWidth="1"
                strokeDasharray="3 14"
              />
              <path
                d="M144 400 H172 M628 400 H656 M400 144 V172 M400 628 V656"
                stroke="rgb(var(--rgb-sand) / 0.55)"
                strokeWidth="1.35"
              />
              <circle cx="144" cy="400" r="3.5" fill="rgb(var(--rgb-vermilion) / 0.72)" />
            </g>
          </svg>
        </>
      )}

      {variant === 'marquee' && (
        <>
          <div
            className="bg-anim-grid-pan absolute -inset-12 opacity-40"
            style={animStyle({
              backgroundImage:
                'radial-gradient(rgb(var(--rgb-fg) / 0.13) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              animationDuration: '30s',
            })}
          />
          <div
            className="bg-anim-sweep absolute top-[18%] left-0 h-[1px] w-[42%]"
            style={animStyle({
              background:
                'linear-gradient(90deg, transparent, rgb(var(--rgb-steel) / 0.55), rgb(var(--rgb-vermilion) / 0.45), transparent)',
            })}
          />
          <div
            className="bg-anim-sweep absolute bottom-[22%] left-0 h-[1px] w-[38%]"
            style={animStyle({
              animationDelay: '4.5s',
              animationDuration: '13s',
              background:
                'linear-gradient(90deg, transparent, rgb(var(--rgb-sand) / 0.5), rgb(var(--rgb-steel) / 0.45), transparent)',
            })}
          />
          <div
            className="bg-anim-breathe absolute right-[8%] top-1/2 -translate-y-1/2 w-[380px] h-[280px] rounded-full"
            style={animStyle({
              background:
                'radial-gradient(circle, rgb(var(--rgb-plum) / 0.18) 0%, transparent 70%)',
            })}
          />
        </>
      )}

      {variant === 'focus' && (
        <>
          <div
            className="bg-anim-breathe absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[260px] rounded-full"
            style={animStyle({
              background:
                'radial-gradient(circle, rgb(var(--rgb-steel) / 0.14) 0%, rgb(var(--rgb-vermilion) / 0.08) 45%, transparent 75%)',
            })}
          />
          {[0, 1.8, 3.6].map((delay, idx) => (
            <div
              key={idx}
              className="bg-anim-sonar absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] rounded-full border"
              style={animStyle({
                animationDelay: `${delay}s`,
                borderColor:
                  idx % 2 === 0
                    ? 'rgb(var(--rgb-steel) / 0.34)'
                    : 'rgb(var(--rgb-vermilion) / 0.28)',
              })}
            />
          ))}
        </>
      )}

      {variant === 'projects' && (
        <>
          <div
            className="bg-anim-grid-pan absolute -inset-12 opacity-60"
            style={animStyle({
              backgroundImage: `linear-gradient(to right, rgb(${fgRgb} / 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgb(${fgRgb} / 0.055) 1px, transparent 1px)`,
              backgroundSize: '48px 48px',
              maskImage:
                'radial-gradient(ellipse 85% 80% at 58% 50%, black 35%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 85% 80% at 58% 50%, black 35%, transparent 100%)',
            })}
          />
          <div
            className="bg-anim-breathe absolute -right-24 top-[14%] w-[460px] h-[460px] rounded-full"
            style={animStyle({
              background: lightSurface
                ? `radial-gradient(circle, rgb(var(--rgb-vermilion) / 0.14) 0%, rgb(${fgRgb} / 0.06) 45%, transparent 72%)`
                : 'radial-gradient(circle, rgb(var(--rgb-steel) / 0.16) 0%, rgb(var(--rgb-vermilion) / 0.1) 45%, transparent 72%)',
            })}
          />
          <svg
            viewBox="0 0 360 360"
            className="bg-anim-spin absolute right-[4%] bottom-[6%] w-[260px] sm:w-[320px] h-auto opacity-50"
            style={animStyle({ animationDuration: '68s' })}
            fill="none"
          >
            <circle
              cx="180"
              cy="180"
              r="156"
              stroke={`rgb(${fgRgb} / 0.14)`}
              strokeWidth="1"
              strokeDasharray="4 12"
            />
            <circle
              cx="180"
              cy="180"
              r="112"
              stroke="rgb(var(--rgb-vermilion) / 0.25)"
              strokeWidth="1"
              strokeDasharray="2 10"
            />
          </svg>
        </>
      )}

      {variant === 'skills' && (
        <>
          <div
            className="bg-anim-breathe absolute right-[6%] top-[20%] w-[520px] h-[520px] rounded-full"
            style={animStyle({
              background:
                'radial-gradient(circle, rgb(var(--rgb-steel) / 0.13) 0%, rgb(var(--rgb-plum) / 0.12) 45%, transparent 72%)',
            })}
          />
          <div
            className="bg-anim-breathe absolute left-[-60px] bottom-[8%] w-[400px] h-[400px] rounded-full"
            style={animStyle({
              animationDelay: '3s',
              background:
                'radial-gradient(circle, rgb(var(--rgb-vermilion) / 0.09) 0%, transparent 70%)',
            })}
          />
          <svg
            viewBox="0 0 1200 620"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full opacity-75"
            fill="none"
          >
            <g className="bg-anim-dash" style={animStyle({ animationDuration: '4.6s' })}>
              <path
                d="M140 130 L340 250 L560 110 L790 290 L1020 165"
                stroke="rgb(var(--rgb-steel) / 0.17)"
                strokeWidth="1.2"
                strokeDasharray="6 10"
              />
              <path
                d="M240 460 L340 250 L610 410 L790 290 L920 480"
                stroke="rgb(var(--rgb-vermilion) / 0.14)"
                strokeWidth="1.1"
                strokeDasharray="5 11"
              />
              <path
                d="M560 110 L610 410 L240 460"
                stroke="rgb(var(--rgb-sand) / 0.13)"
                strokeWidth="1"
                strokeDasharray="4 12"
              />
            </g>
            {SKILL_BEAM_NODES.map((node, i) => (
              <circle
                key={i}
                cx={node.cx}
                cy={node.cy}
                r={node.r}
                className="bg-anim-breathe"
                style={animStyle({
                  animationDelay: node.delay,
                  animationDuration: '5.5s',
                  transformBox: 'fill-box',
                  transformOrigin: 'center',
                })}
                fill={`rgb(var(--rgb-${node.tone}) / 0.42)`}
              />
            ))}
          </svg>
        </>
      )}

      {variant === 'experience' && (
        <>
          {/* Shifting micro-grid + vertical ruler lanes */}
          <div
            className="bg-anim-grid-pan absolute -inset-12 opacity-60"
            style={animStyle({
              animationDuration: '32s',
              backgroundImage:
                'radial-gradient(rgb(var(--rgb-fg) / 0.16) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
              maskImage:
                'radial-gradient(ellipse 86% 78% at 50% 50%, black 35%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 86% 78% at 50% 50%, black 35%, transparent 100%)',
            })}
          />
          <div
            className="absolute inset-0 opacity-65"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgb(var(--rgb-fg) / 0.08) 1px, transparent 1px)',
              backgroundSize: '12.5% 100%',
              maskImage:
                'linear-gradient(180deg, transparent 0%, black 18%, black 82%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(180deg, transparent 0%, black 18%, black 82%, transparent 100%)',
            }}
          />

          {/* Vertical telemetry conduits with rising signal beams */}
          {EXPERIENCE_LANES.map((lane, idx) => (
            <div
              key={idx}
              className="absolute top-0 bottom-0 w-[1px] overflow-hidden"
              style={{ left: lane.left, backgroundColor: 'rgb(var(--rgb-fg) / 0.06)' }}
            >
              <div
                className="bg-anim-rise-beam w-full h-[140px]"
                style={animStyle({
                  animationDelay: lane.delay,
                  animationDuration: lane.dur,
                  background: `linear-gradient(180deg, transparent 0%, rgb(var(--rgb-${lane.tone}) / 0.85) 50%, transparent 100%)`,
                })}
              />
            </div>
          ))}

          {/* Diagonal ambient aurora ribbons behind stacked Vesyl bars */}
          <div
            className="bg-anim-drift-diag absolute left-[-8%] top-[14%] w-[520px] h-[340px] rounded-full"
            style={animStyle({
              background:
                'radial-gradient(circle, rgb(var(--rgb-steel) / 0.22) 0%, rgb(var(--rgb-plum) / 0.14) 48%, transparent 74%)',
            })}
          />
          <div
            className="bg-anim-drift-diag absolute right-[-6%] bottom-[8%] w-[540px] h-[360px] rounded-full"
            style={animStyle({
              animationDelay: '4s',
              background:
                'radial-gradient(circle, rgb(var(--rgb-vermilion) / 0.18) 0%, rgb(var(--rgb-plum) / 0.18) 46%, transparent 74%)',
            })}
          />

          {/* Glowing scanner sweep beams */}
          <div
            className="bg-anim-sweep absolute top-[28%] left-0 h-[2px] w-[48%]"
            style={animStyle({
              animationDuration: '8.5s',
              background:
                'linear-gradient(90deg, transparent, rgb(var(--rgb-steel) / 0.72), rgb(var(--rgb-sand) / 0.55), transparent)',
            })}
          />
          <div
            className="bg-anim-sweep absolute top-[55%] left-0 h-[2px] w-[44%]"
            style={animStyle({
              animationDelay: '2.6s',
              animationDuration: '10.5s',
              background:
                'linear-gradient(90deg, transparent, rgb(var(--rgb-vermilion) / 0.65), rgb(var(--rgb-steel) / 0.48), transparent)',
            })}
          />
          <div
            className="bg-anim-sweep absolute top-[78%] left-0 h-[1.5px] w-[38%]"
            style={animStyle({
              animationDelay: '5.1s',
              animationDuration: '12s',
              background:
                'linear-gradient(90deg, transparent, rgb(var(--rgb-sand) / 0.58), transparent)',
            })}
          />
        </>
      )}

      {variant === 'wins' && (
        <>
          {/* Breathing radial trophy glow behind center podium */}
          <div
            className="bg-anim-breathe absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[min(92vw,720px)] h-[460px] rounded-full"
            style={animStyle({
              animationDuration: '7.5s',
              background:
                'radial-gradient(circle, rgb(var(--rgb-sand) / 0.16) 0%, rgb(var(--rgb-vermilion) / 0.12) 42%, rgb(var(--rgb-plum) / 0.14) 64%, transparent 78%)',
            })}
          />

          {/* Celebratory rotating starburst conic rays */}
          <div
            className="bg-anim-spin absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 w-[min(115vw,940px)] aspect-square rounded-full opacity-90"
            style={animStyle({
              animationDuration: '64s',
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgb(var(--rgb-sand) / 0.16) 18deg, transparent 42deg, rgb(var(--rgb-vermilion) / 0.14) 78deg, transparent 114deg, rgb(var(--rgb-steel) / 0.15) 162deg, transparent 202deg, rgb(var(--rgb-sand) / 0.15) 248deg, transparent 288deg, rgb(var(--rgb-vermilion) / 0.12) 324deg, transparent 360deg)',
              maskImage: 'radial-gradient(circle, black 12%, transparent 70%)',
              WebkitMaskImage: 'radial-gradient(circle, black 12%, transparent 70%)',
            })}
          />

          {/* Tilted 3D CD/award orbital arena rings */}
          <svg
            viewBox="0 0 900 520"
            className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[min(98vw,960px)] h-auto opacity-80"
            fill="none"
          >
            <g
              className="bg-anim-spin"
              style={{ ...animStyle({ animationDuration: '48s' }), transformOrigin: '450px 260px' }}
            >
              <ellipse
                cx="450"
                cy="260"
                rx="380"
                ry="165"
                stroke="rgb(var(--rgb-sand) / 0.28)"
                strokeWidth="1.25"
                strokeDasharray="10 14"
              />
              <circle cx="830" cy="260" r="5" fill="rgb(var(--rgb-vermilion) / 0.85)" />
              <circle cx="70" cy="260" r="4.5" fill="rgb(var(--rgb-sand) / 0.85)" />
            </g>
            <g
              className="bg-anim-spin-rev"
              style={{ ...animStyle({ animationDuration: '62s' }), transformOrigin: '450px 260px' }}
            >
              <ellipse
                cx="450"
                cy="260"
                rx="290"
                ry="120"
                stroke="rgb(var(--rgb-steel) / 0.26)"
                strokeWidth="1.2"
                strokeDasharray="4 10"
              />
              <circle cx="450" cy="140" r="4" fill="rgb(var(--rgb-steel) / 0.85)" />
            </g>
          </svg>

          {/* Drifting ambient sparkle orbs & celebratory diamonds */}
          {WIN_SPARKLES.map((sp, i) => (
            <span
              key={i}
              className={`${i % 2 === 0 ? 'bg-anim-float-up rounded-full' : 'bg-anim-twinkle rotate-45 rounded-[2px]'} absolute`}
              style={animStyle({
                left: sp.x,
                top: sp.y,
                width: `${sp.size}px`,
                height: `${sp.size}px`,
                animationDelay: sp.delay,
                animationDuration: sp.dur,
                backgroundColor: `rgb(var(--rgb-${sp.tone}) / 0.72)`,
                boxShadow: `0 0 12px rgb(var(--rgb-${sp.tone}) / 0.45)`,
              })}
            />
          ))}
        </>
      )}

      {variant === 'process' && (
        <>
          <div
            className="bg-anim-breathe absolute left-[12%] top-[24%] w-[420px] h-[300px] rounded-full"
            style={animStyle({
              background:
                'radial-gradient(circle, rgb(var(--rgb-steel) / 0.1) 0%, transparent 70%)',
            })}
          />
          <svg
            viewBox="0 0 1200 420"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full opacity-65"
            fill="none"
          >
            <g className="bg-anim-dash" style={animStyle({ animationDuration: '3.6s' })}>
              <path
                d="M-40 165 Q 300 120 600 165 T 1240 165"
                stroke="rgb(var(--rgb-vermilion) / 0.22)"
                strokeWidth="1.2"
                strokeDasharray="10 14"
              />
              <path
                d="M-40 245 Q 300 290 600 245 T 1240 245"
                stroke="rgb(var(--rgb-steel) / 0.22)"
                strokeWidth="1.2"
                strokeDasharray="8 16"
              />
            </g>
          </svg>
        </>
      )}

      {variant === 'contact' && (
        <>
          {/* Panning dot matrix weighted softly toward the right signal arena */}
          <div
            className="bg-anim-grid-pan absolute -inset-12 opacity-45"
            style={animStyle({
              animationDuration: '30s',
              backgroundImage:
                'radial-gradient(rgb(var(--rgb-fg) / 0.18) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
              maskImage:
                'radial-gradient(ellipse 75% 80% at 78% 50%, black 25%, transparent 95%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 75% 80% at 78% 50%, black 25%, transparent 95%)',
            })}
          />

          {/* Warm aurora washes */}
          <div
            className="bg-anim-drift-diag absolute right-[-6%] top-[-12%] w-[580px] h-[520px] rounded-full"
            style={animStyle({
              background:
                'radial-gradient(circle, rgb(var(--rgb-vermilion) / 0.24) 0%, rgb(var(--rgb-sand) / 0.14) 44%, transparent 74%)',
            })}
          />
          <div
            className="bg-anim-drift-diag absolute left-[-10%] bottom-[-18%] w-[500px] h-[460px] rounded-full"
            style={animStyle({
              animationDelay: '3.6s',
              background:
                'radial-gradient(circle, rgb(var(--rgb-steel) / 0.22) 0%, transparent 72%)',
            })}
          />

          {/* Animated message-signal arcs flowing toward the right beacon */}
          <svg
            viewBox="0 0 1200 460"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full opacity-75"
            fill="none"
          >
            <g className="bg-anim-dash" style={animStyle({ animationDuration: '3.4s' })}>
              <path
                d="M-40 360 Q 420 290 760 220 T 1240 120"
                stroke="rgb(var(--rgb-sand) / 0.26)"
                strokeWidth="1.25"
                strokeDasharray="8 14"
              />
              <path
                d="M-40 410 Q 480 340 820 245 T 1240 170"
                stroke="rgb(var(--rgb-vermilion) / 0.24)"
                strokeWidth="1.2"
                strokeDasharray="6 12"
              />
            </g>
          </svg>

          {/* Expanding signal sonar rings + rotating dashed beacon orbit on the right */}
          {[0, 1.8, 3.6].map((delay, idx) => (
            <div
              key={idx}
              className="bg-anim-sonar hidden sm:block absolute right-[12%] top-[46%] -translate-y-1/2 w-[260px] h-[260px] rounded-full border"
              style={animStyle({
                animationDelay: `${delay}s`,
                animationDuration: '5.4s',
                borderColor:
                  idx % 2 === 0
                    ? 'rgb(var(--rgb-sand) / 0.34)'
                    : 'rgb(var(--rgb-vermilion) / 0.3)',
              })}
            />
          ))}

          <svg
            viewBox="0 0 340 340"
            className="hidden sm:block absolute right-[8%] top-[46%] -translate-y-1/2 w-[240px] md:w-[300px] h-auto opacity-80"
            fill="none"
          >
            <g
              className="bg-anim-spin"
              style={{ ...animStyle({ animationDuration: '42s' }), transformOrigin: '170px 170px' }}
            >
              <circle
                cx="170"
                cy="170"
                r="142"
                stroke="rgb(var(--rgb-sand) / 0.28)"
                strokeWidth="1.1"
                strokeDasharray="6 12"
              />
              <circle cx="170" cy="28" r="4.5" fill="rgb(var(--rgb-vermilion) / 0.9)" />
              <circle cx="312" cy="170" r="3.5" fill="rgb(var(--rgb-steel) / 0.85)" />
            </g>
            <g
              className="bg-anim-spin-rev"
              style={{ ...animStyle({ animationDuration: '58s' }), transformOrigin: '170px 170px' }}
            >
              <circle
                cx="170"
                cy="170"
                r="96"
                stroke="rgb(var(--rgb-steel) / 0.25)"
                strokeWidth="1"
                strokeDasharray="3 10"
              />
            </g>
            <circle cx="170" cy="170" r="6" fill="rgb(var(--rgb-vermilion) / 0.78)" />
            <circle
              cx="170"
              cy="170"
              r="14"
              stroke="rgb(var(--rgb-sand) / 0.5)"
              strokeWidth="1"
            />
          </svg>

          {/* Drifting floating message sparks */}
          {CONTACT_SPARKS.map((sp, i) => (
            <span
              key={i}
              className={`${i % 2 === 0 ? 'bg-anim-float-up rounded-full' : 'bg-anim-twinkle rotate-45 rounded-[2px]'} hidden sm:block absolute`}
              style={animStyle({
                left: sp.x,
                top: sp.y,
                width: `${sp.size}px`,
                height: `${sp.size}px`,
                animationDelay: sp.delay,
                animationDuration: sp.dur,
                backgroundColor: `rgb(var(--rgb-${sp.tone}) / 0.75)`,
                boxShadow: `0 0 12px rgb(var(--rgb-${sp.tone}) / 0.45)`,
              })}
            />
          ))}
        </>
      )}
    </div>
  );
};
