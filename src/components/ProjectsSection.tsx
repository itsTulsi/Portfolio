import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  AnimatePresence,
  PanInfo,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Layers,
  X,
} from 'lucide-react';
import { LiveProjectButton } from './LiveProjectButton';
import { useDialogA11y } from '../lib/useDialogA11y';
import { SectionBackdrop } from './SectionBackdrop';
import aegisAuditorImg from '../assets/projects/aegis-auditor.jpg';
import aegisTopologyImg from '../assets/projects/aegis-topology.jpg';
import aegisThreatImg from '../assets/projects/aegis-threat.png';
import aegisAgentsImg from '../assets/projects/aegis-agents.png';
import ecoscanMapImg from '../assets/projects/ecoscan-map.jpg';
import ecoscanAnalyticsImg from '../assets/projects/ecoscan-analytics.jpg';
import ecoscanLeaderboardImg from '../assets/projects/ecoscan-leaderboard.jpg';
import recallifyOverviewImg from '../assets/projects/recallify-overview.jpg';
import recallifyMemoriesImg from '../assets/projects/recallify-memories.jpg';
import recallifyAskImg from '../assets/projects/recallify-ask.jpg';
import recallifyExamImg from '../assets/projects/recallify-exam.jpg';
import qbitxSignalImg from '../assets/projects/qbitx-signal.jpg';
import qbitxDecoherenceImg from '../assets/projects/qbitx-decoherence.jpg';
import qbitxComparisonImg from '../assets/projects/qbitx-comparison.jpg';
import qbitxHardwareImg from '../assets/projects/qbitx-hardware.jpg';
import setlitOverviewImg from '../assets/projects/setlit-overview.png';
import setlitSimulatorImg from '../assets/projects/setlit-simulator.png';
import setlitFriendsImg from '../assets/projects/setlit-friends.png';
import setlitBudgetsImg from '../assets/projects/setlit-budgets.png';
import srmHeroImg from '../assets/projects/srm-redesign-hero.jpg';
import srmCampusImg from '../assets/projects/srm-redesign-3d-campus.jpg';
import srmPathImg from '../assets/projects/srm-redesign-path.jpg';

interface ProjectFrame {
  src: string;
  label: string;
  alt: string;
}

interface StageTheme {
  stageBg: string;
  headingText: string;
  bodyText: string;
  mutedText: string;
  progressFill: string;
  pillActive: string;
  pillIdle: string;
  tagClass: string;
  primaryBtn: string;
  secondaryBtn: string;
  linkTone: string;
  frameBorder: string;
}

interface ProjectItem {
  id: string;
  number: string;
  name: string;
  role?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  stageFrames: ProjectFrame[];
  frames: ProjectFrame[];
  theme: StageTheme;
}

const LIGHT_ACCENT_THEME: Omit<StageTheme, 'stageBg'> = {
  headingText: 'text-ink',
  bodyText: 'text-ink/80',
  mutedText: 'text-ink/65',
  progressFill: 'bg-vermilion',
  pillActive: 'bg-ink',
  pillIdle: 'bg-ink/35 hover:bg-ink/65',
  tagClass: 'border-ink/30 bg-ink/5 text-ink',
  primaryBtn: 'bg-ink text-sand hover:bg-vermilion hover:text-on-vermilion',
  secondaryBtn: 'border border-ink/40 text-ink hover:border-ink hover:bg-ink/10',
  linkTone: '!text-ink hover:!opacity-75',
  frameBorder: 'border-ink/40',
};

const DARK_STAGE_THEME: Omit<StageTheme, 'stageBg' | 'progressFill'> = {
  headingText: 'text-fg',
  bodyText: 'text-fg-2',
  mutedText: 'text-fg-3',
  pillActive: 'bg-vermilion',
  pillIdle: 'bg-fg-3/50 hover:bg-fg',
  tagClass: 'border-line bg-night/40 text-fg-2',
  primaryBtn: 'bg-vermilion text-on-vermilion hover:bg-vermilion-hover',
  secondaryBtn: 'border border-edge text-fg hover:border-fg hover:bg-night/40',
  linkTone: '',
  frameBorder: 'border-edge',
};

