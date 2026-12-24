import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from './FadeIn';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Break down constraints, user workflows, and system boundaries before writing a single line of code.',
  },
  {
    number: '02',
    title: 'Architect',
    description:
      'Design clean TypeScript schemas, API contracts, capability graphs, and resilient data pipelines.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Craft responsive interfaces and agentic AI / MCP workflows with tight, iterative feedback loops.',
  },
  {
    number: '04',
    title: 'Validate',
    description:
      'Test edge cases, permission paths, offline sync, and real-world latency across devices.',
  },
  {
    number: '05',
    title: 'Deliver',
    description:
      'Automate CI/CD pipelines, containerize cleanly, and ship dependable products into production.',
  },
];

const AFFILIATIONS = [
  'SRMIST CHENNAI · 9.3 CGPA',
  'NITROSTACK × MCP · 1ST PLACE',
  'DBUG LABS · WEB DEV',
  'SRM INSIDER COMMUNITY',
  'THE LAST COMMIT · 3RD PLACE',
  'GDG SRM KERNEL PANIC · TOP 12',
  'TECHKNOW · 1ST PLACE',
  'AARUUSH COMMITTEE',
  "PLACFV'S PLACEMENT TEAM",
];

export const ProcessSection: React.FC = () => {
  return (
    <section className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-28 pb-12">
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={20}>
          <p className="text-xs uppercase tracking-[0.22em] text-[#D7E2EA]/50 mb-10 font-medium">
            How I Work
          </p>
        </FadeIn>

        {/* Continuous Timeline (horizontal on md+, vertical on mobile) */}
        <div className="relative flex flex-col md:flex-row md:justify-between gap-7 md:gap-4">
          {/* Desktop continuous horizontal hairline */}
          <div className="hidden md:block absolute top-[7px] left-0 right-0 h-[1px] bg-[#262626] overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-full bg-gradient-to-r from-[#646973] via-[#BBCCD7]/70 to-[#646973]"
            />
          </div>

          {/* Mobile continuous vertical hairline */}
          <div className="md:hidden absolute top-0 bottom-0 left-[7px] w-[1px] bg-[#262626] overflow-hidden">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'top center' }}
              className="w-full h-full bg-gradient-to-b from-[#646973] via-[#BBCCD7]/70 to-[#646973]"
            />
          </div>

          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: i * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="relative flex-1 min-w-0 pl-8 md:pl-0 md:pt-7 group"
            >
              {/* Circular node masking the continuous line behind it */}
              <span className="absolute top-0.5 md:top-0 left-0 w-[15px] h-[15px] rounded-full bg-[#0C0C0C] border-[1.5px] border-[#4A4E57] group-hover:border-[#BBCCD7] transition-colors duration-200 flex items-center justify-center">
                <span className="w-[5px] h-[5px] rounded-full bg-[#646973] group-hover:bg-[#BBCCD7] transition-colors duration-200" />
              </span>

              <span className="block text-[11px] font-medium tracking-widest text-[#BBCCD7]/80 mb-1.5">
                {step.number}
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-[#D7E2EA] mb-1.5">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/60 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Continuous Affiliation & Recognition Ticker */}
        <div className="mt-20 sm:mt-24 pt-12 border-t border-[#1E1E1E]">
          <p className="text-xs uppercase tracking-[0.22em] text-[#D7E2EA]/45 mb-6 font-medium">
            Teams, Hackathons &amp; Communities
          </p>

          <div
            className="overflow-hidden"
            style={{
              maskImage:
                'linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)',
            }}
          >
            <div className="ticker-track gap-3">
              {[...AFFILIATIONS, ...AFFILIATIONS].map((label, idx) => (
                <span
                  key={idx}
                  className="shrink-0 rounded-lg border border-[#222222] bg-[#121212] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#D7E2EA]/75 font-medium"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
