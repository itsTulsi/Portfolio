import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { SectionBackdrop } from './SectionBackdrop';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Find what actually hurts. For Aegis, it was permissions nobody reviews together.',
  },
  {
    number: '02',
    title: 'Architect',
    description:
      'Settle the data model first. In Aegis, that was the capability graph.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Get one path working end to end, then widen it.',
  },
  {
    number: '04',
    title: 'Validate',
    description:
      'Try to break it. EcoScan cross-checks reports to catch suspicious locations.',
  },
  {
    number: '05',
    title: 'Deliver',
    description:
      "Ship it so others can run it. Setl-it's database runs in Docker.",
  },
];

const AFFILIATIONS = [
  'SRMIST Chennai · 9.3 CGPA',
  'dBug Labs · Web Dev',
  'SRM Insider Community',
  'Aaruush Committee',
  "Placfv's Placement Team",
  'SRM Alumni Affairs',
];

export const ProcessSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="relative bg-surface border-b border-line py-[clamp(72px,9vw,128px)] px-[clamp(20px,5vw,64px)] overflow-hidden"
    >
      <SectionBackdrop variant="process" />
      <div className="relative z-10 max-w-page mx-auto">
        <FadeIn delay={0} y={12}>
          <h2 className="mb-10 sm:mb-14">How I work</h2>
        </FadeIn>

        {/* Five-step Timeline */}
        <div className="relative flex flex-col md:flex-row md:justify-between gap-7 md:gap-5">
          {/* Desktop horizontal track */}
          <div className="hidden md:block absolute top-[7px] left-0 right-0 h-[1px] bg-line overflow-hidden">
            <motion.div
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-full bg-vermilion"
            />
          </div>

          {/* Mobile vertical track */}
          <div className="md:hidden absolute top-0 bottom-0 left-[7px] w-[1px] bg-line overflow-hidden">
            <motion.div
              initial={prefersReducedMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{ transformOrigin: 'top center' }}
              className="w-full h-full bg-vermilion"
            />
          </div>

          {PROCESS_STEPS.map((step, i) => (
            <FadeIn
              key={step.number}
              delay={i * 0.06}
              y={12}
              className="relative flex-1 min-w-0 pl-8 md:pl-0 md:pt-8"
            >
              <span
                aria-hidden="true"
                className="absolute top-0.5 md:top-0 left-0 w-[15px] h-[15px] rounded-full bg-raised border border-edge flex items-center justify-center"
              >
                <span className="w-[5px] h-[5px] rounded-full bg-vermilion" />
              </span>

              <span className="block text-[0.9375rem] font-medium text-fg-3 mb-1.5">
                {step.number}
              </span>
              <h3 className="text-xl font-semibold text-fg mb-2">
                {step.title}
              </h3>
              <p className="text-[1.0625rem] text-fg-2 leading-[1.6] max-w-[65ch]">
                {step.description}
              </p>
            </FadeIn>
          ))}
        </div>

        {/* Plain Text Affiliation Ticker */}
        <div className="mt-16 pt-10 border-t border-line">
          <div
            className="overflow-hidden"
            style={{
              maskImage:
                'linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)',
            }}
          >
            <div className="ticker-track gap-4">
              {[...AFFILIATIONS, ...AFFILIATIONS].map((label, idx) => (
                <span
                  key={idx}
                  className="shrink-0 text-[0.9375rem] text-fg-2 font-medium whitespace-nowrap"
                >
                  {label} <span className="text-fg-3 mx-2">/</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
