import React, { useId, useMemo, useState } from 'react';

interface ProjectPosterProps {
  projectId: string;
}

function buildWavePoints(noiseLevel: number): string {
  const pts: string[] = [];
  const total = 72;
  const amp = 28;
  const jitterScale = (noiseLevel / 100) * 26;

  for (let i = 0; i <= total; i++) {
    const x = 10 + (i / total) * 340;
    const baseY = 58 + Math.sin((i / total) * Math.PI * 4) * amp;
    // Deterministic high-frequency perturbation computed only on slider change
    const hash = Math.sin(i * 12.9898 + noiseLevel * 0.37) * 43758.5453;
    const unitNoise = (hash - Math.floor(hash)) * 2 - 1;
    const y = Math.max(8, Math.min(108, baseY + unitNoise * jitterScale));
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export const ProjectPoster: React.FC<ProjectPosterProps> = ({ projectId }) => {
  const [aegisCut, setAegisCut] = useState(false);
  const [noise, setNoise] = useState(18);
  const sliderId = `noise-slider-${useId().replace(/:/g, '')}`;

  const qbitxPoints = useMemo(() => buildWavePoints(noise), [noise]);

  const baseFrame =
    'relative h-[280px] sm:h-[340px] md:h-[380px] w-[88vw] sm:w-[650px] md:w-[754px] shrink-0 rounded-xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden';
  const headlineStyle: React.CSSProperties = {
    fontSize: 'clamp(2rem, 3.6vw, 3.25rem)',
    fontWeight: 700,
    fontStretch: '112%',
    lineHeight: 1.06,
    letterSpacing: '-0.02em',
  };

  if (projectId === 'aegis') {
    return (
      <div
        data-mascot-zone="aegis-poster"
        className={`${baseFrame} bg-plum text-fg border border-line`}
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 flex-1">
          <h4 className="text-fg max-w-[16ch]" style={headlineStyle}>
            {aegisCut ? 'Leak closed.' : 'Two safe tools. One big leak.'}
          </h4>

          <svg
            viewBox="0 0 320 170"
            className="w-full max-w-[260px] sm:max-w-[300px] h-[130px] sm:h-[160px] shrink-0 self-center"
            aria-hidden="true"
          >
            {/* Agent Box */}
            <rect x="10" y="60" width="64" height="48" rx="6" className="fill-raised stroke-fg-2" strokeWidth="2" />
            <circle cx="42" cy="84" r="7" className="fill-sand" />

            {/* Two Tool Boxes */}
            <rect x="122" y="18" width="76" height="44" rx="6" className="fill-raised stroke-fg-2" strokeWidth="2" />
            <rect x="134" y="34" width="52" height="6" rx="2" className="fill-fg-2" />
            <rect x="122" y="106" width="76" height="44" rx="6" className="fill-raised stroke-fg-2" strokeWidth="2" />
            <rect x="134" y="124" width="52" height="6" rx="2" className="fill-fg-2" />

            {/* Outside Target Box */}
            <rect x="244" y="60" width="66" height="48" rx="6" className="fill-night stroke-fg-2" strokeWidth="2" />
            <circle cx="277" cy="84" r="9" className={aegisCut ? 'fill-fg-3' : 'fill-vermilion'} />

            {/* Safe Tool Connectors */}
            <line x1="74" y1="78" x2="122" y2="40" className="stroke-fg-2" strokeWidth="2.5" />
            <line x1="74" y1="90" x2="122" y2="128" className="stroke-fg-2" strokeWidth="2.5" />

            {/* Exfiltration Path Line */}
            <line
              x1="198"
              y1="40"
              x2="244"
              y2="76"
              className={aegisCut ? 'stroke-fg-3' : 'stroke-vermilion'}
              strokeWidth="3.5"
              strokeDasharray={aegisCut ? '6 6' : undefined}
            />
            <line
              x1="198"
              y1="128"
              x2="244"
              y2="92"
              className={aegisCut ? 'stroke-fg-3' : 'stroke-vermilion'}
              strokeWidth="3.5"
              strokeDasharray={aegisCut ? '6 6' : undefined}
            />
          </svg>
        </div>

        <div className="flex items-center justify-between gap-4 pt-2">
          <button
            type="button"
            onClick={() => setAegisCut((prev) => !prev)}
            className="btn bg-vermilion text-night hover:bg-vermilion-hover text-[0.9375rem] cursor-pointer"
          >
            {aegisCut ? 'Undo' : 'Cut the link'}
          </button>
          <span className="text-[0.9375rem] text-fg-2">
            {aegisCut ? 'External send blocked' : 'Combined exfiltration risk'}
          </span>
        </div>
      </div>
    );
  }

  if (projectId === 'recallify') {
    return (
      <div className={`${baseFrame} bg-sand text-night`}>
        <h4 className="text-night max-w-[16ch]" style={headlineStyle}>
          You saved it. Now find it.
        </h4>

        <div className="flex items-end justify-end">
          <svg
            viewBox="0 0 360 170"
            className="w-full max-w-[340px] h-[140px] sm:h-[165px]"
            aria-hidden="true"
          >
            {/* Tilted Pile of Saved Notes */}
            <rect
              x="28"
              y="48"
              width="92"
              height="104"
              rx="6"
              transform="rotate(-10 74 100)"
              className="fill-plum stroke-night"
              strokeWidth="2.2"
            />
            <rect
              x="54"
              y="42"
              width="92"
              height="104"
              rx="6"
              transform="rotate(6 100 94)"
              className="fill-steel stroke-night"
              strokeWidth="2.2"
            />
            <rect
              x="74"
              y="50"
              width="92"
              height="104"
              rx="6"
              transform="rotate(-3 120 102)"
              className="fill-sand stroke-night"
              strokeWidth="2.2"
            />

            {/* Pulled Match Card */}
            <rect x="228" y="64" width="112" height="92" rx="6" className="fill-night stroke-night" strokeWidth="2.2" />
            <rect x="244" y="84" width="80" height="8" rx="2" className="fill-sand" />
            <rect x="244" y="104" width="60" height="8" rx="2" className="fill-fg-2" />
            <circle cx="314" cy="134" r="7" className="fill-vermilion" />

            {/* Search Bar */}
            <rect x="196" y="14" width="146" height="32" rx="6" className="fill-night stroke-night" strokeWidth="2" />
            <circle cx="216" cy="30" r="6" fill="none" className="stroke-vermilion" strokeWidth="2.2" />
            <line x1="220" y1="34" x2="225" y2="39" className="stroke-vermilion" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="236" y1="30" x2="320" y2="30" className="stroke-fg-2" strokeWidth="3" strokeLinecap="round" />

            {/* Connector from search bar to pulled card */}
            <line x1="284" y1="46" x2="284" y2="64" className="stroke-night" strokeWidth="2.5" />
          </svg>
        </div>
      </div>
    );
  }

  if (projectId === 'srm-redesign') {
    return (
      <div className={`${baseFrame} bg-plum text-fg border border-line`}>
        <h4 className="text-fg max-w-[16ch]" style={headlineStyle}>
          Walk the campus in 3D.
        </h4>

        <div className="flex items-end justify-end">
          <svg
            viewBox="0 0 360 170"
            className="w-full max-w-[340px] h-[140px] sm:h-[165px]"
            aria-hidden="true"
          >
            {/* Isometric campus quad base */}
            <polygon
              points="180,26 324,84 180,142 36,84"
              className="fill-raised stroke-fg-2"
              strokeWidth="2"
            />
            <polygon
              points="180,44 288,84 180,124 72,84"
              className="fill-surface stroke-line"
              strokeWidth="1.5"
            />

            {/* Winding quest route */}
            <polyline
              points="96,94 148,70 206,98 258,72"
              fill="none"
              className="stroke-vermilion"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="6 6"
            />

            {/* Campus nodes */}
            <circle cx="96" cy="94" r="8" className="fill-sand stroke-night" strokeWidth="2" />
            <circle cx="148" cy="70" r="8" className="fill-steel stroke-night" strokeWidth="2" />
            <circle cx="206" cy="98" r="8" className="fill-sand stroke-night" strokeWidth="2" />
            <circle cx="258" cy="72" r="10" className="fill-vermilion stroke-night" strokeWidth="2.5" />

            {/* Corner minimap badge */}
            <rect x="278" y="16" width="66" height="44" rx="6" className="fill-night stroke-fg-2" strokeWidth="1.8" />
            <line x1="290" y1="30" x2="332" y2="30" className="stroke-sand" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="290" y1="42" x2="320" y2="42" className="stroke-fg-2" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="332" cy="46" r="4" className="fill-vermilion" />
          </svg>
        </div>
      </div>
    );
  }

  if (projectId === 'setl-it') {
    return (
      <div className={`${baseFrame} bg-raised text-fg border border-line`}>
        <h4 className="text-fg max-w-[16ch]" style={headlineStyle}>
          So, who owes whom?
        </h4>

        <div className="flex items-end justify-end">
          <svg
            viewBox="0 0 360 170"
            className="w-full max-w-[340px] h-[140px] sm:h-[165px]"
            aria-hidden="true"
          >
            {/* Three Circles */}
            <circle cx="56" cy="48" r="24" className="fill-surface stroke-fg-2" strokeWidth="2.2" />
            <circle cx="180" cy="48" r="24" className="fill-surface stroke-fg-2" strokeWidth="2.2" />
            <circle cx="304" cy="48" r="24" className="fill-surface stroke-fg-2" strokeWidth="2.2" />

            {/* Crossed Group Debts */}
            <line x1="84" y1="42" x2="152" y2="42" className="stroke-fg-3" strokeWidth="2" strokeDasharray="5 5" />
            <line x1="208" y1="42" x2="276" y2="42" className="stroke-fg-3" strokeWidth="2" strokeDasharray="5 5" />
            <line x1="78" y1="62" x2="282" y2="62" className="stroke-fg-3" strokeWidth="2" strokeDasharray="5 5" />

            {/* Collapse Vertical Guides */}
            <line x1="56" y1="80" x2="56" y2="112" className="stroke-fg-3" strokeWidth="2" />
            <line x1="304" y1="80" x2="304" y2="112" className="stroke-fg-3" strokeWidth="2" />

            {/* Single Clean Settlement Line */}
            <line x1="68" y1="128" x2="284" y2="128" className="stroke-vermilion" strokeWidth="4" strokeLinecap="round" />
            <polyline points="274,118 288,128 274,138" fill="none" className="stroke-vermilion" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="56" cy="128" r="10" className="fill-sand" />
            <circle cx="304" cy="128" r="10" className="fill-vermilion" />
          </svg>
        </div>
      </div>
    );
  }

  if (projectId === 'ecoscan') {
    return (
      <div className={`${baseFrame} bg-steel text-night`}>
        <h4 className="text-night max-w-[16ch]" style={headlineStyle}>
          Was it really cleaned?
        </h4>

        <div className="flex items-end justify-end">
          <svg
            viewBox="0 0 360 170"
            className="w-full max-w-[340px] h-[140px] sm:h-[165px]"
            aria-hidden="true"
          >
            {/* Ground Horizon */}
            <line x1="20" y1="146" x2="340" y2="146" className="stroke-night" strokeWidth="2.5" strokeLinecap="round" />

            {/* Pin 1: Verified Tick */}
            <line x1="112" y1="92" x2="112" y2="146" className="stroke-night" strokeWidth="3" />
            <circle cx="112" cy="64" r="34" className="fill-sand stroke-night" strokeWidth="2.5" />
            <polyline
              points="96,64 108,76 130,52"
              fill="none"
              className="stroke-night"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Pin 2: Question Mark */}
            <line x1="248" y1="92" x2="248" y2="146" className="stroke-night" strokeWidth="3" />
            <circle cx="248" cy="64" r="34" className="fill-night stroke-night" strokeWidth="2.5" />
            <circle cx="248" cy="80" r="3" className="fill-vermilion" />
            <rect x="245" y="64" width="6" height="9" rx="2" className="fill-sand" />
            <circle cx="248" cy="52" r="9" fill="none" className="stroke-sand" strokeWidth="3.5" />
            <rect x="237" y="54" width="10" height="8" className="fill-night" />
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className={`${baseFrame} bg-night text-fg border border-line`}>
      <h4 className="text-fg max-w-[16ch]" style={headlineStyle}>
        Drag the noise up.
      </h4>

      <svg
        viewBox="0 0 360 116"
        className="w-full h-[110px] sm:h-[126px] my-1"
        aria-hidden="true"
      >
        <line x1="10" y1="58" x2="350" y2="58" className="stroke-line" strokeWidth="1.5" />
        <polyline
          points={qbitxPoints}
          fill="none"
          className="stroke-sand"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="flex flex-wrap items-center gap-4">
        <label htmlFor={sliderId} className="text-[0.9375rem] font-medium text-fg">
          Noise
        </label>
        <input
          id={sliderId}
          type="range"
          min={0}
          max={100}
          value={noise}
          onChange={(e) => setNoise(Number(e.target.value))}
          className="w-44 sm:w-56 min-h-[44px] accent-vermilion cursor-pointer"
        />
        <span className="text-[0.9375rem] text-fg-2 tabular-nums">{noise}%</span>
      </div>
    </div>
  );
};
