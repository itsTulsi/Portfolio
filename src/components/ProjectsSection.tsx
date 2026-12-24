import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { FadeIn } from './FadeIn';
import srmHeroImg from '../assets/projects/srm-redesign-hero.jpg';
import srmCampusImg from '../assets/projects/srm-redesign-3d-campus.jpg';
import srmPathImg from '../assets/projects/srm-redesign-path.jpg';
import aegisAuditorImg from '../assets/projects/aegis-auditor.jpg';
import aegisTopologyImg from '../assets/projects/aegis-topology.jpg';
import aegisThreatImg from '../assets/projects/aegis-threat.png';
import aegisAgentsImg from '../assets/projects/aegis-agents.png';

type ProjectCategory = 'ai' | 'web';

interface ProjectItem {
  number: string;
  name: string;
  categoryLabel: string;
  filterGroup: ProjectCategory;
  metaLine1: string;
  metaLine2: string;
  badge: string;
  tint: string;
  summary: string;
  highlights: string[];
  stack: string[];
  col1Top: string;
  col1Bottom: string;
  col2Tall: string;
  extraImage?: string;
  isFlagship?: boolean;
}

const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'Aegis',
    categoryLabel: 'Team Project · MCP AI Security',
    filterGroup: 'ai',
    metaLine1: 'AI Agent Security · Aegis',
    metaLine2: 'TypeScript, MCP · Team Project',
    badge: 'MCP Security',
    tint: '#1C1736',
    summary:
      'Engineered an MCP security service with a TypeScript capability-graph engine that maps connected agent tools, surfaces risky permission combinations, and traces attack paths for explainable policy fixes.',
    highlights: [
      'Engineered an MCP security service with a TypeScript capability-graph engine that maps connected agent tools and surfaces risky permission combinations.',
      'Applied deterministic graph traversal to trace attack paths and generate explainable policy fixes that reduce excessive agent access.',
    ],
    stack: ['TypeScript', 'MCP', 'Capability Graph', 'Deterministic Traversal', 'Policy Engine'],
    col1Top: aegisTopologyImg,
    col1Bottom: aegisThreatImg,
    col2Tall: aegisAuditorImg,
    extraImage: aegisAgentsImg,
    isFlagship: true,
  },
  {
    number: '02',
    name: 'EcoScan',
    categoryLabel: 'Team Project · Civic AI Platform',
    filterGroup: 'ai',
    metaLine1: 'Civic Vision & Maps · EcoScan',
    metaLine2: 'React, WebSockets, Groq Vision · Team Project',
    badge: 'Civic AI',
    tint: '#10242A',
    summary:
      'Built a real-time civic waste-management platform combining Leaflet mapping, live WebSocket updates, a five-language UI, gamified leaderboards, and two Groq Vision verification workflows.',
    highlights: [
      'Built a real-time civic platform combining Leaflet mapping, WebSocket updates, a gamified leaderboard, and a five-language interface.',
      'Added two Groq Vision workflows to verify before-and-after cleanup photos and cross-check reports against Street View for suspicious GPS activity.',
    ],
    stack: ['Leaflet', 'WebSockets', 'Groq Vision', 'Multi-Language UI', 'Street View Verification'],
    col1Top:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
    col1Bottom:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
    col2Tall:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
    isFlagship: true,
  },
  {
    number: '03',
    name: 'Recallify',
    categoryLabel: 'Solo · Offline-First AI',
    filterGroup: 'ai',
    metaLine1: 'Knowledge & Semantic Search · Recallify',
    metaLine2: 'Next.js, Chrome MV3, Electron, pgvector · Solo',
    badge: 'Offline-First',
    tint: '#24182E',
    summary:
      'Built an offline-first knowledge capture platform spanning a Next.js web app, Chrome Manifest V3 extension, and Electron desktop client backed by IndexedDB sync and hybrid AI search.',
    highlights: [
      'Built an offline-first knowledge capture platform spanning a Next.js web app, Chrome Manifest V3 extension, and Electron desktop client, with IndexedDB synchronization.',
      'Developed a hybrid AI pipeline combining Gemini, local Ollama inference, and Tesseract OCR with PostgreSQL pgvector and full-text semantic search.',
    ],
    stack: ['Next.js', 'Chrome MV3', 'Electron', 'IndexedDB', 'Gemini & Ollama', 'pgvector'],
    col1Top:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
    col1Bottom:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
    col2Tall:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
    isFlagship: true,
  },
  {
    number: '04',
    name: 'SRM Redesign',
    categoryLabel: 'Web & 3D Experience · Campus Redesign',
    filterGroup: 'web',
    metaLine1: 'Gamified University Web & 3D Tour · SRM Redesign',
    metaLine2: 'Interactive 3D Campus, XP Path Builder · Web App',
    badge: '3D Web App',
    tint: '#1C142B',
    summary:
      'Redesigned the SRMIST digital experience with a gamified "Level Up at SRM" hero, an interactive "Pick Your Path" student XP & quest builder, and a playable 3D campus tour with quests and a live minimap.',
    highlights: [
      'Designed an editorial "Level Up at SRM" landing experience featuring 3D floating achievement cards, multilingual toggles, and a Play 3D mode.',
      'Built an interactive "Pick Your Path" onboarding flow tracking Build, Think, Connect, and Grow XP stats alongside campus quests.',
      'Created a playable 3D SRM campus explorer with character movement, NPC dialogue, quests, tour mode, and a live minimap.',
    ],
    stack: ['3D Campus Tour', 'Gamified UI', 'Interactive Onboarding', 'Minimap & Quests', 'Web Design'],
    col1Top: srmCampusImg,
    col1Bottom: srmPathImg,
    col2Tall: srmHeroImg,
    isFlagship: true,
  },
  {
    number: '05',
    name: 'Expense Splitter',
    categoryLabel: 'Solo · Shared Expense Management Web App',
    filterGroup: 'web',
    metaLine1: 'Personal Finance · Expense Splitter',
    metaLine2: 'Web App · Solo Build',
    badge: 'Web App',
    tint: '#1A2128',
    summary:
      'Created a browser-based expense tracker that records group spending, distributes costs cleanly among participants, and calculates minimum-transfer balances for settlement.',
    highlights: [
      'Created a browser-based expense tracker that records group spending, distributes costs among participants, and calculates balances for settlement.',
    ],
    stack: ['TypeScript', 'React', 'Tailwind CSS', 'State Settlement'],
    col1Top:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
    col1Bottom:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
    col2Tall:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
  },
  {
    number: '06',
    name: 'QBitX',
    categoryLabel: 'Quantum Noise Analysis Platform',
    filterGroup: 'web',
    metaLine1: 'Signal Visualization · QBitX',
    metaLine2: 'Interactive Platform · Quantum Tooling',
    badge: 'Exploration',
    tint: '#191C2B',
    summary:
      'Built an interactive platform for visualizing quantum signals and exploring noise simulation and decoherence-mitigation workflows.',
    highlights: [
      'Built an interactive platform for visualizing quantum signals and exploring noise simulation and decoherence-mitigation workflows.',
    ],
    stack: ['Interactive Visualization', 'Noise Simulation', 'Decoherence Mitigation'],
    col1Top:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
    col1Bottom:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
    col2Tall:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
  },
];

