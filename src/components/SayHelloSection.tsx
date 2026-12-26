import React, { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Copy, Check } from 'lucide-react';
import { SectionBackdrop } from './SectionBackdrop';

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

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [liveStatus, setLiveStatus] = useState('');
  const emailAddress = 'singhtulsi1919@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopiedEmail(true);
      setLiveStatus('Email copied to clipboard: singhtulsi1919@gmail.com');
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setLiveStatus('Copy unavailable. Email: singhtulsi1919@gmail.com');
    }
  };

  return (
    <div id="contact" ref={containerRef} className="bg-plum relative z-10">
      {/* Say hello CTA block */}
      <section
        aria-labelledby="say-hello-heading"
        className="relative px-[clamp(20px,5vw,64px)] py-[clamp(72px,9vw,128px)] overflow-hidden"
      >
        <SectionBackdrop variant="contact" />
        <div className="relative z-10 max-w-page mx-auto flex flex-col items-start gap-6 sm:gap-8">
        <p className="text-[0.9375rem] font-medium text-fg-2">
          Say hello
        </p>

        <h2
          id="say-hello-heading"
          className="text-fg max-w-[580px]"
        >
          {HEADING_WORDS.map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="inline-block overflow-hidden align-top mr-[0.26em]"
            >
              <motion.span
                className="inline-block"
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                animate={visible ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
                transition={{
                  duration: 0.35,
                  delay: prefersReducedMotion ? 0 : index * 0.025,
                  ease: 'easeOut',
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>

        <p className="max-w-[65ch] text-[1.25rem] leading-[1.55] text-fg-2">
          Internship, hackathon team or half an idea, I&apos;d like to hear it. A two-line email is enough.
        </p>

        <div className="flex flex-col items-start gap-5 pt-2">
          <button
            type="button"
            onClick={onContactClick}
            className="btn btn-main text-base cursor-pointer"
          >
            Get in touch
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/Tulsi_Resume.pdf"
              download="Tulsi_Resume.pdf"
              className="link inline-flex items-center gap-1.5 min-h-[44px] text-[0.9375rem] font-medium"
            >
              CV
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="https://github.com/itsTulsi"
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex items-center gap-1.5 min-h-[44px] text-[0.9375rem] font-medium"
            >
              GitHub
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="https://linkedin.com/in/tulsi-19343b380"
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex items-center gap-1.5 min-h-[44px] text-[0.9375rem] font-medium"
            >
              LinkedIn
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="link inline-flex items-center gap-1.5 min-h-[44px] text-[0.9375rem] font-medium cursor-pointer bg-transparent border-0"
            >
              {copiedEmail ? (
                <>
                  Email copied
                  <Check className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  Email
                  <Copy className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>

          <p aria-live="polite" className="text-[0.9375rem] text-fg-2 min-h-[22px]">
            {liveStatus}
          </p>
        </div>
        </div>
      </section>

      {/* Footer in night */}
      <footer className="bg-night border-t border-line px-[clamp(20px,5vw,64px)] pt-10 pb-20">
        <div className="max-w-page mx-auto flex flex-wrap items-center justify-between gap-6 text-[0.9375rem] text-fg-2">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            <a href="#" className="hover:text-fg inline-flex items-center min-h-[44px] transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-fg inline-flex items-center min-h-[44px] transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-fg inline-flex items-center min-h-[44px] transition-colors">
              Projects
            </a>
            <a href="#services" className="hover:text-fg inline-flex items-center min-h-[44px] transition-colors">
              Skills
            </a>
            <a href="#experience" className="hover:text-fg inline-flex items-center min-h-[44px] transition-colors">
              Experience
            </a>
            <a href="#certifications" className="hover:text-fg inline-flex items-center min-h-[44px] transition-colors">
              Wins
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://linkedin.com/in/tulsi-19343b380"
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex items-center min-h-[44px]"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/itsTulsi"
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex items-center min-h-[44px]"
            >
              GitHub
            </a>
            <a
              href="mailto:singhtulsi1919@gmail.com"
              className="link inline-flex items-center min-h-[44px]"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
