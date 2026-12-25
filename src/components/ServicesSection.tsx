import React from 'react';
import { FadeIn } from './FadeIn';

interface ProjectRef {
  name: string;
  href: string;
}

interface SkillArea {
  number: string;
  area: string;
  tools: string;
  usedIn: ProjectRef[];
}

const SKILL_AREAS: SkillArea[] = [
  {
    number: '01',
    area: 'Frontend',
    tools: 'React, Next.js, TypeScript',
    usedIn: [
      { name: 'Setl-it', href: '#project-setl-it' },
      { name: 'Recallify', href: '#project-recallify' },
      { name: 'EcoScan', href: '#project-ecoscan' },
      { name: 'Aegis', href: '#project-aegis' },
    ],
  },
  {
    number: '02',
    area: 'AI and agents',
    tools: 'MCP, Gemini, Groq Vision, Ollama',
    usedIn: [
      { name: 'Aegis', href: '#project-aegis' },
      { name: 'Recallify', href: '#project-recallify' },
      { name: 'EcoScan', href: '#project-ecoscan' },
    ],
  },
  {
    number: '03',
    area: 'Backend',
    tools: 'Java 21, Spring Boot, SSE, WebSockets',
    usedIn: [
      { name: 'Setl-it', href: '#project-setl-it' },
      { name: 'EcoScan', href: '#project-ecoscan' },
    ],
  },
  {
    number: '04',
    area: 'Data',
    tools: 'PostgreSQL, pgvector, IndexedDB',
    usedIn: [
      { name: 'Setl-it', href: '#project-setl-it' },
      { name: 'Recallify', href: '#project-recallify' },
    ],
  },
  {
    number: '05',
    area: 'Delivery',
    tools: 'Docker, Flyway',
    usedIn: [{ name: 'Setl-it', href: '#project-setl-it' }],
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="bg-night border-b border-line py-[clamp(72px,9vw,128px)] px-[clamp(20px,5vw,64px)]"
    >
      <div className="max-w-page mx-auto">
        <FadeIn delay={0} y={12} className="mb-10 sm:mb-14">
          <h2>Skills</h2>
          <p className="text-[1.25rem] text-fg-2 mt-3 max-w-[65ch]">
            Only what I&apos;ve used in something real.
          </p>
        </FadeIn>

        <div className="border-t border-line">
          {SKILL_AREAS.map((item, i) => (
            <FadeIn
              key={item.number}
              delay={i * 0.05}
              y={12}
              className="grid grid-cols-1 md:grid-cols-[72px_240px_1fr] items-baseline gap-3 md:gap-8 py-6 sm:py-7 border-b border-line"
            >
              <span className="text-[1rem] font-medium text-fg-3">
                {item.number}
              </span>

              <h3 className="text-2xl sm:text-3xl font-semibold text-fg">
                {item.area}
              </h3>

              <div className="flex flex-col gap-1.5">
                <p className="text-[1.0625rem] text-fg font-medium">
                  {item.tools}
                </p>
                <p className="text-[0.9375rem] text-fg-3">
                  Used in{' '}
                  {item.usedIn.map((proj, idx) => (
                    <React.Fragment key={proj.name}>
                      <a href={proj.href} className="link">
                        {proj.name}
                      </a>
                      {idx < item.usedIn.length - 1 ? ', ' : ''}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.15} y={12}>
          <p className="text-[1.0625rem] text-fg-2 max-w-[70ch] mt-8">
            Also comfortable with Tailwind CSS, Node.js, Python, C++, MySQL, Linux and GitHub Actions.
          </p>
        </FadeIn>
      </div>
    </section>
  );
};
