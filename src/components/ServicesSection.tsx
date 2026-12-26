import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RotateCcw, ArrowUpRight } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { SectionBackdrop } from './SectionBackdrop';

interface SkillCategory {
  number: string;
  category: string;
  skills: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    number: '01',
    category: 'Programming Languages',
    skills: ['C/C++', 'TypeScript', 'JavaScript', 'Python', 'Java', 'SQL'],
  },
  {
    number: '02',
    category: 'Frontend & Web',
    skills: ['React', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    number: '03',
    category: 'Backend & Cloud',
    skills: ['Node.js', 'REST APIs', 'Supabase'],
  },
  {
    number: '04',
    category: 'Databases & Storage',
    skills: ['PostgreSQL', 'MySQL', 'Database Management Systems'],
  },
  {
    number: '05',
    category: 'AI & Agent Systems',
    skills: ['Agentic AI', 'Model Context Protocol'],
  },
  {
    number: '06',
    category: 'DevOps, Testing & Tools',
    skills: ['Git/GitHub', 'GitHub Actions', 'CI/CD Pipelines', 'Docker', 'Linux'],
  },
  {
    number: '07',
    category: 'CS Fundamentals',
    skills: ['Data Structures & Algorithms', 'OOP', 'Operating Systems', 'Computer Networks'],
  },
];

interface SkillNodeMeta {
  id: string;
  shortLabel: string;
  categoryNumber: string;
  categoryName: string;
  x: number;
  y: number;
  cadence: 'Core' | 'Active' | 'Foundational';
  summary: string;
  projects: { name: string; href: string }[];
  neighbors: string[];
}

