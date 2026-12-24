import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { FadeIn } from './FadeIn';

interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  subtitle: string;
  period: string;
  duration: string;
  summary: string;
  skills: string[];
  icon: React.ReactNode;
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'placfv',
    role: 'Corporate Member',
    organization: "Placfv's (SRM Placement Student Team)",
    subtitle: "Placfv's · SRM Placement Team",
    period: 'Nov 2026 - Present',
    duration: '2 mos',
    summary:
      "Supporting corporate outreach, placement drive coordination, and recruiter relations with SRMIST's student placement team.",
    skills: ['Corporate Relations', 'Placement Operations', 'Communication'],
    icon: (
      <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-[#EFECE6] flex items-center justify-center shrink-0 shadow-[inset_0_1px_2px_rgba(255,255,255,0.8)]">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <path
            d="M6 12.5c5.5-2.6 14.5-2.6 20 0-3.2 1.8-6.4 2.4-10 2.4s-6.8-.6-10-2.4Z"
            fill="#E07A2F"
          />
          <path
            d="M8.5 16.5c4.5 1.8 10.5 1.8 15 0-2.5 2.5-5 3.6-7.5 3.6s-5-1.1-7.5-3.6Z"
            fill="#B85314"
          />
        </svg>
      </div>
    ),
  },
  {
    id: 'srm-insider',
    role: 'Web Developer',
    organization: 'SRM Insider Community',
    subtitle: 'SRM Insider Community · Web Team',
    period: 'Oct 2026 - Present',
    duration: '3 mos',
    summary:
      'Designing and shipping responsive web interfaces, interactive event experiences, and modern frontend builds for the SRM Insider student community.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Frontend UI'],
    icon: (
      <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-[#090C12] border border-[#1E293B] flex items-center justify-center shrink-0">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <path d="M16 4l9 4v7.5c0 5.4-3.8 9.9-9 12-5.2-2.1-9-6.6-9-12V8l9-4Z" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M11 11.5h10M11 16h10M12.5 20.5h7" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
    ),
  },
  {
    id: 'dbug-labs',
    role: 'Web Developer',
    organization: 'dBug Labs',
    subtitle: 'dBug Labs · Student Tech Lab',
    period: 'Sep 2026 - Present',
    duration: '4 mos',
    summary:
      'Building production UI workflows, reusable React/Next.js components, and collaborative engineering builds inside dBug Labs.',
    skills: ['Next.js', 'React', 'UI Engineering', 'Git & CI/CD'],
    icon: (
      <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-[#120F18] border border-[#3B1E4E]/70 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <defs>
            <linearGradient id="dbug-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#F43F5E" />
            </linearGradient>
          </defs>
          <path
            d="M10 7h6.5c5 0 8.5 3.6 8.5 9s-3.5 9-8.5 9H10V7Z"
            fill="url(#dbug-grad)"
          />
          <circle cx="15.5" cy="16" r="3.6" fill="#120F18" />
        </svg>
      </div>
    ),
  },
  {
    id: 'aaruush-committee',
    role: 'Committee Member',
    organization: 'Aaruush, SRM University',
    subtitle: 'Aaruush, SRM University · 1 yr 5 mos total',
    period: 'Apr 2026 - Present',
    duration: '9 mos',
    summary:
      "Promoted from Volunteer to Committee Member for SRMIST's national techno-management fest, leading cross-team coordination and event execution.",
    skills: ['Team Coordination', 'Management', 'Event Operations'],
    icon: (
      <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-gradient-to-br from-[#2B1438] to-[#140B1A] border border-[#F59E0B]/40 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <circle cx="16" cy="16" r="8.5" fill="none" stroke="#F59E0B" strokeWidth="2.2" strokeDasharray="38 10" />
          <path d="M16 10.5c3 0 5.5 2.4 5.5 5.5S19 21.5 16 21.5s-5.5-2.4-5.5-5.5" fill="none" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" />
          <circle cx="16" cy="16" r="2.2" fill="#F97316" />
        </svg>
      </div>
    ),
  },
  {
    id: 'srm-alumni',
    role: 'Public Relations Member',
    organization: 'SRM Alumni Affairs',
    subtitle: 'SRM Alumni Affairs · Student Relations',
    period: 'Sep 2025 - Dec 2026',
    duration: '1 yr 4 mos',
    summary:
      'Managed alumni outreach, stakeholder communication, and student-alumni engagement initiatives across SRM Alumni Affairs.',
    skills: ['Public Relations', 'Outreach', 'Stakeholder Communication'],
    icon: (
      <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-[#E8EDF4] border border-[#93C5FD]/50 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <circle cx="16" cy="16" r="11" fill="#1E3A8A" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="16" cy="16" r="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.2" />
          <path d="M16 12v8M12 16h8" stroke="#1E3A8A" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>
    ),
  },
  {
    id: 'aaruush-volunteer',
    role: 'Volunteer',
    organization: 'Aaruush, SRM University',
    subtitle: 'Aaruush, SRM University · Part Time',
    period: 'Aug 2025 - Present',
    duration: '1 yr 5 mos',
    summary:
      'Contributed to logistics, participant onboarding, and on-ground technical festival operations prior to stepping into committee leadership.',
    skills: ['Operations', 'Collaboration', 'Student Leadership'],
    icon: (
      <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-gradient-to-br from-[#2B1438] to-[#140B1A] border border-[#F59E0B]/40 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <circle cx="16" cy="16" r="8.5" fill="none" stroke="#F59E0B" strokeWidth="2.2" strokeDasharray="38 10" />
          <path d="M16 10.5c3 0 5.5 2.4 5.5 5.5S19 21.5 16 21.5s-5.5-2.4-5.5-5.5" fill="none" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" />
          <circle cx="16" cy="16" r="2.2" fill="#F97316" />
        </svg>
      </div>
    ),
  },
];

export const ExperienceSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const toggleExpand = (id: string, index: number) => {
    setActiveIndex(index);
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      className="relative bg-[#0C0C0C] px-5 sm:px-8 md:px-10 pt-16 sm:pt-24 pb-24 sm:pb-32 overflow-hidden"
    >
      {/* Subtle left ambient radial glow matching the template depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 w-[380px] h-[420px] rounded-full blur-[120px] opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(197, 248, 42, 0.28) 0%, rgba(197, 248, 42, 0) 72%)',
        }}
      />

      <div className="relative max-w-5xl mx-auto">
        {/* Eyebrow + Hairline & Section Heading */}
        <FadeIn delay={0} y={24}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#D7E2EA]/80">
                  Teams I Worked With
                </span>
                <span className="h-[1px] w-20 sm:w-28 bg-white/15" />
              </div>

              <h2
                className="font-bold tracking-tight leading-[1.04] text-white"
                style={{ fontSize: 'clamp(2.4rem, 6vw, 4.25rem)' }}
              >
                My Professional
                <br />
                Experiences
              </h2>
            </div>

            <a
              href="https://linkedin.com/in/tulsi-19343b380"
              target="_blank"
              rel="noopener noreferrer"
              className="self-start sm:self-end inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#C5F82A]/60 hover:text-[#C5F82A] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[#D7E2EA]/80 transition-colors"
            >
              LinkedIn Profile
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </FadeIn>

        {/* Vertical Timeline Rail + Experience Rows */}
        <div
          className="relative"
          onMouseLeave={() => {
            if (expandedId === null) setActiveIndex(0);
          }}
        >
          {/* Continuous Vertical Line behind the timeline nodes */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-[17px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/15 to-transparent"
          />

          <div className="space-y-4 sm:space-y-5">
            {EXPERIENCES.map((item, idx) => {
              const isHighlighted = activeIndex === idx || expandedId === item.id;
              const isExpanded = expandedId === item.id;

              return (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : idx * 0.06,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="relative sm:pl-14 flex items-center"
                >
                  {/* Circular Timeline Node */}
                  <div
                    aria-hidden="true"
                    className={`hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 w-[35px] h-[35px] rounded-full items-center justify-center transition-all duration-300 border ${
                      isHighlighted
                        ? 'border-[#C5F82A]/55 bg-[#C5F82A]/10 shadow-[0_0_24px_rgba(197,248,42,0.28)]'
                        : 'border-white/10 bg-[#121214]'
                    }`}
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        isHighlighted
                          ? 'bg-[#C5F82A] scale-100 shadow-[0_0_10px_rgba(197,248,42,0.85)]'
                          : 'bg-[#C5F82A]/60 scale-75'
                      }`}
                    />
                  </div>

                  {/* Horizontal Dark Card */}
                  <div
                    onClick={() => toggleExpand(item.id, idx)}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isExpanded}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleExpand(item.id, idx);
                      }
                    }}
                    className={`w-full rounded-2xl border transition-all duration-200 px-4 sm:px-6 py-4 sm:py-5 cursor-pointer select-none ${
                      isHighlighted
                        ? 'bg-[#131416] border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
                        : 'bg-[#101012]/90 border-white/[0.06] hover:border-white/15'
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      {/* Left: Org Icon + Role & Organization */}
                      <div className="flex items-center gap-4 min-w-0">
                        {item.icon}
                        <div className="min-w-0">
                          <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight truncate">
                            {item.role}
                          </h3>
                          <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/55 truncate mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Right: Date with Calendar Icon + Circular Arrow Button */}
                      <div className="flex items-center justify-between md:justify-end gap-4 sm:gap-5 shrink-0 pl-[60px] md:pl-0">
                        <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-light text-[#D7E2EA]/75">
                          <Calendar className="h-3.5 w-3.5 text-[#D7E2EA]/50 shrink-0" />
                          <span>{item.period}</span>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center transition-all duration-200 border ${
                            isHighlighted
                              ? 'bg-[#C5F82A] border-[#C5F82A] text-[#0C0C0C]'
                              : 'bg-transparent border-white/15 text-[#D7E2EA]/70'
                          }`}
                        >
                          <ArrowUpRight
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-90' : ''
                            }`}
                          />
                        </span>
                      </div>
                    </div>

                    {/* Expandable Role Context & Skills */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.25, 0.1, 0.25, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 mt-4 border-t border-white/[0.08] flex flex-col gap-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#D7E2EA]/60">
                              <span>{item.organization}</span>
                              <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-[#C5F82A]">
                                {item.duration}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/75 leading-relaxed">
                              {item.summary}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {item.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-[#D7E2EA]/75"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
