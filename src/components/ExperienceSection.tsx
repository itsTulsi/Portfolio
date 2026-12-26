import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { SectionBackdrop } from './SectionBackdrop';

interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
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
    organization: "Placfv's (SRM Placement Team)",
    period: 'Nov 2026 – Present',
    duration: '2 mos',
    summary:
      "Supporting corporate outreach, placement drive coordination and recruiter relations with SRMIST's student placement team.",
    skills: ['Corporate relations', 'Placement operations', 'Communication'],
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </svg>
    ),
  },
  {
    id: 'srm-insider',
    role: 'Web Developer',
    organization: 'SRM Insider Community',
    period: 'Oct 2026 – Present',
    duration: '3 mos',
    summary:
      'Designing and shipping responsive web interfaces, interactive event experiences and frontend features for SRM Insider.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Frontend UI'],
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: 'dbug-labs',
    role: 'Web Developer',
    organization: 'dBug Labs',
    period: 'Sep 2026 – Present',
    duration: '4 mos',
    summary:
      'Building production UI workflows, reusable React and Next.js components and collaborative engineering projects at dBug Labs.',
    skills: ['Next.js', 'React', 'UI engineering', 'Git & CI/CD'],
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M9 9h4a3 3 0 0 1 0 6H9V9z" />
      </svg>
    ),
  },
  {
    id: 'aaruush',
    role: 'Committee Member',
    organization: 'Aaruush, SRM University',
    period: 'Aug 2025 – Present',
    duration: '1 yr 5 mos',
    summary:
      "Started as a Volunteer supporting on-ground logistics and onboarding (Aug 2025), and stepped up to Committee Member (Apr 2026) driving cross-team execution for SRMIST's techno-management fest.",
    skills: ['Team coordination', 'Management', 'Event operations'],
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    id: 'srm-alumni',
    role: 'Public Relations Member',
    organization: 'SRM Alumni Affairs',
    period: 'Sep 2025 – Dec 2026',
    duration: '1 yr 4 mos',
    summary:
      'Managed alumni outreach, stakeholder communication and student-alumni engagement initiatives across SRM Alumni Affairs.',
    skills: ['Public relations', 'Outreach', 'Communication'],
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="9" cy="8" r="3.5" />
        <path d="M3 19a6 6 0 0 1 12 0" />
        <path d="M16 11a3 3 0 0 1 0-6" />
        <path d="M19 19a5 5 0 0 0-3-4.5" />
      </svg>
    ),
  },
];

export const ExperienceSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(EXPERIENCES[1].id);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleActivate = (id: string) => {
    setActiveId(id);
  };

  const handleToggleExpand = (id: string) => {
    setActiveId(id);
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative bg-night border-b border-line py-[clamp(56px,6.5vw,88px)] px-[clamp(20px,5vw,64px)] overflow-hidden"
    >
      <SectionBackdrop variant="experience" />
      <div className="relative z-10 max-w-page mx-auto">
        <div className="text-center max-w-[46rem] mx-auto mb-8 sm:mb-10">
          <h2 id="experience-heading">Experience</h2>
          <p className="text-[1.0625rem] sm:text-[1.1875rem] text-fg-2 mt-3">
            Mostly student engineering teams and fast-moving campus initiatives. Hover any row to bring it into focus, or click to inspect what I built there.
          </p>
        </div>

        {/* Vesyl-inspired centered stacked comparison rows */}
        <div
          className="max-w-[960px] mx-auto flex flex-col items-center gap-3 sm:gap-3.5"
          role="list"
          aria-label="Experience timeline"
        >
          {EXPERIENCES.map((item) => {
            const isActive = activeId === item.id;
            const isExpanded = expandedId === item.id;

            return (
              <motion.div
                key={item.id}
                role="listitem"
                onMouseEnter={() => handleActivate(item.id)}
                onFocusCapture={() => handleActivate(item.id)}
                initial={false}
                animate={
                  prefersReducedMotion
                    ? { opacity: isActive ? 1 : 0.45, width: '100%' }
                    : {
                        width: isActive ? '100%' : '90%',
                        opacity: isActive ? 1 : 0.4,
                      }
                }
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`mx-auto rounded-lg border transition-colors duration-300 ${
                  isActive
                    ? 'bg-raised border-edge/80 shadow-[0_18px_40px_rgb(var(--rgb-night)/0.85)]'
                    : 'bg-surface border-line/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggleExpand(item.id)}
                  aria-expanded={isExpanded}
                  className="w-full text-left px-4 sm:px-7 py-4 sm:py-0 sm:min-h-[78px] grid grid-cols-1 sm:grid-cols-[1.45fr_1.05fr_0.95fr] items-center gap-2 sm:gap-4 cursor-pointer"
                >
                  {/* Left: Icon + Role */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`h-9 w-9 rounded-md border flex items-center justify-center shrink-0 transition-colors duration-300 ${
                        isActive
                          ? 'bg-fg text-night border-fg'
                          : 'bg-raised text-fg-2 border-line'
                      }`}
                    >
                      {item.icon}
                    </span>
                    <div className="min-w-0 flex items-center gap-2">
                      <span
                        className={`font-semibold text-[1rem] sm:text-[1.125rem] tracking-[-0.01em] truncate transition-colors duration-300 ${
                          isActive ? 'text-fg' : 'text-fg-2'
                        }`}
                      >
                        {item.role}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-block w-1.5 h-1.5 rounded-full shrink-0 transition-opacity duration-300 ${
                          isActive ? 'bg-vermilion opacity-100' : 'opacity-0'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Center: Organization */}
                  <div
                    className={`pl-[50px] sm:pl-0 sm:text-center text-[0.9rem] sm:text-[0.95rem] font-medium truncate transition-colors duration-300 ${
                      isActive ? 'text-fg' : 'text-fg-3'
                    }`}
                  >
                    {item.organization}
                  </div>

                  {/* Right: Period + expand cue */}
                  <div className="pl-[50px] sm:pl-0 flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
                    <span
                      className={`font-mono text-[0.8125rem] sm:text-[0.875rem] transition-colors duration-300 ${
                        isActive ? 'text-fg' : 'text-fg-3'
                      }`}
                    >
                      {item.period}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-vermilion' : isActive ? 'text-fg-2' : 'text-fg-3'
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-7 pb-5 pt-3.5 border-t border-line/80 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] font-mono text-fg-3">
                          <span>{item.organization}</span>
                          <span>Tenure · {item.duration}</span>
                        </div>
                        <p className="text-[0.975rem] sm:text-[1.03125rem] text-fg-2 leading-[1.6] max-w-[72ch]">
                          {item.summary}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-0.5">
                          {item.skills.map((skill) => (
                            <span key={skill} className="tag">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Centered pill CTA matching Vesyl bottom accent */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <a
            href="/Tulsi_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-vermilion text-on-vermilion hover:bg-vermilion-hover px-7 py-3.5 text-[0.9375rem] font-semibold transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span>See full resume</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