const SKILL_NODES: SkillNodeMeta[] = [
  {
    id: 'Python',
    shortLabel: 'Python',
    categoryNumber: '01',
    categoryName: 'Programming Languages',
    x: 76,
    y: 48,
    cadence: 'Core',
    summary: 'Used for AI pipelines, vision workflows, signal noise scripts, and algorithmic tooling.',
    projects: [
      { name: 'Recallify', href: '#project-recallify' },
      { name: 'EcoScan', href: '#project-ecoscan' },
      { name: 'QBitX', href: '#project-qbitx' },
    ],
    neighbors: ['Agentic AI', 'Data Structures & Algorithms', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'TypeScript',
    shortLabel: 'TypeScript',
    categoryNumber: '01',
    categoryName: 'Programming Languages',
    x: 76,
    y: 118,
    cadence: 'Core',
    summary: 'Primary language across capability-graph tooling, React frontends, and full-stack apps.',
    projects: [
      { name: 'Aegis', href: '#project-aegis' },
      { name: 'Recallify', href: '#project-recallify' },
      { name: 'SRM Redesign', href: '#project-srm-redesign' },
      { name: 'Setl-it', href: '#project-setl-it' },
    ],
    neighbors: ['React', 'Next.js', 'Node.js', 'Model Context Protocol', 'JavaScript'],
  },
  {
    id: 'JavaScript',
    shortLabel: 'JavaScript',
    categoryNumber: '01',
    categoryName: 'Programming Languages',
    x: 76,
    y: 188,
    cadence: 'Core',
    summary: 'Powering interactive browser experiences, canvas tooling, and real-time client state.',
    projects: [
      { name: 'SRM Redesign', href: '#project-srm-redesign' },
      { name: 'EcoScan', href: '#project-ecoscan' },
    ],
    neighbors: ['TypeScript', 'HTML5', 'CSS3', 'React', 'Node.js'],
  },
  {
    id: 'Java',
    shortLabel: 'Java',
    categoryNumber: '01',
    categoryName: 'Programming Languages',
    x: 76,
    y: 258,
    cadence: 'Active',
    summary: 'Object-oriented backend services, data modeling, and transactional balance computation.',
    projects: [{ name: 'Setl-it', href: '#project-setl-it' }],
    neighbors: ['OOP', 'REST APIs', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'C/C++',
    shortLabel: 'C/C++',
    categoryNumber: '01',
    categoryName: 'Programming Languages',
    x: 76,
    y: 328,
    cadence: 'Foundational',
    summary: 'Low-level systems programming, competitive problem solving, and hardware telemetry timing.',
    projects: [{ name: 'QBitX', href: '#project-qbitx' }],
    neighbors: ['Data Structures & Algorithms', 'Operating Systems', 'OOP'],
  },
  {
    id: 'SQL',
    shortLabel: 'SQL',
    categoryNumber: '01',
    categoryName: 'Programming Languages',
    x: 76,
    y: 396,
    cadence: 'Active',
    summary: 'Relational schemas, migrations, aggregations, and indexed queries.',
    projects: [
      { name: 'Setl-it', href: '#project-setl-it' },
      { name: 'Recallify', href: '#project-recallify' },
    ],
    neighbors: ['PostgreSQL', 'MySQL', 'Database Management Systems'],
  },

  {
    id: 'Agentic AI',
    shortLabel: 'Agentic AI',
    categoryNumber: '05',
    categoryName: 'AI & Agent Systems',
    x: 200,
    y: 48,
    cadence: 'Core',
    summary: 'Designing autonomous multi-step workflows, tool permission boundaries, and verification loops.',
    projects: [
      { name: 'Aegis', href: '#project-aegis' },
      { name: 'Recallify', href: '#project-recallify' },
      { name: 'EcoScan', href: '#project-ecoscan' },
    ],
    neighbors: ['Model Context Protocol', 'Python', 'REST APIs'],
  },
  {
    id: 'React',
    shortLabel: 'React',
    categoryNumber: '02',
    categoryName: 'Frontend & Web',
    x: 200,
    y: 118,
    cadence: 'Core',
    summary: 'Component-driven UI engineering, interactive canvases, and accessible motion patterns.',
    projects: [
      { name: 'Setl-it', href: '#project-setl-it' },
      { name: 'Recallify', href: '#project-recallify' },
      { name: 'SRM Redesign', href: '#project-srm-redesign' },
      { name: 'EcoScan', href: '#project-ecoscan' },
    ],
    neighbors: ['TypeScript', 'Next.js', 'Tailwind CSS', 'HTML5'],
  },
  {
    id: 'HTML5',
    shortLabel: 'HTML5',
    categoryNumber: '02',
    categoryName: 'Frontend & Web',
    x: 200,
    y: 188,
    cadence: 'Core',
    summary: 'Semantic landmarks, accessible dialog markup, and canvas integration.',
    projects: [
      { name: 'SRM Redesign', href: '#project-srm-redesign' },
      { name: 'EcoScan', href: '#project-ecoscan' },
    ],
    neighbors: ['CSS3', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    id: 'OOP',
    shortLabel: 'OOP',
    categoryNumber: '07',
    categoryName: 'CS Fundamentals',
    x: 200,
    y: 258,
    cadence: 'Foundational',
    summary: 'Modular domain modeling across Java backend layers and TypeScript engines.',
    projects: [
      { name: 'Setl-it', href: '#project-setl-it' },
      { name: 'Aegis', href: '#project-aegis' },
    ],
    neighbors: ['Java', 'C/C++', 'Data Structures & Algorithms', 'Database Management Systems'],
  },
  {
    id: 'Data Structures & Algorithms',
    shortLabel: 'DSA',
    categoryNumber: '07',
    categoryName: 'CS Fundamentals',
    x: 200,
    y: 328,
    cadence: 'Core',
    summary: 'Graph traversal for attack-path detection, settlement minimization, and efficient search.',
    projects: [
      { name: 'Aegis', href: '#project-aegis' },
      { name: 'Setl-it', href: '#project-setl-it' },
    ],
    neighbors: ['Python', 'C/C++', 'Model Context Protocol', 'OOP'],
  },
  {
    id: 'Operating Systems',
    shortLabel: 'OS',
    categoryNumber: '07',
    categoryName: 'CS Fundamentals',
    x: 200,
    y: 396,
    cadence: 'Foundational',
    summary: 'Processes, concurrency, shell tooling, and container runtime isolation.',
    projects: [{ name: 'QBitX', href: '#project-qbitx' }],
    neighbors: ['C/C++', 'Linux', 'Docker', 'Computer Networks'],
  },

  {
    id: 'Model Context Protocol',
    shortLabel: 'MCP',
    categoryNumber: '05',
    categoryName: 'AI & Agent Systems',
    x: 324,
    y: 48,
    cadence: 'Core',
    summary: 'Auditing tool capability combinations across connected agents to eliminate toxic data-leak paths.',
    projects: [{ name: 'Aegis', href: '#project-aegis' }],
    neighbors: ['Agentic AI', 'TypeScript', 'Node.js', 'Data Structures & Algorithms'],
  },
  {
    id: 'Next.js',
    shortLabel: 'Next.js',
    categoryNumber: '02',
    categoryName: 'Frontend & Web',
    x: 324,
    y: 118,
    cadence: 'Active',
    summary: 'Full-stack React architecture for visual knowledge capture and semantic lookup.',
    projects: [{ name: 'Recallify', href: '#project-recallify' }],
    neighbors: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Supabase'],
  },
  {
    id: 'Tailwind CSS',
    shortLabel: 'Tailwind CSS',
    categoryNumber: '02',
    categoryName: 'Frontend & Web',
    x: 324,
    y: 188,
    cadence: 'Core',
    summary: 'Tokenized design systems, responsive spacing scales, and adaptive light/dark palettes.',
    projects: [
      { name: 'SRM Redesign', href: '#project-srm-redesign' },
      { name: 'Recallify', href: '#project-recallify' },
      { name: 'QBitX', href: '#project-qbitx' },
    ],
    neighbors: ['React', 'Next.js', 'CSS3', 'HTML5'],
  },
  {
    id: 'CSS3',
    shortLabel: 'CSS3',
    categoryNumber: '02',
    categoryName: 'Frontend & Web',
    x: 324,
    y: 258,
    cadence: 'Core',
    summary: '3D perspective transforms, responsive fluid clamp scales, and keyframe animations.',
    projects: [{ name: 'SRM Redesign', href: '#project-srm-redesign' }],
    neighbors: ['HTML5', 'Tailwind CSS', 'JavaScript'],
  },
  {
    id: 'Node.js',
    shortLabel: 'Node.js',
    categoryNumber: '03',
    categoryName: 'Backend & Cloud',
    x: 324,
    y: 328,
    cadence: 'Active',
    summary: 'Server runtimes for MCP servers, real-time sockets, and API orchestration.',
    projects: [
      { name: 'Aegis', href: '#project-aegis' },
      { name: 'EcoScan', href: '#project-ecoscan' },
    ],
    neighbors: ['TypeScript', 'REST APIs', 'Model Context Protocol', 'Docker'],
  },
  {
    id: 'Computer Networks',
    shortLabel: 'Networks',
    categoryNumber: '07',
    categoryName: 'CS Fundamentals',
    x: 324,
    y: 396,
    cadence: 'Foundational',
    summary: 'HTTP, WebSockets, live SSE streaming, and real-time synchronization.',
    projects: [
      { name: 'EcoScan', href: '#project-ecoscan' },
      { name: 'Setl-it', href: '#project-setl-it' },
    ],
    neighbors: ['REST APIs', 'Operating Systems', 'Linux'],
  },

  {
    id: 'REST APIs',
    shortLabel: 'REST APIs',
    categoryNumber: '03',
    categoryName: 'Backend & Cloud',
    x: 448,
    y: 68,
    cadence: 'Core',
    summary: 'Clean JSON endpoints, auth guards, and streaming webhooks across client-server apps.',
    projects: [
      { name: 'Setl-it', href: '#project-setl-it' },
      { name: 'Recallify', href: '#project-recallify' },
      { name: 'EcoScan', href: '#project-ecoscan' },
    ],
    neighbors: ['Node.js', 'Java', 'Next.js', 'Supabase', 'Computer Networks'],
  },
  {
    id: 'Supabase',
    shortLabel: 'Supabase',
    categoryNumber: '03',
    categoryName: 'Backend & Cloud',
    x: 448,
    y: 150,
    cadence: 'Active',
    summary: 'Managed auth, Postgres storage, and real-time cloud synchronization.',
    projects: [{ name: 'EcoScan', href: '#project-ecoscan' }],
    neighbors: ['PostgreSQL', 'REST APIs', 'Next.js'],
  },
  {
    id: 'PostgreSQL',
    shortLabel: 'PostgreSQL',
    categoryNumber: '04',
    categoryName: 'Databases & Storage',
    x: 448,
    y: 232,
    cadence: 'Core',
    summary: 'Primary transactional and vector storage powering live balances and semantic search.',
    projects: [
      { name: 'Setl-it', href: '#project-setl-it' },
      { name: 'Recallify', href: '#project-recallify' },
    ],
    neighbors: ['SQL', 'Supabase', 'Database Management Systems', 'Docker'],
  },
  {
    id: 'MySQL',
    shortLabel: 'MySQL',
    categoryNumber: '04',
    categoryName: 'Databases & Storage',
    x: 448,
    y: 314,
    cadence: 'Foundational',
    summary: 'Structured relational table design, joins, and normalization.',
    projects: [{ name: 'Setl-it', href: '#project-setl-it' }],
    neighbors: ['SQL', 'Database Management Systems', 'PostgreSQL'],
  },
  {
    id: 'Database Management Systems',
    shortLabel: 'DB Systems',
    categoryNumber: '04',
    categoryName: 'Databases & Storage',
    x: 448,
    y: 392,
    cadence: 'Foundational',
    summary: 'ACID guarantees, indexing internals, locking, and query optimization.',
    projects: [{ name: 'Setl-it', href: '#project-setl-it' }],
    neighbors: ['PostgreSQL', 'MySQL', 'SQL', 'OOP'],
  },

  {
    id: 'Git/GitHub',
    shortLabel: 'Git/GitHub',
    categoryNumber: '06',
    categoryName: 'DevOps, Testing & Tools',
    x: 566,
    y: 68,
    cadence: 'Core',
    summary: 'Branch workflows, team pull requests, and clean automated shipping.',
    projects: [
      { name: 'Aegis', href: '#project-aegis' },
      { name: 'SRM Redesign', href: '#project-srm-redesign' },
    ],
    neighbors: ['GitHub Actions', 'CI/CD Pipelines', 'Linux'],
  },
  {
    id: 'GitHub Actions',
    shortLabel: 'GH Actions',
    categoryNumber: '06',
    categoryName: 'DevOps, Testing & Tools',
    x: 566,
    y: 150,
    cadence: 'Active',
    summary: 'Automated build checks and continuous deployment workflows on push.',
    projects: [{ name: 'Setl-it', href: '#project-setl-it' }],
    neighbors: ['Git/GitHub', 'CI/CD Pipelines', 'Docker'],
  },
  {
    id: 'CI/CD Pipelines',
    shortLabel: 'CI/CD',
    categoryNumber: '06',
    categoryName: 'DevOps, Testing & Tools',
    x: 566,
    y: 232,
    cadence: 'Active',
    summary: 'Repeatable build, type-check, container packaging, and production promotion.',
    projects: [{ name: 'Setl-it', href: '#project-setl-it' }],
    neighbors: ['GitHub Actions', 'Docker', 'Git/GitHub'],
  },
  {
    id: 'Docker',
    shortLabel: 'Docker',
    categoryNumber: '06',
    categoryName: 'DevOps, Testing & Tools',
    x: 566,
    y: 314,
    cadence: 'Active',
    summary: 'Reproducible PostgreSQL and Spring Boot containers for local dev and testing.',
    projects: [
      { name: 'Setl-it', href: '#project-setl-it' },
      { name: 'Recallify', href: '#project-recallify' },
    ],
    neighbors: ['PostgreSQL', 'Linux', 'CI/CD Pipelines', 'Operating Systems'],
  },
  {
    id: 'Linux',
    shortLabel: 'Linux',
    categoryNumber: '06',
    categoryName: 'DevOps, Testing & Tools',
    x: 566,
    y: 392,
    cadence: 'Active',
    summary: 'CLI tooling, environment setup, permissions, and server runtime debugging.',
    projects: [
      { name: 'Setl-it', href: '#project-setl-it' },
      { name: 'Aegis', href: '#project-aegis' },
    ],
    neighbors: ['Docker', 'Operating Systems', 'Computer Networks', 'Git/GitHub'],
  },
];

interface ProjectTrace {
  id: string;
  name: string;
  href: string;
  summary: string;
  skills: string[];
}

const PROJECT_TRACES: ProjectTrace[] = [
  {
    id: 'aegis',
    name: 'Aegis',
    href: '#project-aegis',
    summary: '1st of 806 NitroStack Buildathon · Deterministic capability-graph MCP auditor.',
    skills: ['TypeScript', 'Agentic AI', 'Model Context Protocol', 'Data Structures & Algorithms', 'Node.js', 'REST APIs', 'Git/GitHub'],
  },
  {
    id: 'recallify',
    name: 'Recallify',
    href: '#project-recallify',
    summary: 'Offline-first AI knowledge capture with hybrid semantic search and flashcards.',
    skills: ['TypeScript', 'Python', 'React', 'Next.js', 'Tailwind CSS', 'PostgreSQL', 'Agentic AI', 'REST APIs', 'Docker'],
  },
  {
    id: 'srm-redesign',
    name: 'SRM Redesign',
    href: '#project-srm-redesign',
    summary: 'Editorial campus hub featuring onboarding path builder and 3D explorer.',
    skills: ['TypeScript', 'JavaScript', 'React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Git/GitHub'],
  },
  {
    id: 'setl-it',
    name: 'Setl-it',
    href: '#project-setl-it',
    summary: 'Real-time shared expense splitting, fairness simulation, and SQL-backed ledger.',
    skills: ['TypeScript', 'React', 'Java', 'SQL', 'PostgreSQL', 'Database Management Systems', 'REST APIs', 'Docker', 'CI/CD Pipelines'],
  },
  {
    id: 'ecoscan',
    name: 'EcoScan',
    href: '#project-ecoscan',
    summary: 'Live civic waste map with vision verification and synchronized volunteer leaderboard.',
    skills: ['JavaScript', 'Python', 'React', 'Tailwind CSS', 'Node.js', 'Supabase', 'REST APIs', 'Agentic AI', 'Computer Networks'],
  },
  {
    id: 'qbitx',
    name: 'QBitX',
    href: '#project-qbitx',
    summary: 'Quantum signal visualizer for decoherence noise injection and filter comparison.',
    skills: ['Python', 'C/C++', 'TypeScript', 'React', 'Tailwind CSS', 'Data Structures & Algorithms', 'Operating Systems'],
  },
];

interface EdgeDef {
  key: string;
  a: string;
  b: string;
}

const NODE_MAP = new Map(SKILL_NODES.map((n) => [n.id, n]));

const ALL_EDGES: EdgeDef[] = (() => {
  const seen = new Set<string>();
  const list: EdgeDef[] = [];
  for (const node of SKILL_NODES) {
    for (const target of node.neighbors) {
      if (!NODE_MAP.has(target)) continue;
      const pair = [node.id, target].sort().join('__');
      if (seen.has(pair)) continue;
      seen.add(pair);
      list.push({ key: pair, a: node.id, b: target });
    }
  }
  return list;
})();

export const ServicesSection: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<string>('Model Context Protocol');
  const [activeTraceId, setActiveTraceId] = useState<string | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const activeTrace = useMemo(
    () => PROJECT_TRACES.find((t) => t.id === activeTraceId) ?? null,
    [activeTraceId]
  );

  const activeNode = NODE_MAP.get(selectedSkill) ?? SKILL_NODES[0];

  const highlightedSet = useMemo(() => {
    if (activeTrace) {
      return new Set(activeTrace.skills);
    }
    return new Set([activeNode.id, ...activeNode.neighbors]);
  }, [activeTrace, activeNode]);

  const activeEdgeKeys = useMemo(() => {
    const set = new Set<string>();
    if (activeTrace) {
      const traceSkills = new Set(activeTrace.skills);
      for (const edge of ALL_EDGES) {
        if (traceSkills.has(edge.a) && traceSkills.has(edge.b)) {
          set.add(edge.key);
        }
      }
      return set;
    }
    for (const edge of ALL_EDGES) {
      if (edge.a === activeNode.id || edge.b === activeNode.id) {
        set.add(edge.key);
      }
    }
    return set;
  }, [activeTrace, activeNode]);

  const handleSkillHover = (skill: string) => {
    if (activeTraceId) return;
    setSelectedSkill(skill);
  };

  const handleSkillSelect = (skill: string) => {
    setActiveTraceId(null);
    setSelectedSkill(skill);
  };

  return (
    <section
      id="services"
      className="relative bg-night border-b border-line py-[clamp(72px,9vw,128px)] px-[clamp(20px,5vw,64px)] overflow-hidden"
    >
      <SectionBackdrop variant="skills" />
      <div className="relative z-10 max-w-page mx-auto">
        <FadeIn delay={0} y={12} className="mb-10 sm:mb-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2>Technical Skills</h2>
            <p className="text-[0.9375rem] font-medium text-fg-3">
              28 skills · hover or select to trace links
            </p>
          </div>
          <p className="text-[1.25rem] text-fg-2 mt-3 max-w-[65ch]">
            Select any skill or project stack to see how languages, frameworks, and infrastructure wire together.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-6 lg:gap-8 items-start">
          {/* Left Column: Exact 7 Technical Skill Categories */}
          <div className="border-t border-line">
            {SKILL_CATEGORIES.map((item, i) => (
              <FadeIn
                key={item.number}
                delay={i * 0.03}
                y={10}
                className="py-5 border-b border-line"
              >
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[0.875rem] font-medium text-fg-3">
                      {item.number}
                    </span>
                    <h3 className="text-lg sm:text-xl font-semibold text-fg">
                      {item.category}
                    </h3>
                  </div>
                  <span className="text-[0.8125rem] text-fg-3">
                    {item.skills.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill) => {
                    const isPrimary = !activeTrace && selectedSkill === skill;
                    const isLit = highlightedSet.has(skill);
                    const isDimmed = !isLit;

                    return (
                      <button
                        key={skill}
                        type="button"
                        aria-pressed={isPrimary || (Boolean(activeTrace) && isLit)}
                        onMouseEnter={() => handleSkillHover(skill)}
                        onClick={() => handleSkillSelect(skill)}
                        className={`rounded-md border px-3 py-1.5 text-[0.875rem] font-medium transition-all duration-200 cursor-pointer ${
                          isPrimary
                            ? 'bg-vermilion border-vermilion text-on-vermilion -translate-y-0.5'
                            : isLit
                              ? 'bg-plum border-sand-fg text-fg'
                              : 'bg-surface border-line text-fg-2 hover:border-edge hover:text-fg'
                        } ${isDimmed ? 'opacity-50 hover:opacity-95' : 'opacity-100'}`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Right Column: Interactive Architecture Constellation & Live Detail Panel */}
          <div className="lg:sticky lg:top-6 rounded-xl border border-line bg-surface p-4 sm:p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[0.875rem] font-medium text-fg-2">
                {activeTrace ? `Build path · ${activeTrace.name}` : 'Architecture map'}
              </p>
              <span className="inline-flex items-center gap-2 rounded-md border border-line bg-raised px-2.5 py-1 text-[0.8125rem] font-medium text-sand-fg">
                <span className="h-2 w-2 rounded-full bg-vermilion" aria-hidden="true" />
                Live sync
              </span>
            </div>

            {/* Interactive SVG Skill Constellation */}
            <div className="rounded-xl border border-line bg-night p-2 sm:p-3 overflow-hidden">
              <svg
                viewBox="0 0 640 440"
                role="group"
                aria-label="Interactive skill connection graph"
                className="w-full h-auto block select-none"
              >
                {/* Edges */}
                {ALL_EDGES.map((edge) => {
                  const n1 = NODE_MAP.get(edge.a);
                  const n2 = NODE_MAP.get(edge.b);
                  if (!n1 || !n2) return null;
                  const isActiveEdge = activeEdgeKeys.has(edge.key);
                  const midX = (n1.x + n2.x) * 0.5;
                  const curveOffset = n1.x === n2.x ? -22 : (n1.y - n2.y) * 0.08;
                  const d = `M ${n1.x} ${n1.y} Q ${midX} ${(n1.y + n2.y) * 0.5 + curveOffset} ${n2.x} ${n2.y}`;

                  return (
                    <g key={edge.key}>
                      <path
                        d={d}
                        fill="none"
                        className={
                          isActiveEdge
                            ? activeTrace
                              ? 'stroke-sand-fg transition-all duration-200'
                              : 'stroke-vermilion transition-all duration-200'
                            : 'stroke-line transition-all duration-200'
                        }
                        strokeWidth={isActiveEdge ? 2.1 : 1}
                        strokeOpacity={isActiveEdge ? 0.85 : 0.45}
                      />
                      {isActiveEdge && !prefersReducedMotion && (
                        <path
                          d={d}
                          fill="none"
                          className={`skill-edge-animated ${
                            activeTrace ? 'stroke-vermilion' : 'stroke-sand-fg'
                          }`}
                          strokeWidth={1.6}
                          strokeOpacity={0.9}
                        />
                      )}
                    </g>
                  );
                })}

                {/* Nodes */}
                {SKILL_NODES.map((node) => {
                  const isPrimary = !activeTrace && selectedSkill === node.id;
                  const isLit = highlightedSet.has(node.id);
                  const isSelectedTrace = Boolean(activeTrace && isLit);

                  return (
                    <g
                      key={node.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${node.id} (${node.categoryName})`}
                      onMouseEnter={() => handleSkillHover(node.id)}
                      onClick={() => handleSkillSelect(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSkillSelect(node.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                      style={{ opacity: isLit ? 1 : 0.45, transition: 'opacity 220ms ease' }}
                    >
                      {isPrimary && !prefersReducedMotion && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={14}
                          fill="none"
                          className="stroke-vermilion skill-node-reticle"
                          strokeWidth={1.8}
                        />
                      )}

                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isPrimary ? 8 : isSelectedTrace ? 7 : isLit ? 6 : 4.5}
                        className={
                          isPrimary
                            ? 'fill-vermilion stroke-fg'
                            : isSelectedTrace
                              ? 'fill-vermilion stroke-sand-fg'
                              : isLit
                                ? 'fill-sand stroke-vermilion'
                                : 'fill-raised stroke-edge'
                        }
                        strokeWidth={isPrimary || isLit ? 1.8 : 1.2}
                      />

                      <text
                        x={node.x}
                        y={node.y + (node.y > 375 ? -13 : 20)}
                        textAnchor="middle"
                        className={`stroke-night ${
                          isPrimary
                            ? 'fill-vermilion font-semibold'
                            : isLit
                              ? 'fill-fg font-medium'
                              : 'fill-fg-3'
                        }`}
                        strokeWidth={4}
                        strokeLinejoin="round"
                        style={{
                          fontSize: isPrimary ? '11.5px' : '10.5px',
                          paintOrder: 'stroke fill',
                        }}
                      >
                        {node.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Active Detail & Project Build Trace Footer */}
            <motion.div
              key={activeTrace ? activeTrace.id : activeNode.id}
              initial={prefersReducedMotion ? false : { opacity: 0.6, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="rounded-xl border border-line bg-raised p-4 sm:p-5 space-y-3"
            >
              {activeTrace ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-md bg-vermilion px-2 py-0.5 text-[0.75rem] font-semibold text-on-vermilion">
                        STACK TRACE
                      </span>
                      <h4 className="text-lg font-semibold text-fg">
                        {activeTrace.name}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTraceId(null)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-edge px-2.5 py-1 text-[0.8125rem] font-medium text-fg-2 hover:text-fg hover:border-fg transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset
                    </button>
                  </div>
                  <p className="text-[0.9375rem] text-fg-2 leading-[1.5]">
                    {activeTrace.summary}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span className="text-[0.8125rem] font-medium text-sand-fg">
                      {activeTrace.skills.length} connected skills
                    </span>
                    <a
                      href={activeTrace.href}
                      className="link inline-flex items-center gap-1 text-[0.875rem] font-medium"
                    >
                      Jump to {activeTrace.name}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h4 className="text-lg font-semibold text-fg">
                        {activeNode.id}
                      </h4>
                      <span className="rounded-md border border-line bg-surface px-2 py-0.5 text-[0.75rem] font-medium text-sand-fg">
                        {activeNode.cadence}
                      </span>
                    </div>
                    <span className="text-[0.8125rem] font-medium text-fg-3">
                      {activeNode.neighbors.length} connected
                    </span>
                  </div>

                  <p className="text-[0.9375rem] text-fg-2 leading-[1.5]">
                    {activeNode.summary}
                  </p>

                  {activeNode.projects.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 text-[0.875rem]">
                      <span className="text-fg-3">Built with in</span>
                      {activeNode.projects.map((proj, idx) => (
                        <React.Fragment key={proj.name}>
                          <a href={proj.href} className="link font-medium">
                            {proj.name}
                          </a>
                          {idx < activeNode.projects.length - 1 ? <span className="text-fg-3">·</span> : null}
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                </>
              )}

              {/* Project Stack Trace Switcher */}
              <div className="border-t border-line pt-3 flex flex-wrap items-center gap-2">
                <span className="text-[0.75rem] font-semibold tracking-wider uppercase text-fg-3 mr-1">
                  Trace
                </span>
                {PROJECT_TRACES.map((trace) => {
                  const isTraceActive = activeTraceId === trace.id;
                  return (
                    <button
                      key={trace.id}
                      type="button"
                      aria-pressed={isTraceActive}
                      onClick={() =>
                        setActiveTraceId((prev) => (prev === trace.id ? null : trace.id))
                      }
                      className={`rounded-md border px-2.5 py-1 text-[0.8125rem] font-medium transition-colors cursor-pointer ${
                        isTraceActive
                          ? 'bg-vermilion border-vermilion text-on-vermilion'
                          : 'bg-surface border-line text-fg-2 hover:border-edge hover:text-fg'
                      }`}
                    >
                      {trace.name}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
