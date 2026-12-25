import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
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
      'Won 1st place out of 806 participants with my team by building Aegis, a capability-graph MCP security server that detects risky tool permission combinations.',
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

const Dots806Canvas: React.FC<{ reduced: boolean }> = ({ reduced }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animatedOnceRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const vermilion = styles.getPropertyValue('--color-vermilion').trim() || 'rgb(255, 98, 64)';
    const nightMuted = 'rgba(10, 10, 10, 0.24)';

    const COLS = 31;
    const ROWS = 26; // 31 * 26 = 806 exact dots
    const TOTAL = COLS * ROWS;
    const HIGHLIGHT_IDX = 394; // prominent interior dot landing last

    const drawDots = (progress: number) => {
      const rect = canvas.getBoundingClientRect();
      const cssW = Math.max(220, rect.width || 280);
      const cssH = Math.max(104, rect.height || 120);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      const padX = 6;
      const padY = 6;
      const stepX = (cssW - padX * 2) / (COLS - 1);
      const stepY = (cssH - padY * 2) / (ROWS - 1);
      const visibleCount = Math.floor(progress * (TOTAL - 1));

      let drawn = 0;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const idx = r * COLS + c;
          if (idx === HIGHLIGHT_IDX) continue;
          if (drawn <= visibleCount || progress >= 1) {
            ctx.beginPath();
            ctx.arc(padX + c * stepX, padY + r * stepY, 1.4, 0, Math.PI * 2);
            ctx.fillStyle = nightMuted;
            ctx.fill();
          }
          drawn++;
        }
      }

      // Draw vermilion dot last at the end of the 700ms reveal
      if (progress >= 0.96) {
        const hr = Math.floor(HIGHLIGHT_IDX / COLS);
        const hc = HIGHLIGHT_IDX % COLS;
        ctx.beginPath();
        ctx.arc(padX + hc * stepX, padY + hr * stepY, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = vermilion;
        ctx.fill();
      }
    };

    if (reduced || animatedOnceRef.current) {
      drawDots(1);
      const onResize = () => drawDots(1);
      window.addEventListener('resize', onResize, { passive: true });
      return () => window.removeEventListener('resize', onResize);
    }

    let rafId = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        animatedOnceRef.current = true;
        const start = performance.now();
        const duration = 700;

        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          drawDots(t);
          if (t < 1) {
            rafId = window.requestAnimationFrame(tick);
          }
        };
        rafId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    drawDots(0);
    io.observe(canvas);

    return () => {
      io.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [reduced]);

  return (
    <div data-mascot-zone="dots-806" className="my-4">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="806 dots with one highlighted"
        className="w-full h-[112px] block"
      />
      <p className="mt-2 text-[0.9375rem] font-medium text-night">
        806 people took part. My team came first.
      </p>
    </div>
  );
};

const WinIcon: React.FC<{
  type: WinItem['iconType'];
  active: boolean;
  reduced: boolean;
}> = ({ type, active, reduced }) => {
  const boxClass = active
    ? 'border-night/25 bg-night/10 text-night'
    : 'border-line bg-surface text-fg-2';

  return (
    <motion.div
      animate={
        reduced || !active
          ? undefined
          : { y: [0, -3, 0], rotate: [0, -4, 4, 0] }
      }
      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      className={`h-11 w-11 rounded-md border flex items-center justify-center shrink-0 ${boxClass}`}
    >
      {type === 'trophy' && <Trophy className="h-5 w-5" aria-hidden="true" />}
      {type === 'award' && <Award className="h-5 w-5" aria-hidden="true" />}
      {type === 'code' && <Code2 className="h-5 w-5" aria-hidden="true" />}
    </motion.div>
  );
};

