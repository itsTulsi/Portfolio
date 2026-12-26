import React from 'react';
import {
  ShieldCheck,
  Code2,
  Cpu,
  Terminal,
  Database,
  Container,
  Globe,
  Sparkles,
  Users,
  Award,
  Layers,
  GitBranch,
} from 'lucide-react';
import { FadeIn } from './FadeIn';
import { SectionBackdrop } from './SectionBackdrop';

interface MarqueeBadge {
  label: string;
  sub: string;
  icon:
    | 'award'
    | 'globe'
    | 'terminal'
    | 'shield'
    | 'users'
    | 'layers'
    | 'code'
    | 'cpu'
    | 'sparkles'
    | 'database'
    | 'container'
    | 'git';
}

const LEFT_PARTNERS: MarqueeBadge[] = [
  { label: 'SRMIST', sub: 'Chennai', icon: 'award' },
  { label: 'SRM Insider', sub: 'Web Team', icon: 'globe' },
  { label: 'dBug Labs', sub: 'Engineering', icon: 'terminal' },
  { label: 'NitroStack', sub: '1st of 806', icon: 'shield' },
  { label: 'Aaruush', sub: 'Committee', icon: 'users' },
  { label: "Placfv's", sub: 'Placement', icon: 'layers' },
];

const RIGHT_STACK: MarqueeBadge[] = [
  { label: 'TypeScript', sub: 'Language', icon: 'code' },
  { label: 'React', sub: 'UI System', icon: 'cpu' },
  { label: 'Agentic AI', sub: 'Workflows', icon: 'sparkles' },
  { label: 'PostgreSQL', sub: 'pgvector', icon: 'database' },
  { label: 'Docker', sub: 'Containers', icon: 'container' },
  { label: 'GitHub', sub: 'CI/CD', icon: 'git' },
];

const BadgeGlyph: React.FC<{ kind: MarqueeBadge['icon'] }> = ({ kind }) => {
  const cls = 'h-5 w-5 sm:h-6 sm:w-6 shrink-0 text-fg';
  switch (kind) {
    case 'award':
      return <Award className={cls} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'container':
      return <Container className={cls} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={cls} aria-hidden="true" />;
  }
};

const BadgeItem: React.FC<{ item: MarqueeBadge }> = ({ item }) => (
  <div className="shrink-0 w-[160px] sm:w-[200px] h-[88px] sm:h-[100px] flex items-center justify-center px-3">
    <div className="flex items-center gap-2.5 sm:gap-3 text-fg">
      <BadgeGlyph kind={item.icon} />
      <div className="flex flex-col leading-tight">
        <span className="text-[1rem] sm:text-[1.125rem] font-bold tracking-[-0.01em] text-fg whitespace-nowrap">
          {item.label}
        </span>
        <span className="text-[0.75rem] font-medium text-fg-3 whitespace-nowrap">
          {item.sub}
        </span>
      </div>
    </div>
  </div>
);

export const FocusTracksSection: React.FC = () => {
  return (
    <section
      id="focus"
      aria-labelledby="focus-heading"
      className="relative bg-night border-t border-b border-line py-[clamp(72px,9vw,120px)] overflow-hidden"
    >
      <SectionBackdrop variant="focus" />
      {/* Centered Header matching Vesyl Partners & Integrations layout */}
      <div className="relative z-10 max-w-page mx-auto px-[clamp(20px,5vw,64px)] text-center mb-14 sm:mb-20">
        <FadeIn delay={0} y={12}>
          <h2
            id="focus-heading"
            className="text-[1.375rem] sm:text-[1.625rem] font-bold tracking-[-0.01em] text-fg mb-5 sm:mb-6"
          >
            Teams &amp; Ecosystem
          </h2>
          <p className="text-[1.0625rem] sm:text-[1.1875rem] leading-[1.6] text-fg-2 max-w-[64ch] mx-auto">
            From university engineering teams and buildathons to full-stack web, database, and AI agent tools — everything converges into real software built to ship and scale.
          </p>
        </FadeIn>
      </div>

      {/* Dual Converging Continuous Marquee with Center Anchor Mark */}
      <div
        className="relative z-10 w-full flex items-center justify-between min-h-[132px] sm:min-h-[150px]"
        aria-label="Teams and technology ecosystem marquee"
      >
        {/* Left Track: Continuously glides RIGHTWARD into the center mark, fading out along its inner right edge */}
        <div
          className="flex-1 min-w-0 overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to left, transparent 0%, black 44%)',
            WebkitMaskImage: 'linear-gradient(to left, transparent 0%, black 44%)',
          }}
        >
          <div className="converge-track-left">
            {[...LEFT_PARTNERS, ...LEFT_PARTNERS].map((item, idx) => (
              <BadgeItem key={`left-${item.label}-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* Center Geometric Emblem + Wordmark */}
        <div className="shrink-0 mx-3 sm:mx-8 lg:mx-12 flex flex-col items-center justify-center gap-2 select-none">
          <svg
            viewBox="0 0 88 64"
            className="w-[62px] h-[45px] sm:w-[86px] sm:h-[62px]"
            aria-hidden="true"
          >
            {/* Geometric steel emblem matching Vesyl vertical mark silhouette */}
            <polygon points="34,6 6,32 34,58 42,58 22,32 42,6" className="fill-steel" />
            <polygon points="48,6 80,32 48,58" className="fill-steel" />
          </svg>
          <span className="text-[1.125rem] sm:text-[1.5rem] font-extrabold tracking-[0.14em] text-fg leading-none">
            TULSI
          </span>
        </div>

        {/* Right Track: Continuously glides LEFTWARD into the center mark, fading out along its inner left edge */}
        <div
          className="flex-1 min-w-0 overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, black 44%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 44%)',
          }}
        >
          <div className="converge-track-right">
            {[...RIGHT_STACK, ...RIGHT_STACK].map((item, idx) => (
              <BadgeItem key={`right-${item.label}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
