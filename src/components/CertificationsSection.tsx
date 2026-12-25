import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Trophy,
  Award,
  Sparkles,
  Code2,
  X,
} from 'lucide-react';
import { FadeIn } from './FadeIn';
import { useDialogA11y } from '../lib/useDialogA11y';

interface CertificationItem {
  number: string;
  issuer: string;
  context: string;
  highlightBadge?: string;
  title: string;
  description: string;
  tags: string[];
  featuredTag?: string;
  iconType: 'trophy' | 'award' | 'code' | 'sparkles';
}

const CERTIFICATIONS: CertificationItem[] = [
  {
    number: '01',
    issuer: 'NitroStack × MCP Buildathon',
    context: 'Selected from 806 Participants',
    highlightBadge: '1st Place',
    title: 'NitroStack × MCP To The Moon Buildathon',
    description:
      'Selected 1st place out of 806 participants by engineering Aegis — a TypeScript capability-graph MCP security service that maps agent tools and traces attack paths.',
    tags: ['Agentic AI', 'MCP', 'Hackathon'],
    featuredTag: 'Winner',
    iconType: 'trophy',
  },
  {
    number: '02',
    issuer: 'SRMIST · Agentic AI',
    context: 'Campus Agentic AI Hackathon',
    highlightBadge: '3rd Place',
    title: 'The Last Commit — Agentic AI Hackathon',
    description:
      'Earned 3rd place at The Last Commit Agentic AI Hackathon at SRMIST, building and presenting a working intelligent agent workflow under hackathon time constraints.',
    tags: ['Agentic AI', 'SRMIST', 'Hackathon'],
    featuredTag: 'Podium',
    iconType: 'award',
  },
  {
    number: '03',
    issuer: 'GDG SRM · DevFest On Campus',
    context: '500+ Participants',
    highlightBadge: 'Top 12 Teams',
    title: 'Kernel Panic — DevFest On Campus',
    description:
      'Placed among the Top 12 teams out of 500+ participants at GDG SRM Kernel Panic, shipping a collaborative full-stack build during DevFest On Campus.',
    tags: ['DevFest', 'GDG SRM', '500+ Devs'],
    featuredTag: 'Finalist',
    iconType: 'sparkles',
  },
  {
    number: '04',
    issuer: 'SRMIST',
    context: 'Certificate of Merit',
    highlightBadge: '1st Place',
    title: 'Techknow — Certificate of Merit',
    description:
      'Awarded 1st Place and the Certificate of Merit at Techknow, SRMIST for technical presentation, engineering execution, and problem solving.',
    tags: ['Techknow', 'SRMIST', 'Merit'],
    featuredTag: '1st Place',
    iconType: 'award',
  },
  {
    number: '05',
    issuer: 'IIT Hyderabad Collaboration',
    context: 'Software & Leadership Training',
    highlightBadge: 'Completed',
    title: 'ENDURO Software Training & Personality Workshop',
    description:
      'Completed the ENDURO Software Training & Inner Personality Development Workshop organized in collaboration with IIT Hyderabad.',
    tags: ['Software Training', 'IIT Hyderabad', 'Workshop'],
    featuredTag: 'Certified',
    iconType: 'code',
  },
];

const CardIcon: React.FC<{ type: CertificationItem['iconType']; active: boolean }> = ({
  type,
  active,
}) => {
  const stroke = active ? 'text-[#C084FC]' : 'text-[#A78BFA]/70';
  const ring = active ? 'border-[#A855F7]/40 bg-[#A855F7]/15' : 'border-white/10 bg-white/[0.03]';

  return (
    <div
      className={`h-11 w-11 rounded-2xl border flex items-center justify-center shrink-0 transition-colors duration-300 ${ring}`}
    >
      {type === 'trophy' && <Trophy className={`h-5 w-5 ${stroke}`} />}
      {type === 'award' && <Award className={`h-5 w-5 ${stroke}`} />}
      {type === 'sparkles' && <Sparkles className={`h-5 w-5 ${stroke}`} />}
      {type === 'code' && <Code2 className={`h-5 w-5 ${stroke}`} />}
    </div>
  );
};