const PROJECTS: ProjectItem[] = [
  {
    id: 'aegis',
    number: '01',
    name: 'Aegis',
    role: 'Team project · 1st of 806',
    repoUrl: 'https://github.com/itsTulsi/aegis-mcp',
    summary:
      'AI agents collect permissions that are harmless alone and dangerous together. Aegis maps them as a graph, traces attack paths and suggests the fix.',
    highlights: [
      'Built an MCP security service with a TypeScript capability-graph engine that maps connected agent tools and surfaces risky permission combinations.',
      'Applied deterministic graph traversal to trace attack paths and generate explainable policy fixes that reduce excessive agent access.',
    ],
    stack: ['TypeScript', 'MCP', 'Capability graph', 'Deterministic traversal', 'Policy engine'],
    stageFrames: [
      {
        src: aegisAuditorImg,
        label: 'Permission auditor and risk score',
        alt: 'Aegis permission auditor dashboard showing risk score and tool warnings',
      },
      {
        src: aegisTopologyImg,
        label: 'Attack path through Gmail and Dropbox',
        alt: 'Capability graph tracing read and send permissions across connected MCP tools',
      },
    ],
    frames: [
      {
        src: aegisAuditorImg,
        label: 'Permission auditor and risk score',
        alt: 'Aegis permission auditor dashboard showing risk score and tool warnings',
      },
      {
        src: aegisTopologyImg,
        label: 'Attack path through Gmail and Dropbox',
        alt: 'Capability graph tracing read and send permissions across connected MCP tools',
      },
      {
        src: aegisThreatImg,
        label: 'Policy fix simulation for toxic permissions',
        alt: 'Recommended fix simulation reducing agent exfiltration risk',
      },
      {
        src: aegisAgentsImg,
        label: 'Multi-agent workspace overview',
        alt: 'Connected agent inventory with risk findings across integrations',
      },
    ],
    theme: {
      ...DARK_STAGE_THEME,
      stageBg: 'bg-plum',
      progressFill: 'bg-vermilion',
    },
  },
  {
    id: 'recallify',
    number: '02',
    name: 'Recallify',
    role: 'Solo project',
    repoUrl: 'https://github.com/itsTulsi/Recallify',
    liveUrl: 'https://recallify-virid.vercel.app',
    summary:
      'Screenshots, formulas and errors get saved and never found again. Recallify captures them offline and makes them searchable by meaning.',
    highlights: [
      'Built an offline-first knowledge capture platform spanning a Next.js web app, Chrome Manifest V3 extension and Electron desktop client with IndexedDB sync.',
      'Developed a hybrid AI pipeline combining Gemini, local Ollama inference and Tesseract OCR with PostgreSQL pgvector and full-text semantic search.',
    ],
    stack: ['Next.js', 'Chrome MV3', 'Electron', 'IndexedDB', 'Gemini & Ollama', 'pgvector'],
    stageFrames: [
      {
        src: recallifyOverviewImg,
        label: 'Visual study note and formula breakdown',
        alt: 'Recallify workspace explaining an inclined plane physics diagram',
      },
      {
        src: recallifyMemoriesImg,
        label: 'Captured memories and offline sync queue',
        alt: 'Recallify searchable memory library across screenshots and highlights',
      },
      {
        src: recallifyAskImg,
        label: 'Semantic query across captured context',
        alt: 'Ask Memories natural language search interface',
      },
    ],
    frames: [
      {
        src: recallifyOverviewImg,
        label: 'Visual study note and formula breakdown',
        alt: 'Recallify workspace explaining an inclined plane physics diagram',
      },
      {
        src: recallifyMemoriesImg,
        label: 'Captured memories and offline sync queue',
        alt: 'Recallify searchable memory library across screenshots and highlights',
      },
      {
        src: recallifyAskImg,
        label: 'Semantic query across captured context',
        alt: 'Ask Memories natural language search interface',
      },
      {
        src: recallifyExamImg,
        label: 'Spaced revision and exam mode cards',
        alt: 'Recallify active recall card review screen',
      },
    ],
    theme: {
      ...LIGHT_ACCENT_THEME,
      stageBg: 'bg-sand',
    },
  },
  {
    id: 'srm-redesign',
    number: '03',
    name: 'SRM Redesign',
    repoUrl: 'https://github.com/itsTulsi/SRM-Redesign',
    liveUrl: 'https://srm-redesign-one.vercel.app/',
    summary:
      'The university site is hard to explore for new students. This version adds a path builder and a playable 3D campus tour.',
    highlights: [
      'Designed an editorial landing page with achievement cards, multilingual controls and an entry point into a playable 3D mode.',
      'Built an interactive Pick Your Path onboarding flow tracking Build, Think, Connect and Grow progression alongside campus quests.',
      'Created a playable 3D SRM campus explorer with character movement, NPC dialogue and a live minimap.',
    ],
    stack: ['3D campus tour', 'Path builder', 'Minimap & quests', 'TypeScript'],
    stageFrames: [
      {
        src: srmHeroImg,
        label: 'Level Up at SRM editorial hero',
        alt: 'SRM Redesign hero interface',
      },
      {
        src: srmCampusImg,
        label: 'Playable 3D campus tour with minimap',
        alt: 'Third-person 3D SRM campus explorer showing character and minimap',
      },
      {
        src: srmPathImg,
        label: 'Pick Your Path onboarding builder',
        alt: 'Interactive student path builder interface',
      },
    ],
    frames: [
      {
        src: srmHeroImg,
        label: 'Level Up at SRM editorial hero',
        alt: 'SRM Redesign hero interface',
      },
      {
        src: srmCampusImg,
        label: 'Playable 3D campus tour with minimap',
        alt: 'Third-person 3D SRM campus explorer showing character and minimap',
      },
      {
        src: srmPathImg,
        label: 'Pick Your Path onboarding builder',
        alt: 'Interactive student path builder interface',
      },
    ],
    theme: {
      ...LIGHT_ACCENT_THEME,
      stageBg: 'bg-steel-card',
      primaryBtn: 'bg-ink text-steel-card hover:bg-vermilion hover:text-on-vermilion',
    },
  },
  {
    id: 'setl-it',
    number: '04',
    name: 'Setl-it',
    role: 'Solo project',
    repoUrl: 'https://github.com/itsTulsi/Setl-it',
    liveUrl: 'https://setl-it.vercel.app',
    summary:
      'Group expenses are awkward to split and slow to settle. Setl-it handles equal, exact and percentage splits and suggests settlements.',
    highlights: [
      'Built with a React 18, TypeScript, Vite, TanStack Query v5 and Server-Sent Events (SSE) frontend supporting group splitting, fairness simulation, friend discovery, budgets and CSV exports.',
      'Backed by Java 21, Spring Boot 3.4.5, Spring Security, Spring Data JPA, Flyway migrations and PostgreSQL 17 in Docker for live balance calculations.',
    ],
    stack: [
      'React 18',
      'TypeScript',
      'TanStack Query v5',
      'SSE',
      'Java 21',
      'Spring Boot 3.4.5',
      'PostgreSQL 17',
      'Docker',
    ],
    stageFrames: [
      {
        src: setlitOverviewImg,
        label: 'Group spend overview and settlement snapshot',
        alt: 'Setl-it workspace showing balances and settlement status',
      },
      {
        src: setlitSimulatorImg,
        label: 'Fairness simulator before updating split rules',
        alt: 'Setl-it fairness simulator comparing split methods and member shares',
      },
      {
        src: setlitBudgetsImg,
        label: 'Budget limits and spending insights',
        alt: 'Setl-it budget tracking and monthly insights dashboard',
      },
    ],
    frames: [
      {
        src: setlitOverviewImg,
        label: 'Group spend overview and settlement snapshot',
        alt: 'Setl-it workspace showing balances and settlement status',
      },
      {
        src: setlitSimulatorImg,
        label: 'Fairness simulator before updating split rules',
        alt: 'Setl-it fairness simulator comparing split methods and member shares',
      },
      {
        src: setlitFriendsImg,
        label: 'Friend discovery and QR invite profile',
        alt: 'Setl-it friends view with opaque profile QR code',
      },
      {
        src: setlitBudgetsImg,
        label: 'Budget limits and spending insights',
        alt: 'Setl-it budget tracking and monthly insights dashboard',
      },
    ],
    theme: {
      ...DARK_STAGE_THEME,
      stageBg: 'bg-raised',
      progressFill: 'bg-vermilion',
    },
  },
  {
    id: 'ecoscan',
    number: '05',
    name: 'EcoScan',
    role: 'Team project',
    repoUrl: 'https://github.com/itsTulsi/EcoScan',
    liveUrl: 'https://eco-scan-eight.vercel.app/',
    summary:
      'Reported waste is hard to verify and easy to fake. EcoScan maps reports live and checks before-and-after photos with vision models.',
    highlights: [
      'Built a real-time civic platform combining Leaflet mapping, WebSocket updates, a gamified leaderboard and a five-language interface.',
      'Added two Groq Vision workflows to verify before-and-after cleanup photos and cross-check reports against Street View for suspicious GPS activity.',
    ],
    stack: ['Leaflet', 'WebSockets', 'Groq Vision', 'Multi-language UI', 'Street View check'],
    stageFrames: [
      {
        src: ecoscanMapImg,
        label: 'Live Leaflet map of civic waste reports',
        alt: 'EcoScan interactive map displaying severity markers across regions',
      },
      {
        src: ecoscanAnalyticsImg,
        label: 'Groq Vision cleanup verification and metrics',
        alt: 'EcoScan analytics and vision verification screen',
      },
    ],
    frames: [
      {
        src: ecoscanMapImg,
        label: 'Live Leaflet map of civic waste reports',
        alt: 'EcoScan interactive map displaying severity markers across regions',
      },
      {
        src: ecoscanAnalyticsImg,
        label: 'Groq Vision cleanup verification and metrics',
        alt: 'EcoScan analytics and vision verification screen',
      },
      {
        src: ecoscanLeaderboardImg,
        label: 'Volunteer cleanup leaderboard',
        alt: 'EcoScan community rankings and volunteer impact points',
      },
    ],
    theme: {
      ...DARK_STAGE_THEME,
      stageBg: 'bg-surface',
      progressFill: 'bg-sand-fg',
    },
  },
  {
    id: 'qbitx',
    number: '06',
    name: 'QBitX',
    repoUrl: 'https://github.com/itsTulsi/QNoise_QBitX',
    liveUrl: 'https://q-noise-q-bit-x.vercel.app',
    summary:
      'Quantum noise is hard to picture. QBitX lets you add noise to a signal and compare an RLC filter with an LSTM predictor.',
    highlights: [
      'Built an interactive platform for visualizing quantum signals and exploring noise simulation and decoherence-mitigation workflows.',
      'Added real-time noise-injection controls, ESP32-S3 hardware-in-the-loop schematic inspection and RLC filter vs. LSTM predictor comparison.',
    ],
    stack: ['Signal visualization', 'Noise simulation', 'LSTM predictor', 'ESP32-S3'],
    stageFrames: [
      {
        src: qbitxSignalImg,
        label: 'Interactive quantum state waveform',
        alt: 'QBitX waveform visualization for quantum state signal',
      },
      {
        src: qbitxComparisonImg,
        label: 'RLC filter vs. LSTM neural predictor trace',
        alt: 'Side-by-side comparison between RLC filter and neural predictor',
      },
    ],
    frames: [
      {
        src: qbitxSignalImg,
        label: 'Interactive quantum state waveform',
        alt: 'QBitX waveform visualization for quantum state signal',
      },
      {
        src: qbitxDecoherenceImg,
        label: 'Real-time decoherence noise injection',
        alt: 'QBitX noise level control dial and noisy signal trace',
      },
      {
        src: qbitxComparisonImg,
        label: 'RLC filter vs. LSTM neural predictor trace',
        alt: 'Side-by-side comparison between RLC filter and neural predictor',
      },
      {
        src: qbitxHardwareImg,
        label: 'ESP32-S3 hardware-in-the-loop schematic',
        alt: 'ESP32-S3 hardware diagram for QBitX telemetry',
      },
    ],
    theme: {
      ...DARK_STAGE_THEME,
      stageBg: 'bg-night',
      progressFill: 'bg-vermilion',
    },
  },
];