export const CertificationsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedWin, setSelectedWin] = useState<WinItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  useDialogA11y(Boolean(selectedWin), () => setSelectedWin(null), dialogRef);

  const total = WINS.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const visibleSlots = [
    { item: WINS[prevIndex], index: prevIndex, position: 'left' as const },
    { item: WINS[activeIndex], index: activeIndex, position: 'center' as const },
    { item: WINS[nextIndex], index: nextIndex, position: 'right' as const },
  ];

  const handleDeckKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex(prevIndex);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex(nextIndex);
    }
  };

  return (
    <section
      id="certifications"
      className="bg-night border-b border-line py-[clamp(72px,9vw,128px)] px-[clamp(20px,5vw,64px)]"
    >
      <div className="max-w-page mx-auto">
        <FadeIn delay={0} y={12} className="mb-10 sm:mb-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2>Wins</h2>
            <p className="text-[0.9375rem] font-medium text-fg-3">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </p>
          </div>
          <p className="text-[1.25rem] text-fg-2 mt-3 max-w-[65ch]">
            Hackathons, mostly. Little sleep, good teams.
          </p>
        </FadeIn>

        {/* Desktop Animated 3-Card Deck */}
        <div
          onKeyDown={handleDeckKeyDown}
          className="hidden lg:grid lg:grid-cols-3 gap-5 items-stretch"
        >
          {visibleSlots.map(({ item, index, position }) => {
            const isCenter = position === 'center';
            return (
              <motion.article
                key={item.number}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
                animate={{
                  opacity: isCenter ? 1 : 0.88,
                  y: 0,
                  scale: isCenter ? 1.02 : 0.97,
                }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -6, opacity: 1, transition: { duration: 0.16 } }
                }
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className={`flex flex-col justify-between rounded-xl border p-6 sm:p-7 min-h-[350px] transition-colors duration-150 ${
                  isCenter
                    ? 'bg-sand text-night border-sand z-10'
                    : 'bg-raised text-fg border-line hover:border-edge'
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
                    <WinIcon type={item.iconType} active={isCenter} reduced={prefersReducedMotion} />
                  </div>

                  <motion.p
                    key={`${item.number}-${isCenter ? 'center' : 'side'}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className={`text-3xl sm:text-4xl font-bold tracking-[-0.02em] leading-none mb-2 ${
                      isCenter ? 'text-night' : 'text-sand'
                    }`}
                  >
                    {item.result}
                  </motion.p>

                  <h3 className={`text-xl font-semibold leading-snug mb-3 ${isCenter ? 'text-night' : 'text-fg'}`}>
                    {item.event}
                  </h3>

                  {isCenter && item.number === '01' ? (
                    <Dots806Canvas reduced={prefersReducedMotion} />
                  ) : (
                    <p className={`text-[1.0625rem] leading-[1.6] max-w-[65ch] ${isCenter ? 'text-night' : 'text-fg-2'}`}>
                      {item.description}
                    </p>
                  )}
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
                        onClick={() => setActiveIndex(index)}
                        className="btn btn-line text-[0.9375rem] cursor-pointer"
                      >
                        Show
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Mobile Swipeable Scroll-Snap Row */}
        <div className="flex lg:hidden overflow-x-auto snap-x snap-mandatory gap-4 pb-4">
          {WINS.map((item, idx) => {
            const isCenter = idx === activeIndex;
            return (
              <article
                key={item.number}
                className={`snap-center shrink-0 w-[86vw] sm:w-[70vw] flex flex-col justify-between rounded-xl border p-6 min-h-[340px] transition-colors duration-150 ${
                  isCenter ? 'bg-sand text-night border-sand' : 'bg-raised text-fg border-line'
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
                    <WinIcon type={item.iconType} active={isCenter} reduced={prefersReducedMotion} />
                  </div>

                  <p className={`text-3xl font-bold leading-none mb-2 ${isCenter ? 'text-night' : 'text-sand'}`}>
                    {item.result}
                  </p>
                  <h3 className={`text-xl font-semibold leading-snug mb-3 ${isCenter ? 'text-night' : 'text-fg'}`}>
                    {item.event}
                  </h3>
                  {isCenter && item.number === '01' ? (
                    <Dots806Canvas reduced={prefersReducedMotion} />
                  ) : (
                    <p className={`text-[1.0625rem] leading-[1.6] ${isCenter ? 'text-night' : 'text-fg-2'}`}>
                      {item.description}
                    </p>
                  )}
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

        {/* Desktop Carousel Controls with Animated Active Indicator */}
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
                  className="relative min-h-[44px] min-w-[32px] flex items-center justify-center cursor-pointer"
                >
                  {active ? (
                    <motion.span
                      layoutId="wins-active-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="block h-2 w-8 rounded-full bg-vermilion"
                    />
                  ) : (
                    <span className="block h-2 w-3 rounded-full bg-edge hover:bg-fg-2 transition-colors" />
                  )}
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
