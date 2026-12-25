import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';
import { ProjectPoster } from './ProjectPoster';
import { useDialogA11y } from '../lib/useDialogA11y';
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

interface ProjectItem {
  id: string;
  number: string;
  name: string;
  role?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  pinned: boolean;
  isWinner?: boolean;
  repoUrl?: string;
  liveUrl?: string;
  frames: ProjectFrame[];
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'aegis',
    number: '01',
    name: 'Aegis',
    role: 'Team project',
    pinned: true,
    isWinner: true,
    repoUrl: 'https://github.com/itsTulsi/aegis-mcp',
    summary:
      'AI agents collect permissions that are harmless alone and dangerous together. Aegis maps them as a graph, traces attack paths and suggests the fix.',
    highlights: [
      'Built an MCP security service with a TypeScript capability-graph engine that maps connected agent tools and surfaces risky permission combinations.',
      'Applied deterministic graph traversal to trace attack paths and generate explainable policy fixes that reduce excessive agent access.',
    ],
    stack: ['TypeScript', 'MCP', 'Capability graph', 'Deterministic traversal', 'Policy engine'],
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
  },
  {
    id: 'recallify',
    number: '02',
    name: 'Recallify',
    role: 'Solo project',
    pinned: true,
    repoUrl: 'https://github.com/itsTulsi/Recallify',
    liveUrl: 'https://recallify-virid.vercel.app',
    summary:
      'Screenshots, formulas and errors get saved and never found again. Recallify captures them offline and makes them searchable by meaning.',
    highlights: [
      'Built an offline-first knowledge capture platform spanning a Next.js web app, Chrome Manifest V3 extension and Electron desktop client with IndexedDB sync.',
      'Developed a hybrid AI pipeline combining Gemini, local Ollama inference and Tesseract OCR with PostgreSQL pgvector and full-text semantic search.',
    ],
    stack: ['Next.js', 'Chrome MV3', 'Electron', 'IndexedDB', 'Gemini & Ollama', 'pgvector'],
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
  },
  {
    id: 'srm-redesign',
    number: '03',
    name: 'SRM Redesign',
    pinned: true,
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
  },
  {
    id: 'setl-it',
    number: '04',
    name: 'Setl-it',
    role: 'Solo project',
    pinned: true,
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
      'Spring Security',
      'PostgreSQL 17',
      'Flyway',
      'Docker',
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
  },
  {
    id: 'ecoscan',
    number: '05',
    name: 'EcoScan',
    role: 'Team project',
    pinned: true,
    repoUrl: 'https://github.com/itsTulsi/EcoScan',
    liveUrl: 'https://eco-scan-eight.vercel.app/',
    summary:
      'Reported waste is hard to verify and easy to fake. EcoScan maps reports live and checks before-and-after photos with vision models.',
    highlights: [
      'Built a real-time civic platform combining Leaflet mapping, WebSocket updates, a gamified leaderboard and a five-language interface.',
      'Added two Groq Vision workflows to verify before-and-after cleanup photos and cross-check reports against Street View for suspicious GPS activity.',
    ],
    stack: ['Leaflet', 'WebSockets', 'Groq Vision', 'Multi-language UI', 'Street View check'],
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
  },
  {
    id: 'qbitx',
    number: '06',
    name: 'QBitX',
    pinned: true,
    repoUrl: 'https://github.com/itsTulsi/QNoise_QBitX',
    liveUrl: 'https://q-noise-q-bit-x.vercel.app',
    summary:
      'Quantum noise is hard to picture. QBitX lets you add noise to a signal and compare an RLC filter with an LSTM predictor.',
    highlights: [
      'Built an interactive platform for visualizing quantum signals and exploring noise simulation and decoherence-mitigation workflows.',
      'Added real-time noise-injection controls, ESP32-S3 hardware-in-the-loop schematic inspection and RLC filter vs. LSTM predictor comparison.',
    ],
    stack: ['Signal visualization', 'Noise simulation', 'LSTM predictor', 'ESP32-S3'],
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
  },
];

interface PinnedShowcaseProps {
  project: ProjectItem;
  pinned?: boolean;
  onSelect: (project: ProjectItem) => void;
}