const FLAGSHIP_PROJECTS = PROJECTS.filter((p) => p.isFlagship);

interface PinnedShowcaseProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

const PinnedShowcase: React.FC<PinnedShowcaseProps> = ({ project, onSelect }) => {
  const runwayRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  // Translates the horizontal showcase track across the pinned viewport as you scroll down
  const x = useTransform(scrollYProgress, [0, 1], ['0%', project.extraImage ? '-55%' : '-46%']);

  return (
    <div ref={runwayRef} className="relative md:h-[210vh]">
      <div className="md:sticky md:top-16 md:h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden py-8 md:py-6">
        <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 md:px-10">
          {/* Editorial Header (matches layorsalami.com pinned-media-header) */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-6">
            <div className="max-w-[760px]">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-medium tracking-widest text-[#BBCCD7]/75">
                  {project.number}
                </span>
                <span className="h-[1px] w-6 bg-[#2F333B]" />
                <span className="text-xs uppercase tracking-[0.16em] text-[#D7E2EA]/50">
                  {project.categoryLabel}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-[0.06em] text-[#D7E2EA] mb-2">
                {project.name}
              </h3>
              <p className="text-sm sm:text-base font-light text-[#D7E2EA]/75 leading-relaxed line-clamp-3">
                {project.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelect(project)}
              className="shrink-0 self-start rounded-full bg-[#D7E2EA] text-[#0C0C0C] hover:bg-white transition-colors duration-200 px-7 py-3 text-xs sm:text-sm font-medium tracking-wide cursor-pointer"
            >
              View project
            </button>
          </div>
        </div>

        {/* Horizontal Media Track */}
        <div className="w-full overflow-x-auto md:overflow-visible px-5 sm:px-8 md:px-10">
          <motion.div
            style={{ x }}
            className="flex gap-4 w-max md:pl-[max(0px,calc((100vw-72rem)/2))]"
          >
            {/* Frame 1: Primary tinted device frame */}
            <div
              onClick={() => onSelect(project)}
              className="relative h-[300px] sm:h-[360px] md:h-[420px] w-[82vw] sm:w-[560px] md:w-[680px] shrink-0 rounded-2xl border border-[#242424] p-4 sm:p-6 flex flex-col justify-between cursor-pointer group transition-colors hover:border-[#BBCCD7]/40"
              style={{ backgroundColor: project.tint }}
            >
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#D7E2EA]/60">
                <span>{project.name} — Overview</span>
                <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[10px]">
                  {project.badge}
                </span>
              </div>
              <div className="flex-1 mt-3 rounded-xl overflow-hidden border border-white/15 bg-[#0C0C0C]">
                <img
                  src={project.col2Tall}
                  alt={`${project.name} main preview`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>

            {/* Frame 2: Architecture / Visual 2 */}
            <div
              onClick={() => onSelect(project)}
              className="relative h-[300px] sm:h-[360px] md:h-[420px] w-[76vw] sm:w-[480px] md:w-[560px] shrink-0 rounded-2xl border border-[#242424] bg-[#141414] p-4 sm:p-6 flex flex-col justify-between cursor-pointer group transition-colors hover:border-[#BBCCD7]/40"
            >
              <div className="text-[11px] uppercase tracking-[0.16em] text-[#D7E2EA]/55">
                System Flow &amp; Interface
              </div>
              <div className="flex-1 mt-3 rounded-xl overflow-hidden border border-white/10">
                <img
                  src={project.col1Top}
                  alt={`${project.name} flow preview`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>

            {/* Frame 3: Key Engineering Highlights + Visual 3 */}
            <div
              onClick={() => onSelect(project)}
              className="relative h-[300px] sm:h-[360px] md:h-[420px] w-[76vw] sm:w-[440px] md:w-[500px] shrink-0 rounded-2xl border border-[#242424] bg-[#121212] p-5 sm:p-6 flex flex-col justify-between cursor-pointer group transition-colors hover:border-[#BBCCD7]/40"
            >
              <div className="h-[54%] rounded-xl overflow-hidden border border-white/10">
                <img
                  src={project.col1Bottom}
                  alt={`${project.name} detail preview`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              <div className="pt-3 flex flex-col gap-2">
                <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/80 leading-relaxed line-clamp-3">
                  {project.highlights[1] ?? project.highlights[0]}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#282828] bg-[#181818] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#BBCCD7]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {project.extraImage && (
              <div
                onClick={() => onSelect(project)}
                className="relative h-[300px] sm:h-[360px] md:h-[420px] w-[76vw] sm:w-[480px] md:w-[560px] shrink-0 rounded-2xl border border-[#242424] bg-[#141414] p-4 sm:p-6 flex flex-col justify-between cursor-pointer group transition-colors hover:border-[#BBCCD7]/40"
              >
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#D7E2EA]/55">
                  Workspace &amp; Policy Audit
                </div>
                <div className="flex-1 mt-3 rounded-xl overflow-hidden border border-white/10">
                  <img
                    src={project.extraImage}
                    alt={`${project.name} workspace preview`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              </div>
            )}

            {/* End Card (matches layorsalami.com pinned-media-end) */}
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="h-[300px] sm:h-[360px] md:h-[420px] w-[260px] sm:w-[300px] shrink-0 rounded-2xl border border-[#262626] hover:border-[#BBCCD7] bg-[#111111] hover:bg-[#161616] p-6 flex flex-col justify-end items-start gap-2 text-left transition-colors cursor-pointer"
            >
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/45">
                {project.number} · Case Details
              </span>
              <span className="text-xl font-bold uppercase tracking-[0.06em] text-[#D7E2EA]">
                {project.name}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#BBCCD7] mt-1">
                View project
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === activeFilter);

  const filterCounts = {
    all: PROJECTS.length,
    ai: PROJECTS.filter((p) => p.filterGroup === 'ai').length,
    web: PROJECTS.filter((p) => p.filterGroup === 'web').length,
  };

  return (
    <section id="projects" className="bg-[#0C0C0C] relative z-10 pb-24 sm:pb-32">
      {/* Section Title */}
      <div className="px-5 sm:px-8 md:px-10 pt-14 sm:pt-20 pb-8">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-6"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Projects
          </h2>
        </FadeIn>
      </div>

      {/* Part A: Pinned Horizontal Case Study Showcases (layorsalami.com style) */}
      <div className="space-y-8 md:space-y-0">
        {FLAGSHIP_PROJECTS.map((project) => (
          <PinnedShowcase
            key={project.number}
            project={project}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      {/* Part B: Filterable 2-Column Selected Work Grid (layorsalami.com /work style) */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 md:px-10 pt-20 sm:pt-28">
        <FadeIn delay={0} y={24}>
          <div className="mb-10">
            <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#D7E2EA] mb-2">
              Selected work
            </h3>
            <p className="text-sm sm:text-base font-light text-[#D7E2EA]/60">
              Four flagship builds in depth, plus shipped web tools and explorations.
            </p>
          </div>
        </FadeIn>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-12">
          {(
            [
              { id: 'all', label: 'All', count: filterCounts.all },
              { id: 'ai', label: 'AI & MCP', count: filterCounts.ai },
              { id: 'web', label: 'Web Apps', count: filterCounts.web },
            ] as const
          ).map((chip) => {
            const isActive = activeFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(chip.id)}
                className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.06em] border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#D7E2EA] text-[#0C0C0C] border-[#D7E2EA] font-medium'
                    : 'bg-transparent text-[#D7E2EA]/80 border-[#333333] hover:border-[#BBCCD7]'
                }`}
              >
                {chip.label}{' '}
                <span className={isActive ? 'opacity-70' : 'opacity-50'}>{chip.count}</span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Work Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.number}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer transition-transform duration-200 hover:-translate-y-1"
              >
                <div
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#242424] group-hover:border-[#BBCCD7]/40 transition-colors"
                  style={{ backgroundColor: project.tint }}
                >
                  <img
                    src={project.col2Tall}
                    alt={`${project.name} preview`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>

                <div className="pt-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-2">
                    <h4 className="text-lg sm:text-xl font-bold uppercase tracking-[0.06em] text-[#D7E2EA]">
                      {project.name}
                    </h4>
                    <ArrowUpRight className="h-4 w-4 text-[#D7E2EA]/45 group-hover:text-[#D7E2EA] transition-colors" />
                    <span className="rounded-full border border-[#2E2E2E] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#BBCCD7]/85">
                      {project.badge}
                    </span>
                  </div>

                  <p className="text-xs tracking-[0.04em] text-[#D7E2EA]/50">
                    {project.metaLine1}
                  </p>
                  <p className="text-xs tracking-[0.04em] text-[#D7E2EA]/50">
                    {project.metaLine2}
                  </p>

                  <p className="text-sm font-light text-[#D7E2EA]/70 leading-relaxed mt-2.5 line-clamp-3">
                    {project.summary}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Detail Lightbox */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              className="relative w-full max-w-4xl rounded-[32px] border border-[#D7E2EA]/25 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA] max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute right-6 top-6 rounded-full border border-[#D7E2EA]/25 p-2 hover:bg-[#D7E2EA]/10 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1">
                {selectedProject.number} — {selectedProject.categoryLabel}
              </p>
              <h3 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight mb-3">
                {selectedProject.name}
              </h3>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#2C2C2C] bg-[#141414] px-3 py-1 text-[11px] uppercase tracking-wider text-[#BBCCD7]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="space-y-2 mb-6 text-sm font-light text-[#D7E2EA]/80 leading-relaxed list-disc pl-5">
                {selectedProject.highlights.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>

              <div
                className={`grid grid-cols-1 gap-4 mb-6 ${
                  selectedProject.extraImage ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
                }`}
              >
                <img
                  src={selectedProject.col2Tall}
                  alt={`${selectedProject.name} 1`}
                  className="w-full h-44 object-cover rounded-2xl border border-white/10"
                />
                <img
                  src={selectedProject.col1Top}
                  alt={`${selectedProject.name} 2`}
                  className="w-full h-44 object-cover rounded-2xl border border-white/10"
                />
                <img
                  src={selectedProject.col1Bottom}
                  alt={`${selectedProject.name} 3`}
                  className="w-full h-44 object-cover rounded-2xl border border-white/10"
                />
                {selectedProject.extraImage && (
                  <img
                    src={selectedProject.extraImage}
                    alt={`${selectedProject.name} 4`}
                    className="w-full h-44 object-cover rounded-2xl border border-white/10"
                  />
                )}
              </div>

              <div className="flex justify-end">
                <a
                  href="https://github.com/itsTulsi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D7E2EA] text-[#0C0C0C] hover:bg-white px-6 py-2.5 text-xs sm:text-sm font-medium uppercase tracking-wider transition-colors"
                >
                  View GitHub Profile
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
