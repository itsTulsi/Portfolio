import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Trophy, Award, Code2, X } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { useDialogA11y } from '../lib/useDialogA11y';

interface WinItem {
  number: string;
  result: string;
  event: string;
  issuer: string;
  context: string;
  description: string;
  tags: string[];
  iconType: 'trophy' | 'award' | 'code';
}

const WINS: WinItem[] = [
  {
    number: '01',
    result: '1st of 806',
    event: 'NitroStack × MCP To The Moon Buildathon',
    issuer: 'NitroStack × MCP Buildathon',
    context: 'Selected from 806 participants',
    description:
      'Won 1st place out of 806 participants with my team by engineering Aegis, a capability-graph MCP security server that detects risky tool permission combinations.',
    tags: ['Agentic AI', 'MCP', 'Hackathon'],
    iconType: 'trophy',
  },
  {
    number: '02',
    result: '3rd place',
    event: 'The Last Commit — Agentic AI Hackathon',
    issuer: 'SRMIST',
    context: 'Agentic AI Hackathon',
    description:
      'Earned 3rd place at The Last Commit Agentic AI Hackathon at SRMIST by designing and presenting a working intelligent agent workflow under competition deadlines.',
    tags: ['Agentic AI', 'SRMIST', 'Hackathon'],
    iconType: 'award',
  },
  {
    number: '03',
    result: 'Top 12 teams',
    event: 'Kernel Panic — DevFest On Campus',
    issuer: 'GDG SRM',
    context: '500+ participants',
    description:
      'Ranked among the Top 12 teams out of 500+ participants at GDG SRM Kernel Panic during DevFest On Campus.',
    tags: ['DevFest', 'GDG SRM', 'Hackathon'],
    iconType: 'award',
  },
  {
    number: '04',
    result: '1st place',
    event: 'Techknow — Certificate of Merit',
    issuer: 'SRMIST',
    context: 'Certificate of Merit',
    description:
      'Awarded 1st place and the Certificate of Merit at Techknow, SRMIST for technical presentation and engineering execution.',
    tags: ['Techknow', 'SRMIST', 'Merit'],
    iconType: 'trophy',
  },
  {
    number: '05',
    result: 'Workshop',
    event: 'ENDURO Software Training & Personality Workshop',
    issuer: 'IIT Hyderabad collaboration',
    context: 'Software & Leadership Training',
    description:
      'Completed the intensive ENDURO Software Training & Inner Personality Development Workshop conducted in collaboration with IIT Hyderabad.',
    tags: ['Software training', 'IIT Hyderabad'],
    iconType: 'code',
  },
];

const WinIcon: React.FC<{ type: WinItem['iconType']; active: boolean }> = ({ type, active }) => {
  const boxClass = active
    ? 'border-night/25 bg-night/10 text-night'
    : 'border-line bg-surface text-fg-2';

  return (
    <div className={`h-11 w-11 rounded-md border flex items-center justify-center shrink-0 ${boxClass}`}>
      {type === 'trophy' && <Trophy className="h-5 w-5" aria-hidden="true" />}
      {type === 'award' && <Award className="h-5 w-5" aria-hidden="true" />}
      {type === 'code' && <Code2 className="h-5 w-5" aria-hidden="true" />}
    </div>
  );
};