function buildWavePoints(noiseLevel: number): string {
  const pts: string[] = [];
  const total = 56;
  const amp = 15;
  const jitterScale = (noiseLevel / 100) * 14;

  for (let i = 0; i <= total; i++) {
    const x = 6 + (i / total) * 248;
    const baseY = 28 + Math.sin((i / total) * Math.PI * 4) * amp;
    const hash = Math.sin(i * 12.9898 + noiseLevel * 0.37) * 43758.5453;
    const unitNoise = (hash - Math.floor(hash)) * 2 - 1;
    const y = Math.max(5, Math.min(51, baseY + unitNoise * jitterScale));
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export const ProjectsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);
  const [indexMode, setIndexMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Interactive widgets preserved cleanly inside the bottom-left dock
  const [aegisCut, setAegisCut] = useState(false);
  const [noise, setNoise] = useState(22);
  const sliderId = `stage-noise-${useId().replace(/:/g, '')}`;

  const sectionRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  useDialogA11y(Boolean(selectedProject), () => setSelectedProject(null), dialogRef);

  // Subtle 3D cursor tilt on the active warped card
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 200, damping: 24 });
  const tiltY = useSpring(rawTiltY, { stiffness: 200, damping: 24 });

  const total = PROJECTS.length;
  const activeProject = PROJECTS[activeIndex];
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const prevProject = PROJECTS[prevIndex];
  const nextProject = PROJECTS[nextIndex];

  const activeStageFrames = activeProject.stageFrames;
  const safeFrameIndex = frameIndex % activeStageFrames.length;
  const activeFrame = activeStageFrames[safeFrameIndex];

  const qbitxPoints = useMemo(() => buildWavePoints(noise), [noise]);

  const selectProjectIndex = (idx: number) => {
    setActiveIndex((idx + total) % total);
    setFrameIndex(0);
  };

  // Support deep links (#project-aegis .. #project-qbitx) from Skills, Experience, and Ctrl+K
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (!hash.startsWith('#project-')) return;
      const targetId = hash.replace('#project-', '');
      const idx = PROJECTS.findIndex((p) => p.id === targetId);
      if (idx >= 0) {
        setActiveIndex(idx);
        setFrameIndex(0);
        setIndexMode(false);
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);

    const onAnchorClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      const anchor = e.target.closest('a[href^="#project-"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      const targetId = href.replace('#project-', '');
      const idx = PROJECTS.findIndex((p) => p.id === targetId);
      if (idx >= 0) {
        setActiveIndex(idx);
        setFrameIndex(0);
        setIndexMode(false);
      }
    };

    document.addEventListener('click', onAnchorClick);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      document.removeEventListener('click', onAnchorClick);
    };
  }, []);

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      selectProjectIndex(nextIndex);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      selectProjectIndex(prevIndex);
    }
  };

  const handleStackDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y < -42 || info.velocity.y < -280) {
      selectProjectIndex(nextIndex);
    } else if (info.offset.y > 42 || info.velocity.y > 280) {
      selectProjectIndex(prevIndex);
    }
  };

  const effectiveTheme = indexMode
    ? {
        ...DARK_STAGE_THEME,
        stageBg: 'bg-night',
        progressFill: 'bg-vermilion',
      }
    : activeProject.theme;

  const progressPct = ((activeIndex + 1) / total) * 100;

  return (
    <section
      id="projects"
      ref={sectionRef}
      tabIndex={-1}
      onKeyDown={handleStageKeyDown}
      aria-label="Featured projects showcase"
      className={`relative border-b border-line transition-colors duration-500 overflow-hidden ${effectiveTheme.stageBg}`}
    >
      <SectionBackdrop
        variant="projects"
        lightSurface={effectiveTheme.headingText.includes('text-ink')}
      />
      {/* Target anchor spans so existing #project-* links work cleanly */}
      {PROJECTS.map((p) => (
        <span key={p.id} id={`project-${p.id}`} className="sr-only" aria-hidden="true" />
      ))}

      {/* Left Vertical Edge Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-1.5 bg-line/40 z-20"
      >
        <motion.div
          className={`w-full ${effectiveTheme.progressFill} transition-colors duration-500`}
          animate={{ height: `${progressPct}%` }}
          transition={
            prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 26 }
          }
        />
      </div>

      <div className="relative z-10 max-w-page mx-auto px-[clamp(22px,5vw,64px)] py-[clamp(64px,7vw,108px)] min-h-[700px] lg:min-h-[760px] flex flex-col justify-between">
        {/* Top Stage Header */}
        <div
          className={`flex flex-wrap items-center justify-between gap-4 pb-6 transition-opacity duration-200 ${
            indexMode ? 'lg:opacity-20' : 'opacity-100'
          }`}
        >
          <div className="flex items-center gap-3">
            <h2 className={`text-2xl sm:text-3xl font-bold tracking-[-0.02em] ${effectiveTheme.headingText}`}>
              Projects
            </h2>
            <span className={`text-[0.9375rem] font-medium ${effectiveTheme.mutedText}`}>
              {activeProject.number} / {String(total).padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => selectProjectIndex(prevIndex)}
              aria-label="Previous project"
              className={`min-h-[44px] min-w-[44px] rounded-md inline-flex items-center justify-center transition-colors cursor-pointer ${effectiveTheme.secondaryBtn}`}
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => selectProjectIndex(nextIndex)}
              aria-label="Next project"
              className={`min-h-[44px] min-w-[44px] rounded-md inline-flex items-center justify-center transition-colors cursor-pointer ${effectiveTheme.secondaryBtn}`}
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-pressed={indexMode}
              onClick={() => setIndexMode((prev) => !prev)}
              className={`min-h-[44px] rounded-md px-3 inline-flex items-center gap-1.5 text-[0.875rem] font-medium transition-colors cursor-pointer ${effectiveTheme.secondaryBtn}`}
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>{indexMode ? 'Close index' : 'Index'}</span>
            </button>
          </div>
        </div>

        {/* Main 3-Zone Showcase Stage */}
        <div className="relative grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)_auto] gap-8 lg:gap-10 items-center my-auto">
          {/* LEFT COLUMN: Details, Action Links, and Interactive Mini-Dock */}
          <div
            className={`flex flex-col justify-between gap-7 transition-all duration-300 ${
              indexMode ? 'lg:opacity-15 lg:pointer-events-none' : 'opacity-100'
            }`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
                className="space-y-4"
              >
                <p className={`text-[0.9375rem] font-medium ${effectiveTheme.mutedText}`}>
                  {activeProject.role
                    ? `${activeProject.number} · ${activeProject.role}`
                    : activeProject.number}
                </p>

                <h3
                  className={`font-bold leading-[0.98] tracking-[-0.03em] ${effectiveTheme.headingText}`}
                  style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.75rem)' }}
                >
                  {activeProject.name}
                </h3>

                <p className={`text-[1.0625rem] sm:text-[1.125rem] leading-[1.58] max-w-[48ch] ${effectiveTheme.bodyText}`}>
                  {activeProject.summary}
                </p>

                {/* Concise Stack Tags */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {activeProject.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-md border px-2.5 py-1 text-[0.8125rem] font-medium ${effectiveTheme.tagClass}`}
                    >
                      {tech}
                    </span>
                  ))}
                  {activeProject.stack.length > 4 && (
                    <span className={`rounded-md border px-2.5 py-1 text-[0.8125rem] ${effectiveTheme.tagClass}`}>
                      +{activeProject.stack.length - 4} more
                    </span>
                  )}
                </div>

                {/* Action Links & Case Study Trigger */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(activeProject)}
                    className={`btn text-[0.9375rem] cursor-pointer ${effectiveTheme.primaryBtn}`}
                  >
                    <span>Open case study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {activeProject.repoUrl && (
                    <LiveProjectButton
                      label="Code"
                      href={activeProject.repoUrl}
                      className={effectiveTheme.linkTone}
                    />
                  )}
                  {activeProject.liveUrl && (
                    <LiveProjectButton
                      label="Live demo"
                      href={activeProject.liveUrl}
                      className={effectiveTheme.linkTone}
                    />
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom-Left Interactive Preview / Widget Dock (mirrors Robin Noguier's framed dock) */}
            <div className="max-w-[320px] w-full">
              {activeProject.id === 'aegis' ? (
                <div
                  data-mascot-zone="aegis-poster"
                  className="rounded-xl border-2 border-vermilion bg-night p-3.5 text-fg space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[0.75rem] font-semibold uppercase tracking-wider text-sand-fg">
                      Live policy test
                    </span>
                    <span className="text-[0.75rem] text-fg-3">
                      {aegisCut ? 'Blocked' : 'Leak active'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[0.875rem] font-medium text-fg">
                      {aegisCut ? 'External send blocked.' : 'Gmail + Dropbox linked.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setAegisCut((prev) => !prev)}
                      className="shrink-0 rounded-md bg-vermilion px-3 min-h-[36px] text-[0.8125rem] font-semibold text-on-vermilion hover:bg-vermilion-hover transition-colors cursor-pointer"
                    >
                      {aegisCut ? 'Undo' : 'Cut link'}
                    </button>
                  </div>
                </div>
              ) : activeProject.id === 'qbitx' ? (
                <div className="rounded-xl border-2 border-sand-fg bg-surface p-3.5 text-fg space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor={sliderId} className="text-[0.75rem] font-semibold uppercase tracking-wider text-sand-fg">
                      Inject noise
                    </label>
                    <span className="text-[0.8125rem] font-medium text-fg tabular-nums">{noise}%</span>
                  </div>
                  <svg viewBox="0 0 260 56" className="w-full h-[46px] block" aria-hidden="true">
                    <line x1="6" y1="28" x2="254" y2="28" className="stroke-line" strokeWidth="1" />
                    <polyline
                      points={qbitxPoints}
                      fill="none"
                      className="stroke-vermilion"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <input
                    id={sliderId}
                    type="range"
                    min={0}
                    max={100}
                    value={noise}
                    onChange={(e) => setNoise(Number(e.target.value))}
                    className="w-full accent-vermilion cursor-pointer"
                  />
                </div>
              ) : (
                <div className={`rounded-xl border-2 ${effectiveTheme.frameBorder} bg-night/90 p-2.5 space-y-2`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[0.75rem] font-medium text-fg-2 truncate">
                      {activeFrame.label}
                    </span>
                    <span className="text-[0.75rem] text-fg-3 shrink-0 tabular-nums">
                      {safeFrameIndex + 1}/{activeStageFrames.length}
                    </span>
                  </div>
                  <div className="flex gap-1.5">
                    {activeStageFrames.map((frame, fIdx) => (
                      <button
                        key={frame.label}
                        type="button"
                        onClick={() => setFrameIndex(fIdx)}
                        aria-label={`Show ${frame.label}`}
                        aria-pressed={fIdx === safeFrameIndex}
                        className={`flex-1 h-12 rounded-md overflow-hidden border transition-all cursor-pointer ${
                          fIdx === safeFrameIndex
                            ? 'border-vermilion opacity-100 scale-[1.02]'
                            : 'border-line opacity-60 hover:opacity-95'
                        }`}
                      >
                        <img
                          src={frame.src}
                          alt=""
                          width={120}
                          height={48}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* CENTER/RIGHT COLUMN: Perspective-Warped Vertical Card Stack */}
          <div
            className={`relative h-[380px] sm:h-[460px] lg:h-[540px] flex items-center justify-center transition-transform duration-300 ${
              indexMode ? 'lg:-translate-x-28' : 'translate-x-0'
            }`}
          >
            {/* Previous Project Card (Peeking above in grayscale & tilted 3D) */}
            <motion.button
              type="button"
              onClick={() => selectProjectIndex(prevIndex)}
              aria-label={`Previous project: ${prevProject.name}`}
              animate={
                prefersReducedMotion
                  ? { y: -175, scale: 0.78, opacity: 0.45 }
                  : {
                      y: indexMode ? -210 : -205,
                      scale: 0.78,
                      rotateX: indexMode ? 18 : 22,
                      rotateY: indexMode ? 0 : -12,
                      skewY: indexMode ? 0 : -3,
                      opacity: 0.52,
                    }
              }
              transition={{ type: 'spring', stiffness: 200, damping: 26 }}
              style={{ transformPerspective: 1050 }}
              className="hidden sm:block absolute w-[82%] max-w-[460px] aspect-[16/10] rounded-xl overflow-hidden border border-line/60 grayscale hover:grayscale-0 hover:opacity-80 transition-[filter,opacity] duration-200 cursor-pointer z-0"
            >
              <img
                src={prevProject.stageFrames[0].src}
                alt={prevProject.stageFrames[0].alt}
                width={460}
                height={288}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </motion.button>

            {/* Active Center Card (Full Color, Draggable Vertically, Pointer-Tilted Warped Silhouette) */}
            <motion.div
              key={activeProject.id}
              drag={prefersReducedMotion ? false : 'y'}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.22}
              onDragEnd={handleStackDragEnd}
              onPointerMove={(e) => {
                if (prefersReducedMotion) return;
                const r = e.currentTarget.getBoundingClientRect();
                const nx = (e.clientX - r.left) / r.width - 0.5;
                const ny = (e.clientY - r.top) / r.height - 0.5;
                rawTiltX.set(-ny * 9);
                rawTiltY.set(nx * 10);
              }}
              onPointerLeave={() => {
                rawTiltX.set(0);
                rawTiltY.set(0);
              }}
              initial={prefersReducedMotion ? false : { opacity: 0.5, scale: 0.92, y: 28 }}
              animate={{
                opacity: 1,
                scale: indexMode ? 0.94 : 1,
                y: 0,
                rotateY: indexMode ? 0 : -8,
                skewY: indexMode ? 0 : -2,
              }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      transformPerspective: 1100,
                      rotateX: tiltX,
                      rotateY: tiltY,
                    }
              }
              className="relative z-10 w-full max-w-[540px] aspect-[16/10] rounded-xl overflow-hidden border-2 border-edge bg-night cursor-grab active:cursor-grabbing"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(activeProject)}
                aria-label={`Open ${activeProject.name} case study`}
                className="block w-full h-full text-left cursor-pointer focus:outline-none"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${activeProject.id}-${activeFrame.label}`}
                    src={activeFrame.src}
                    alt={activeFrame.alt}
                    width={540}
                    height={338}
                    initial={prefersReducedMotion ? false : { opacity: 0.35, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0.35 }}
                    transition={{ duration: 0.2 }}
                    className="w-full h-full object-contain bg-night select-none pointer-events-none"
                  />
                </AnimatePresence>
              </button>

              {/* Bottom-Right Shot Cycle Pill inside Active Card */}
              <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-md border border-line bg-night/90 px-2 py-1 text-[0.75rem] text-fg">
                <button
                  type="button"
                  aria-label="Previous project visual"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFrameIndex((prev) => (prev - 1 + activeStageFrames.length) % activeStageFrames.length);
                  }}
                  className="p-1 text-fg-2 hover:text-fg cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="px-1 tabular-nums text-fg-2">
                  {safeFrameIndex + 1} / {activeStageFrames.length}
                </span>
                <button
                  type="button"
                  aria-label="Next project visual"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFrameIndex((prev) => (prev + 1) % activeStageFrames.length);
                  }}
                  className="p-1 text-fg-2 hover:text-fg cursor-pointer"
                >
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            {/* Next Project Card (Peeking below in grayscale & tilted 3D) */}
            <motion.button
              type="button"
              onClick={() => selectProjectIndex(nextIndex)}
              aria-label={`Next project: ${nextProject.name}`}
              animate={
                prefersReducedMotion
                  ? { y: 175, scale: 0.78, opacity: 0.45 }
                  : {
                      y: indexMode ? 210 : 205,
                      scale: 0.78,
                      rotateX: indexMode ? -18 : -22,
                      rotateY: indexMode ? 0 : -12,
                      skewY: indexMode ? 0 : 3,
                      opacity: 0.52,
                    }
              }
              transition={{ type: 'spring', stiffness: 200, damping: 26 }}
              style={{ transformPerspective: 1050 }}
              className="hidden sm:block absolute w-[82%] max-w-[460px] aspect-[16/10] rounded-xl overflow-hidden border border-line/60 grayscale hover:grayscale-0 hover:opacity-80 transition-[filter,opacity] duration-200 cursor-pointer z-0"
            >
              <img
                src={nextProject.stageFrames[0].src}
                alt={nextProject.stageFrames[0].alt}
                width={460}
                height={288}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </motion.button>
          </div>

          {/* FAR-RIGHT INDEX PILL RAIL (Hovering transforms into Index Switcher) */}
          <div
            onMouseEnter={() => setIndexMode(true)}
            onMouseLeave={() => setIndexMode(false)}
            className="flex lg:flex-col items-center lg:items-end justify-center gap-2 z-20"
            role="tablist"
            aria-label="Project index switcher"
          >
            {PROJECTS.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Select ${project.name}`}
                  onMouseEnter={() => selectProjectIndex(idx)}
                  onClick={() => {
                    selectProjectIndex(idx);
                    setIndexMode(false);
                  }}
                  className="group flex items-center gap-3 min-h-[36px] px-1 cursor-pointer"
                >
                  <span
                    className={`hidden lg:inline-block text-[0.75rem] font-semibold tracking-wider uppercase transition-all duration-200 ${
                      indexMode
                        ? isActive
                          ? 'opacity-100 translate-x-0 text-vermilion'
                          : 'opacity-80 translate-x-0 text-fg-2 group-hover:text-fg'
                        : 'opacity-0 translate-x-2 pointer-events-none'
                    }`}
                  >
                    {project.name}
                  </span>

                  <span
                    className={`block rounded-full transition-all duration-200 ${
                      isActive
                        ? `w-6 h-2.5 lg:w-2.5 lg:h-7 ${effectiveTheme.pillActive}`
                        : `w-2.5 h-2.5 lg:w-2 lg:h-4 ${effectiveTheme.pillIdle}`
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Hint Strip */}
        <div
          className={`flex flex-wrap items-center justify-between gap-4 pt-6 text-[0.875rem] transition-opacity duration-200 ${
            indexMode ? 'lg:opacity-20' : 'opacity-100'
          } ${effectiveTheme.mutedText}`}
        >
          <span>Drag card up or down, hover right pills for index, or click card for full case study.</span>
          <span className="hidden sm:inline">Arrow keys ↑ / ↓ supported</span>
        </div>
      </div>

      {/* Project Detail Dialog */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-night/85 p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              tabIndex={-1}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative w-full max-w-4xl rounded-xl border border-line bg-raised p-6 sm:p-8 text-fg max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute right-5 top-5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-edge text-fg hover:border-fg hover:bg-surface transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-[0.9375rem] font-medium text-fg-3 mb-1 pr-12">
                {selectedProject.role ? `${selectedProject.number} · ${selectedProject.role}` : selectedProject.number}
              </p>
              <h3 id="project-dialog-title" className="text-3xl sm:text-4xl font-bold text-fg mb-4 pr-12">
                {selectedProject.name}
              </h3>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.stack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="space-y-2.5 mb-6 text-base text-fg-2 leading-[1.6] max-w-[70ch] list-disc pl-5">
                {selectedProject.highlights.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {selectedProject.frames.map((frame) => (
                  <figure
                    key={frame.label}
                    className="rounded-xl border border-line bg-surface p-3"
                  >
                    <img
                      src={frame.src}
                      alt={frame.alt}
                      width={420}
                      height={220}
                      loading="lazy"
                      className="w-full h-48 object-contain rounded-lg"
                    />
                    <figcaption className="mt-2 text-[0.9375rem] text-fg-2">
                      {frame.label}
                    </figcaption>
                  </figure>
                ))}
              </div>

              {(selectedProject.repoUrl || selectedProject.liveUrl) && (
                <div className="flex flex-wrap justify-end gap-5">
                  {selectedProject.repoUrl && (
                    <LiveProjectButton label="Code" href={selectedProject.repoUrl} />
                  )}
                  {selectedProject.liveUrl && (
                    <LiveProjectButton label="Live demo" href={selectedProject.liveUrl} />
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
