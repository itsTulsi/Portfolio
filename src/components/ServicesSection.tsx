import React from 'react';
import { FadeIn } from './FadeIn';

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

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="bg-night border-b border-line py-[clamp(72px,9vw,128px)] px-[clamp(20px,5vw,64px)]"
    >
      <div className="max-w-page mx-auto">
        <FadeIn delay={0} y={12} className="mb-10 sm:mb-14">
          <h2>Technical Skills</h2>
        </FadeIn>

        <div className="border-t border-line">
          {SKILL_CATEGORIES.map((item, i) => (
            <FadeIn
              key={item.number}
              delay={i * 0.04}
              y={12}
              className="grid grid-cols-1 md:grid-cols-[72px_300px_1fr] items-baseline gap-3 md:gap-8 py-6 sm:py-7 border-b border-line"
            >
              <span className="text-[1rem] font-medium text-fg-3">
                {item.number}
              </span>

              <h3 className="text-xl sm:text-2xl font-semibold text-fg">
                {item.category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <span key={skill} className="tag text-fg font-medium bg-surface">
                    {skill}
                  </span>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
