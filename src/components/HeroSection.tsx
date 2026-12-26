import React, { useEffect, useState } from 'react';
import { Search, Sun, Moon } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { mountLivingPortrait } from '../lib/livingPortrait';
import { ThemeMode } from './CommandPalette';
import { SectionBackdrop } from './SectionBackdrop';

interface HeroSectionProps {
  onContactClick: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
}

type NavId = 'about' | 'projects' | 'services' | 'experience';

const NAV_LINKS: { id: NavId; label: string; href: string }[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'services', label: 'Skills', href: '#services' },
  { id: 'experience', label: 'Experience', href: '#experience' },
];

type HintStage = 'nose' | 'hair' | 'pull' | 'done';

const HINT_COPY: Record<HintStage, string> = {
  nose: 'Go on, tap my nose.',
  hair: 'Now try the hair.',
  pull: 'You can pull it too.',
  done: '',
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onContactClick,
  theme,
  onToggleTheme,
  onOpenCommandPalette,
}) => {
  const [activeNav, setActiveNav] = useState<NavId | null>(null);
  const [hintStage, setHintStage] = useState<HintStage>('nose');

  useEffect(() => {
    const unmountPortrait = mountLivingPortrait();

    const onPortraitInteract = (e: Event) => {
      const detail = (e as CustomEvent<{ type?: string; zone?: string }>).detail;
      if (!detail) return;
      setHintStage((prev) => {
        if (prev === 'done') return 'done';
        if (detail.type === 'pull') return 'done';
        if (detail.type === 'tap' && detail.zone === 'nose' && prev === 'nose') return 'hair';
        if (detail.type === 'tap' && detail.zone === 'hair' && (prev === 'nose' || prev === 'hair')) {
          return 'pull';
        }
        return prev;
      });
    };
    window.addEventListener('portrait-interact', onPortraitInteract);

    const sections = NAV_LINKS.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (sections.length === 0) return unmountPortrait;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveNav(visible[0].target.id as NavId);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.1, 0.25] }
    );

    sections.forEach((sec) => io.observe(sec));

    const handleScroll = () => {
      if (window.scrollY < 160) setActiveNav(null);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      unmountPortrait();
      window.removeEventListener('portrait-interact', onPortraitInteract);
      io.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      className="bg-night border-b border-line min-h-[100svh] flex flex-col justify-between relative overflow-hidden"
    >
      <SectionBackdrop variant="hero" />
      {/* Top Navbar */}
      <FadeIn
        delay={0}
        y={-12}
        className="relative z-20 w-full px-[clamp(20px,5vw,64px)] pt-3 sm:pt-5 md:pt-7"
      >
        <nav aria-label="Primary navigation" className="max-w-page mx-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <a
            href="#"
            className="text-[1.0625rem] font-semibold text-fg inline-flex items-center min-h-[44px]"
          >
            Tulsi
          </a>

          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 sm:gap-5">
            {NAV_LINKS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`text-[1rem] sm:text-[1.0625rem] font-medium inline-flex items-center min-h-[44px] transition-colors duration-150 ${
                    isActive ? 'text-vermilion' : 'text-fg-2 hover:text-fg'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={onContactClick}
              className="text-[1rem] sm:text-[1.0625rem] font-medium text-fg-2 hover:text-fg inline-flex items-center min-h-[44px] transition-colors duration-150 cursor-pointer bg-transparent border-0"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette (Ctrl+K)"
              className="inline-flex items-center gap-1.5 min-h-[40px] rounded-md border border-line bg-surface px-2.5 text-[0.875rem] font-medium text-fg-2 hover:text-fg hover:border-edge transition-colors cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ctrl K</span>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={theme === 'light'}
              className="inline-flex items-center gap-1.5 min-h-[40px] rounded-md border border-line bg-surface px-2.5 text-[0.875rem] font-medium text-fg-2 hover:text-fg hover:border-edge transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </nav>
      </FadeIn>

      {/* Massive Hero Heading */}
      <div className="w-full px-[clamp(20px,5vw,64px)] pt-2 sm:pt-6 md:pt-2 overflow-hidden">
        <div className="max-w-page mx-auto">
          <FadeIn delay={0.1} y={12}>
            <h1 className="text-fg text-center select-none md:whitespace-nowrap">
              Hi, I&apos;m Tulsi
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Centered Living Portrait */}
      <div className="hero-portrait-wrap my-2 md:my-0" id="magnetWrap">
        <FadeIn delay={0.2} y={12}>
          <div className="hero-portrait-inner" id="magnetInner">
            <img
              id="faceFallback"
              src="/portrait/rest.webp"
              width={700}
              height={700}
              alt="Interactive 3D portrait of Tulsi"
            />
            <canvas id="faceGl" aria-hidden="true" />
            <div id="faceProps" aria-hidden="true">
              <svg id="faceFly" viewBox="0 0 32 32">
                <path
                  className="wing"
                  d="M15 15C12 9.500 4.500 8.500 2 13c2.500 4.500 10 4.500 13 2z"
                />
                <path
                  className="wing r"
                  d="M17 15c3-5.500 10.500-6.500 13-2-2.500 4.500-10 4.500-13 2z"
                />
                <ellipse cx="16" cy="19.500" rx="4" ry="6.500" />
                <circle cx="16" cy="11.500" r="3.300" />
              </svg>
              <svg id="faceHand" viewBox="0 0 32 32">
                <path
                  className="open"
                  d="M10.500 16.500V8.200a1.800 1.800 0 0 1 3.600 0V14v-8a1.800 1.800 0 0 1 3.600 0V14 7a1.800 1.800 0 0 1 3.600 0v8-5a1.800 1.800 0 0 1 3.600 0v10.500c0 5-3.400 8.500-8.400 8.500-3.600 0-5.700-1.600-7.600-4.600l-3.500-5.600c-.6-1 .1-2.200 1.200-2.400 1-.2 1.900.2 2.600 1z"
                />
                <path
                  className="grab"
                  d="M10.500 17v-3.300a1.800 1.800 0 0 1 3.600 0V14v-1.800a1.800 1.800 0 0 1 3.600 0V14v-1.300a1.800 1.800 0 0 1 3.600 0V14v-.3a1.800 1.800 0 0 1 3.600 0v6.800c0 5-3.400 8.500-8.400 8.500-3.600 0-5.700-1.600-7.600-4.600l-2.300-3.700c-.6-1 .1-2.200 1.200-2.400 1-.2 1.900.2 2.700 1z"
                />
              </svg>
            </div>
          </div>
        </FadeIn>

        <p
          aria-live="polite"
          className={`text-center text-[0.9375rem] text-fg-2 mt-2 transition-opacity duration-300 ${
            hintStage === 'done' ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          {HINT_COPY[hintStage]}
        </p>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('portrait-react'))}
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:inline-flex focus:items-center focus:min-h-[44px] focus:rounded-md focus:border focus:border-edge focus:bg-night focus:px-4 focus:text-sm focus:font-semibold focus:text-fg"
        >
          Make the portrait react
        </button>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 w-full px-[clamp(20px,5vw,64px)] pb-20 mt-auto">
        <div className="max-w-page mx-auto flex flex-col md:flex-row md:justify-between md:items-end gap-4 md:gap-6">
          <FadeIn delay={0.18} y={12} className="max-w-[340px] lg:max-w-[240px]">
            <p className="text-sand-fg text-[0.9375rem] font-medium mb-2">
              1st of 806 at the NitroStack × MCP Buildathon, with my team
            </p>
            <p className="text-fg text-[1.25rem] leading-[1.45]">
              I build AI agents and the tools that keep them safe. Second-year CSE (Cloud) at SRMIST, Chennai.
            </p>
          </FadeIn>

          <FadeIn delay={0.24} y={12} className="flex flex-wrap items-center gap-3">
            <a href="#projects" className="see-projects-btn btn btn-main text-base">
              See projects
            </a>
            <Magnet padding={48} magnetStrength={6} maxMove={6}>
              <button
                type="button"
                onClick={onContactClick}
                className="contact-btn btn btn-line text-base cursor-pointer"
              >
                Contact me
              </button>
            </Magnet>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