export const CertificationsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  useDialogA11y(Boolean(selectedCert), () => setSelectedCert(null), dialogRef);
  const prefersReducedMotion = useReducedMotion();

  const total = CERTIFICATIONS.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const visibleSlots = [
    { item: CERTIFICATIONS[prevIndex], index: prevIndex, position: 'left' as const },
    { item: CERTIFICATIONS[activeIndex], index: activeIndex, position: 'center' as const },
    { item: CERTIFICATIONS[nextIndex], index: nextIndex, position: 'right' as const },
  ];

  const handleCardClick = (item: CertificationItem, index: number, position: 'left' | 'center' | 'right') => {
    if (position === 'center') {
      setSelectedCert(item);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section
      id="certifications"
      className="relative bg-[#0C0C0C] z-10 px-5 sm:px-8 md:px-10 pt-14 sm:pt-20 pb-20 sm:pb-28 overflow-hidden"
    >
      {/* Subtle purple ambient glow matching template */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[560px] h-[420px] rounded-full blur-[130px] opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(168, 85, 247, 0.36) 0%, rgba(118, 33, 176, 0.14) 55%, rgba(12, 12, 12, 0) 78%)',
        }}
      />

      {/* Massive Section Title written in the exact same style as Projects */}
      <div className="relative pt-2 pb-6">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-6"
            style={{ fontSize: 'clamp(2.4rem, 10.5vw, 140px)' }}
          >
            Certifications
          </h2>
        </FadeIn>

        <FadeIn delay={0.1} y={20}>
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-b border-white/[0.08] py-4 mb-12 sm:mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C084FC] font-medium">
              Achievements &amp; Recognitions
            </span>
            <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/65 max-w-md sm:text-right">
              Hackathon wins, merit awards, and workshops from my academic and builder journey.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* 3-Card Fanned Interactive Deck */}
      <div className="relative max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-5 items-center">
          {visibleSlots.map(({ item, index, position }) => {
            const isCenter = position === 'center';
            const tiltClass =
              position === 'left'
                ? 'hidden lg:flex lg:-rotate-2 lg:scale-[0.93] lg:opacity-80 hover:lg:opacity-100'
                : position === 'right'
                  ? 'hidden lg:flex lg:rotate-2 lg:scale-[0.93] lg:opacity-80 hover:lg:opacity-100'
                  : 'flex z-20 lg:scale-[1.03]';

            return (
              <motion.article
                key={`${item.number}-${position}`}
                layout={!prefersReducedMotion}
                onClick={() => handleCardClick(item, index, position)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(item, index, position);
                  }
                }}
                className={`relative flex-col justify-between cursor-pointer pt-5 ${tiltClass} transition-all duration-300`}
              >
                {/* Folder Tab Number Pill */}
                <div
                  className={`inline-flex items-center justify-center self-start ml-5 px-4 py-1 rounded-t-xl text-xs font-bold tracking-widest transition-colors duration-300 ${
                    isCenter
                      ? 'bg-[#A855F7] text-[#0C0C0C] shadow-[0_0_24px_rgba(168,85,247,0.45)]'
                      : 'bg-[#C4B5FD]/80 text-[#0C0C0C]'
                  }`}
                >
                  {item.number}
                </div>

                {/* Card Surface */}
                <div
                  className={`relative flex-1 rounded-2xl rounded-tl-none border p-6 sm:p-7 flex flex-col justify-between gap-5 min-h-[370px] transition-all duration-300 ${
                    isCenter
                      ? 'border-[#A855F7]/75 bg-gradient-to-b from-[#2A1846]/85 via-[#130E1F] to-[#0C0C0E] shadow-[0_20px_60px_rgba(168,85,247,0.18)]'
                      : 'border-white/15 bg-[#101014]/95 hover:border-[#A855F7]/45'
                  }`}
                >
                  <div>
                    {/* Card Header: Issuer + Emblem Icon */}
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div>
                        <p className="text-xs font-medium tracking-wide text-[#D7E2EA]/80">
                          {item.issuer}
                        </p>
                        <p className="text-[11px] font-light text-[#D7E2EA]/45 mt-0.5">
                          {item.context}
                        </p>
                      </div>
                      <CardIcon type={item.iconType} active={isCenter} />
                    </div>

                    {/* Title with Highlight Placement Badge */}
                    <h3 className="text-xl sm:text-2xl font-bold leading-snug tracking-tight text-white mb-4">
                      {item.highlightBadge && (
                        <span
                          className={`inline-block rounded-md px-2 py-0.5 mr-2 text-base sm:text-lg font-extrabold align-baseline ${
                            isCenter
                              ? 'bg-[#A855F7] text-[#0C0C0C]'
                              : 'bg-[#A855F7]/25 text-[#D8B4FE]'
                          }`}
                        >
                          {item.highlightBadge}
                        </span>
                      )}
                      <span>— {item.title}</span>
                    </h3>

                    {/* Summary */}
                    <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Tags & CTA */}
                  <div className="pt-2 flex flex-col gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-[11px] text-[#D7E2EA]/80"
                        >
                          {tag}
                        </span>
                      ))}
                      {item.featuredTag && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold ${
                            isCenter
                              ? 'bg-[#A855F7] text-[#0C0C0C]'
                              : 'border border-[#A855F7]/40 text-[#C084FC]'
                          }`}
                        >
                          {item.featuredTag} ✦
                        </span>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center justify-between w-full sm:w-auto self-start gap-3 rounded-xl px-4 py-2.5 text-xs font-medium tracking-wide transition-colors duration-200 ${
                        isCenter
                          ? 'bg-[#A855F7] text-[#0C0C0C] hover:bg-[#C084FC]'
                          : 'border border-white/15 text-[#D7E2EA]/80 hover:border-[#A855F7]/60'
                      }`}
                    >
                      <span>{isCenter ? 'View Recognition' : 'Bring to Focus'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Deck Controls & Progress Indicator */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous certification"
            onClick={() => setActiveIndex(prevIndex)}
            className="h-9 w-9 rounded-full border border-white/15 bg-[#121216] hover:border-[#A855F7]/60 text-[#D7E2EA] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Certification slides">
            {CERTIFICATIONS.map((cert, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={cert.number}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Select ${cert.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    active ? 'w-8 bg-[#A855F7]' : 'w-4 bg-white/20 hover:bg-white/40'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Next certification"
            onClick={() => setActiveIndex(nextIndex)}
            className="h-9 w-9 rounded-full border border-white/15 bg-[#121216] hover:border-[#A855F7]/60 text-[#D7E2EA] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Recognition Detail Lightbox */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-dialog-title"
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              className="relative w-full max-w-xl rounded-[28px] border border-[#A855F7]/40 bg-[#0D0C12] p-6 sm:p-8 text-[#D7E2EA]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certification details"
                className="absolute right-6 top-6 rounded-full border border-white/20 p-2 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded-md bg-[#A855F7] text-[#0C0C0C] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider mb-3">
                {selectedCert.number} · {selectedCert.highlightBadge ?? 'Recognition'}
              </span>

              <h3 id="cert-dialog-title" className="text-2xl sm:text-3xl font-bold text-white leading-tight mb-2">
                {selectedCert.title}
              </h3>

              <p className="text-xs uppercase tracking-[0.14em] text-[#C084FC] mb-5">
                {selectedCert.issuer} · {selectedCert.context}
              </p>

              <p className="text-sm sm:text-base font-light text-[#D7E2EA]/80 leading-relaxed mb-6">
                {selectedCert.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedCert.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-[#D7E2EA]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <a
                  href="/Tulsi_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#A855F7] text-[#0C0C0C] hover:bg-[#C084FC] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Verify on Resume PDF
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