const PinnedShowcase: React.FC<PinnedShowcaseProps> = ({
  project,
  pinned = true,
  onSelect,
}) => {
  const runwayRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxShift, setMaxShift] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const updateShift = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const overflow = trackRef.current.scrollWidth - viewportRef.current.clientWidth;
      setMaxShift(Math.max(0, overflow));
    };
    updateShift();
    const ro = new ResizeObserver(updateShift);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', updateShift, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateShift);
    };
  }, [project.frames.length, project.stack.length]);

  const targetX = prefersReducedMotion || !pinned ? 0 : -maxShift;
  const x = useTransform(scrollYProgress, [0, 0.9, 1], [0, targetX, targetX]);

  return (
    <article
      id={`project-${project.id}`}
      ref={runwayRef}
      className={pinned ? 'relative md:h-[135vh] border-t border-line first:border-t-0' : 'relative py-12 border-t border-line'}
    >
      <div
        className={
          pinned
            ? 'md:sticky md:top-0 md:h-screen flex flex-col justify-center overflow-hidden py-10'
            : 'flex flex-col justify-center'
        }
      >
        <div className="px-[clamp(20px,5vw,64px)]">
          <div className="max-w-page mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
              <div className="max-w-[70ch]">
                <p className="text-[0.9375rem] font-medium text-fg-3 mb-2">
                  {project.role ? `${project.number} · ${project.role}` : project.number}
                </p>
                <h3
                  className="font-bold text-fg leading-[1.08] tracking-[-0.02em] mb-3"
                  style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
                >
                  {project.name}
                </h3>
                <p className="text-[1.0625rem] text-fg-2 leading-[1.6] max-w-[65ch]">
                  {project.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {project.repoUrl && <LiveProjectButton label="Code" href={project.repoUrl} />}
                {project.liveUrl && <LiveProjectButton label="Live demo" href={project.liveUrl} />}
                <button
                  type="button"
                  onClick={() => onSelect(project)}
                  className="btn btn-line text-[0.9375rem] cursor-pointer"
                >
                  View project
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Media Track */}
        <div ref={viewportRef} className="w-full overflow-x-auto md:overflow-hidden">
          <motion.div
            ref={trackRef}
            style={pinned ? { x } : undefined}
            className="flex gap-4 w-max px-[max(clamp(20px,5vw,64px),calc((100vw-1200px)/2))]"
          >
            {/* Designed Poster as Frame 1 */}
            <ProjectPoster projectId={project.id} />

            {project.frames.map((frame) => {
              return (
                <button
                  key={frame.label}
                  type="button"
                  onClick={() => onSelect(project)}
                  className="text-left relative h-[280px] sm:h-[340px] md:h-[380px] w-[84vw] sm:w-[500px] md:w-[580px] shrink-0 rounded-xl border border-line bg-raised p-4 sm:p-5 flex flex-col justify-between cursor-pointer transition-colors hover:border-edge"
                >
                  <span className="text-[0.9375rem] font-medium text-fg-2">
                    {frame.label}
                  </span>

                  <div className="flex-1 mt-3 rounded-xl overflow-hidden border border-line bg-night">
                    <img
                      src={frame.src}
                      alt={frame.alt}
                      width={580}
                      height={320}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </button>
              );
            })}

            {/* Highlights & Stack Card */}
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left h-[280px] sm:h-[340px] md:h-[380px] w-[78vw] sm:w-[360px] shrink-0 rounded-xl border border-line bg-raised p-5 sm:p-6 flex flex-col justify-between cursor-pointer transition-colors hover:border-edge"
            >
              <div className="w-full min-w-0">
                <p className="text-[0.9375rem] font-medium text-fg-3 mb-3">Stack</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.slice(0, 6).map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <span className="link text-[0.9375rem] font-medium">
                Open case details
              </span>
            </button>
          </motion.div>
        </div>
      </div>
    </article>
  );
};

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  useDialogA11y(Boolean(selectedProject), () => setSelectedProject(null), dialogRef);

  return (
    <section
      id="projects"
      className="bg-surface border-b border-line py-[clamp(72px,9vw,128px)]"
    >
      <div className="px-[clamp(20px,5vw,64px)] mb-8 sm:mb-12">
        <div className="max-w-page mx-auto">
          <FadeIn delay={0} y={12}>
            <h2>Projects</h2>
            <p className="text-[1.25rem] text-fg-2 mt-3 max-w-[65ch]">
              Things I built. Two of them you can play with right here.
            </p>
          </FadeIn>
        </div>
      </div>

      <div>
        {PROJECTS.map((project) => (
          <PinnedShowcase
            key={project.id}
            project={project}
            pinned={project.pinned}
            onSelect={setSelectedProject}
          />
        ))}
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
                className="absolute right-5 top-5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-edge text-fg hover:border-fg hover:bg-surface transition-colors"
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
