import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FadeIn } from './FadeIn';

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
    organization: "Placfv's (SRM Placement Student Team)",
    period: 'Nov 2026 – Present',
    duration: '2 mos',
    summary:
      "Supporting corporate outreach, placement drive coordination and recruiter relations with SRMIST's student placement team.",
    skills: ['Corporate relations', 'Placement operations', 'Communication'],
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-fg" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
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
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-fg" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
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
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-fg" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M9 9h4a3 3 0 0 1 0 6H9V9z" />
      </svg>
    ),
  },
  {
    id: 'aaruush',
    role: 'Committee Member, earlier Volunteer',
    organization: 'Aaruush, SRM University',
    period: 'Aug 2025 – Present',
    duration: '1 yr 5 mos',
    summary:
      "Started as a Volunteer supporting on-ground logistics and onboarding (Aug 2025), and stepped up to Committee Member (Apr 2026) driving cross-team execution for SRMIST's techno-management fest.",
    skills: ['Team coordination', 'Management', 'Event operations'],
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-fg" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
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
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-fg" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="9" cy="8" r="3.5" />
        <path d="M3 19a6 6 0 0 1 12 0" />
        <path d="M16 11a3 3 0 0 1 0-6" />
        <path d="M19 19a5 5 0 0 0-3-4.5" />
      </svg>
    ),
  },
];

export const ExperienceSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(EXPERIENCES[0].id);
  const prefersReducedMotion = useReducedMotion();

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      className="bg-surface border-b border-line py-[clamp(72px,9vw,128px)] px-[clamp(20px,5vw,64px)]"
    >
      <div className="max-w-page mx-auto">
        <FadeIn delay={0} y={12} className="mb-10 sm:mb-14">
          <h2>Experience</h2>
          <p className="text-[1.25rem] text-fg-2 mt-3 max-w-[65ch]">
            Mostly student teams. I like being in the room where things get made.
          </p>
        </FadeIn>

        <div className="relative">
          {/* Continuous Vertical Line */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-[15px] top-6 bottom-6 w-[1px] bg-line"
          />

          <div className="space-y-4">
            {EXPERIENCES.map((item) => {
              const isExpanded = expandedId === item.id;

              return (
                <div key={item.id} className="relative sm:pl-12 flex items-start">
                  {/* Timeline Dot */}
                  <div
                    aria-hidden="true"
                    className={`hidden sm:flex absolute left-0 top-7 w-[31px] h-[31px] rounded-full items-center justify-center border transition-colors duration-150 ${
                      isExpanded
                        ? 'border-vermilion bg-raised'
                        : 'border-edge bg-surface'
                    }`}
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full transition-colors duration-150 ${
                        isExpanded ? 'bg-vermilion' : 'bg-edge'
                      }`}
                    />
                  </div>

                  {/* Interactive Row Card */}
                  <div
                    className={`w-full rounded-xl border transition-colors duration-150 ${
                      isExpanded
                        ? 'bg-raised border-edge'
                        : 'bg-night border-line hover:border-edge'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      aria-expanded={isExpanded}
                      className="w-full text-left px-4 sm:px-6 py-4 sm:py-5 min-h-[48px] flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="h-11 w-11 rounded-md bg-raised border border-line flex items-center justify-center shrink-0">
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-lg sm:text-xl font-semibold text-fg leading-snug">
                            {item.role}
                          </h3>
                          <p className="text-[0.9375rem] text-fg-2 truncate mt-0.5">
                            {item.organization}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 pl-[60px] md:pl-0">
                        <span className="text-[0.9375rem] text-fg-3">
                          {item.period}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-11 w-11 rounded-md border flex items-center justify-center transition-colors duration-150 ${
                            isExpanded
                              ? 'bg-vermilion border-vermilion text-on-vermilion'
                              : 'bg-raised border-edge text-fg'
                          }`}
                        >
                          {isExpanded ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 sm:px-6 pb-5 pt-3 border-t border-line space-y-3">
                            <p className="text-[0.9375rem] font-medium text-fg-3">
                              Duration: {item.duration}
                            </p>
                            <p className="text-[1.0625rem] text-fg-2 leading-[1.6] max-w-[70ch]">
                              {item.summary}
                            </p>
                            <div className="flex flex-wrap gap-2">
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
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
