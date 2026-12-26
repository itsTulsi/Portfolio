import React, { useEffect, useRef } from 'react';
import { SectionBackdrop } from './SectionBackdrop';
import srmAskImg from '../assets/marquee/01-srm-ask-mascot-chat.png';
import srmHuntImg from '../assets/marquee/02-srm-daily-campus-hunt-modal.png';
import srmPaletteImg from '../assets/marquee/03-srm-ctrl-k-command-palette.png';
import aegisJsonImg from '../assets/marquee/04-aegis-mcp-json-config-importer.png';
import aegisGraphImg from '../assets/marquee/05-aegis-capability-graph-explain.png';
import recallifyTracebackImg from '../assets/marquee/06-recallify-python-traceback-capture.png';
import recallifyFixImg from '../assets/marquee/07-recallify-ai-troubleshooting-fix.png';
import recallifyDiagramImg from '../assets/marquee/08-recallify-diagram-box-inspector.png';
import ecoscanGlobeImg from '../assets/marquee/09-ecoscan-globe-auth-card.png';
import qnoiseScopeImg from '../assets/marquee/10-qnoise-rotary-knob-oscilloscope.png';
import qnoiseCompareImg from '../assets/marquee/11-qnoise-rlc-vs-neural-comparator.png';
import qnoiseEsp32Img from '../assets/marquee/12-qnoise-esp32-hil-schematic.png';

interface MarqueeTile {
  src: string;
  label: string;
}

const MARQUEE_TILES: MarqueeTile[] = [
  { src: srmAskImg, label: 'Ask SRM AI assistant' },
  { src: srmHuntImg, label: 'Daily campus hunt' },
  { src: srmPaletteImg, label: 'Command palette' },
  { src: aegisJsonImg, label: 'Aegis MCP JSON audit' },
  { src: aegisGraphImg, label: 'Capability graph paths' },
  { src: recallifyTracebackImg, label: 'Traceback capture' },
  { src: recallifyFixImg, label: 'Hybrid AI troubleshooting' },
  { src: recallifyDiagramImg, label: 'Diagram equation inspector' },
  { src: ecoscanGlobeImg, label: 'EcoScan global telemetry' },
  { src: qnoiseScopeImg, label: 'Quantum noise oscilloscope' },
  { src: qnoiseCompareImg, label: 'RLC vs neural predictor' },
  { src: qnoiseEsp32Img, label: 'ESP32-S3 HIL schematic' },
];

const ROW_1_BASE = MARQUEE_TILES.slice(0, 6);
const ROW_2_BASE = MARQUEE_TILES.slice(6);

const ROW_1_ITEMS = [...ROW_1_BASE, ...ROW_1_BASE, ...ROW_1_BASE];
const ROW_2_ITEMS = [...ROW_2_BASE, ...ROW_2_BASE, ...ROW_2_BASE];

const MarqueeTileCard: React.FC<{ tile: MarqueeTile }> = ({ tile }) => (
  <figure className="w-[300px] sm:w-[380px] shrink-0 group">
    <div className="h-[195px] sm:h-[245px] rounded-xl overflow-hidden border border-line bg-raised">
      <img
        src={tile.src}
        alt={tile.label}
        width={380}
        height={245}
        loading="lazy"
        className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-focus-within:grayscale-0 transition-[filter] duration-150"
      />
    </div>
    <figcaption className="mt-2.5 text-[0.9375rem] font-medium text-fg-2 truncate">
      {tile.label}
    </figcaption>
  </figure>
);

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const applyPosition = () => {
      rafId = 0;
      if (!sectionRef.current || !row1Ref.current || !row2Ref.current) return;
      if (reducedMq.matches) {
        row1Ref.current.style.transform = 'translate3d(0px, 0px, 0px)';
        row2Ref.current.style.transform = 'translate3d(0px, 0px, 0px)';
        return;
      }

      const sectionTop = sectionRef.current.offsetTop;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.28;
      row1Ref.current.style.transform = `translate3d(${offset - 180}px, 0px, 0px)`;
      row2Ref.current.style.transform = `translate3d(${-(offset - 180)}px, 0px, 0px)`;
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(applyPosition);
    };

    applyPosition();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="highlights"
      aria-label="Project highlights"
      className="relative bg-surface border-b border-line pt-8 sm:pt-12 pb-12 sm:pb-16 overflow-hidden"
    >
      <SectionBackdrop variant="marquee" />
      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex justify-center overflow-hidden">
          <div ref={row1Ref} className="flex gap-4 shrink-0 will-change-transform">
            {ROW_1_ITEMS.map((tile, i) => (
              <MarqueeTileCard key={`r1-${i}`} tile={tile} />
            ))}
          </div>
        </div>

        <div className="flex justify-center overflow-hidden">
          <div ref={row2Ref} className="flex gap-4 shrink-0 will-change-transform">
            {ROW_2_ITEMS.map((tile, i) => (
              <MarqueeTileCard key={`r2-${i}`} tile={tile} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
