import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowDown } from 'lucide-react';

interface SayHelloSectionProps {
  onContactClick: () => void;
}

const HEADING_WORDS = [
  'Got',
  'a',
  'project,',
  'a',
  'role,',
  'or',
  'just',
  'want',
  'to',
  'build',
  'together?',
];

export const SayHelloSection: React.FC<SayHelloSectionProps> = ({ onContactClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0 });
  const prefersReducedMotion = useReducedMotion();
  const visible = Boolean(prefersReducedMotion || isInView);

  return (
    <div
      id="contact"
      ref={containerRef}
      className="bg-[#0C0C0C] relative z-10 px-5 sm:px-8 md:px-10 pt-4 pb-10"
    >
      <div className="max-w-5xl mx-auto">
        {/* Say hello CTA block */}
        <section
          aria-labelledby="say-hello-heading"
          className="border-t border-[#1F1F1F] pt-20 sm:pt-24 pb-20 sm:pb-24 flex flex-col items-start gap-7 sm:gap-8"
        >
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-xs sm:text-[13px] uppercase tracking-[0.14em] text-[#7C7C7C] font-medium"
          >
            Say hello
          </motion.p>

          <h2
            id="say-hello-heading"
            className="font-extrabold tracking-tight leading-[1.08] text-[#F0F0F0] max-w-[580px]"
            style={{ fontSize: 'clamp(2.1rem, 5vw, 3.35rem)' }}
          >
            {HEADING_WORDS.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="inline-block overflow-hidden align-top mr-[0.28em]"
              >
                <motion.span
                  className="inline-block"
                  initial={prefersReducedMotion ? false : { y: '110%', opacity: 0 }}
                  animate={visible ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: prefersReducedMotion ? 0 : index * 0.035,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.12, ease: [0.25, 0.1, 0.25, 1] }}
            className="max-w-[490px] text-[15px] sm:text-[17px] font-light leading-[1.65] text-[#8D8D8D]"
          >
            I&apos;m always open to interesting conversations — whether it&apos;s an internship,
            hackathon collaboration, AI system, or full-stack problem worth solving together.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex flex-col items-start gap-5"
          >
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center gap-2 rounded-full bg-[#F0F0F0] text-[#0C0C0C] border border-[#F0F0F0] hover:bg-transparent hover:text-[#F0F0F0] px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 cursor-pointer"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/Tulsi_Resume.pdf"
                download="Tulsi_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#242426] bg-[#121214] hover:bg-[#1E1E22] hover:border-[#3A3A40] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#D7E2EA] transition-colors duration-200"
              >
                Download CV
                <ArrowDown className="h-3.5 w-3.5 opacity-80" />
              </a>

              <a
                href="https://github.com/itsTulsi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#242426] bg-[#121214] hover:bg-[#1E1E22] hover:border-[#3A3A40] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#D7E2EA] transition-colors duration-200"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
              </a>

              <a
                href="https://linkedin.com/in/tulsi-19343b380"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#242426] bg-[#121214] hover:bg-[#1E1E22] hover:border-[#3A3A40] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#D7E2EA] transition-colors duration-200"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
              </a>
            </div>
          </motion.div>
        </section>

        {/* Minimal Footer matching reference layout */}
        <footer className="border-t border-[#1F1F1F] pt-10 pb-8 flex flex-wrap items-center justify-between gap-6 text-xs sm:text-[13px] text-[#828282] tracking-wider">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            <a href="#" className="hover:text-[#F0F0F0] transition-colors duration-200">
              Home
            </a>
            <a href="#about" className="hover:text-[#F0F0F0] transition-colors duration-200">
              About
            </a>
            <a href="#experience" className="hover:text-[#F0F0F0] transition-colors duration-200">
              Experience
            </a>
            <a href="#services" className="hover:text-[#F0F0F0] transition-colors duration-200">
              Skills
            </a>
            <a href="#projects" className="hover:text-[#F0F0F0] transition-colors duration-200">
              Projects
            </a>
            <a
              href="#certifications"
              className="hover:text-[#F0F0F0] transition-colors duration-200"
            >
              Certifications
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://linkedin.com/in/tulsi-19343b380"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F0F0F0] transition-colors duration-200"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/itsTulsi"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F0F0F0] transition-colors duration-200"
            >
              GitHub
            </a>
            <a
              href="mailto:singhtulsi1919@gmail.com"
              className="hover:text-[#F0F0F0] transition-colors duration-200"
            >
              Email
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
};