export const CertificationsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedWin, setSelectedWin] = useState<WinItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  useDialogA11y(Boolean(selectedWin), () => setSelectedWin(null), dialogRef);

  const total = WINS.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  return (
    <section
      id="certifications"
      className="bg-surface border-b border-line py-[clamp(72px,9vw,128px)] px-[clamp(20px,5vw,64px)]"
    >
      <div className="max-w-page mx-auto">
        <FadeIn delay={0} y={12}>
          <h2 className="mb-10 sm:mb-12">Wins</h2>
        </FadeIn>

        {/* Swipeable row on phones with scroll snap; 3-card deck on lg+ */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0 items-stretch">
          {WINS.map((item, idx) => {
            const isCenter = idx === activeIndex;
            const isDesktopNeighbor = idx === prevIndex || idx === nextIndex;
            const desktopVisibility = isCenter || isDesktopNeighbor ? 'lg:flex' : 'lg:hidden';
            const desktopOrder =
              idx === prevIndex ? 'lg:order-1' : isCenter ? 'lg:order-2' : 'lg:order-3';

            return (
              <article
                key={item.number}
                className={`snap-center shrink-0 w-[86vw] sm:w-[70vw] lg:w-auto flex flex-col justify-between rounded-xl border p-6 sm:p-7 min-h-[340px] transition-colors duration-150 ${desktopVisibility} ${desktopOrder} ${
                  isCenter
                    ? 'bg-sand text-night border-sand'
                    : 'bg-raised text-fg border-line'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div>
                      <p className={`text-[0.9375rem] font-medium ${isCenter ? 'text-night' : 'text-fg-2'}`}>
                        {item.number} · {item.issuer}
                      </p>
                      <p className={`text-[0.9375rem] ${isCenter ? 'text-night' : 'text-fg-3'}`}>
                        {item.context}
                      </p>
                    </div>
                    <WinIcon type={item.iconType} active={isCenter} />
                  </div>

                  <p
                    className={`text-3xl sm:text-4xl font-bold tracking-[-0.02em] leading-none mb-2 ${
                      isCenter ? 'text-night' : 'text-sand'
                    }`}
                  >
                    {item.result}
                  </p>

                  <h3 className={`text-xl font-semibold leading-snug mb-3 ${isCenter ? 'text-night' : 'text-fg'}`}>
                    {item.event}
                  </h3>

                  <p className={`text-[1.0625rem] leading-[1.6] max-w-[65ch] ${isCenter ? 'text-night' : 'text-fg-2'}`}>
                    {item.description}
                  </p>
                </div>

                <div className="pt-5 flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-md border px-2.5 py-1 text-[0.875rem] ${
                          isCenter ? 'border-night/30 text-night' : 'border-line text-fg-2'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div>
                    {isCenter ? (
                      <button
                        type="button"
                        onClick={() => setSelectedWin(item)}
                        className="btn bg-night text-sand hover:bg-raised hover:text-fg text-[0.9375rem] cursor-pointer"
                      >
                        View details
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className="btn btn-line text-[0.9375rem] cursor-pointer"
                      >
                        Show
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Desktop Carousel Controls */}
        <div className="mt-8 hidden lg:flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous win"
            onClick={() => setActiveIndex(prevIndex)}
            className="min-h-[44px] min-w-[44px] rounded-md border border-edge bg-raised hover:border-fg text-fg flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Wins slides">
            {WINS.map((win, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={win.number}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show ${win.event}`}
                  onClick={() => setActiveIndex(idx)}
                  className="min-h-[44px] min-w-[32px] flex items-center justify-center cursor-pointer"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-150 ${
                      active ? 'w-8 bg-vermilion' : 'w-3 bg-edge hover:bg-fg-2'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Next win"
            onClick={() => setActiveIndex(nextIndex)}
            className="min-h-[44px] min-w-[44px] rounded-md border border-edge bg-raised hover:border-fg text-fg flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Win Details Dialog */}
      <AnimatePresence>
        {selectedWin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-night/85 p-4 sm:p-6"
            onClick={() => setSelectedWin(null)}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="win-dialog-title"
              tabIndex={-1}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative w-full max-w-xl rounded-xl border border-line bg-raised p-6 sm:p-8 text-fg"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedWin(null)}
                aria-label="Close win details"
                className="absolute right-5 top-5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-edge text-fg hover:border-fg hover:bg-surface transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-[0.9375rem] font-medium text-sand mb-1 pr-12">
                {selectedWin.number} · {selectedWin.result}
              </p>

              <h3 id="win-dialog-title" className="text-2xl sm:text-3xl font-bold text-fg leading-tight mb-2 pr-12">
                {selectedWin.event}
              </h3>

              <p className="text-[0.9375rem] text-fg-3 mb-5">
                {selectedWin.issuer} · {selectedWin.context}
              </p>

              <p className="text-[1.0625rem] text-fg-2 leading-[1.6] max-w-[65ch] mb-6">
                {selectedWin.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedWin.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex justify-end">
                <a
                  href="/Tulsi_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-main text-[0.9375rem]"
                >
                  Verify on resume PDF
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
