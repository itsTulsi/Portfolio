import React from 'react';
import { FadeIn } from './FadeIn';

interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

const SKILLS_AND_EXPERIENCE: ServiceItem[] = [
  {
    number: '01',
    name: 'Frontend & Web',
    description:
      'Building responsive, accessible interfaces with React 18, Next.js, TypeScript, Vite, TanStack Query, HTML5, CSS3, and Tailwind CSS -- refined as a Web Developer at SRM Insider Community & dBug Labs.',
  },
  {
    number: '02',
    name: 'AI & Agent Systems',
    description:
      'Engineering Agentic AI workflows, Model Context Protocol (MCP) capability-graph security, and hybrid pipelines with Gemini, Groq Vision, local Ollama, and Tesseract OCR.',
  },
  {
    number: '03',
    name: 'Backend & Databases',
    description:
      'Designing Java 21 / Spring Boot (Spring Security, JPA, Flyway), Node.js, REST & SSE APIs backed by Supabase, PostgreSQL 17 (including pgvector semantic search), MySQL, and core DBMS architecture.',
  },
  {
    number: '04',
    name: 'Cloud & DevOps',
    description:
      'Shipping and automating software with Git/GitHub, GitHub Actions, CI/CD pipelines, Docker, Linux, C/C++, Python, and Java -- specializing in Cloud Computing at SRMIST.',
  },
  {
    number: '05',
    name: 'Wins & Leadership',
    description:
      '1st Place at NitroStack x MCP Buildathon (806 participants), 3rd Place at The Last Commit Agentic AI Hackathon, Top 12 at Kernel Panic GDG SRM, 1st Place at Techknow, plus Placfv\'s Corporate & Aaruush Committee Member.',
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Skills
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {SKILLS_AND_EXPERIENCE.map((item, i) => (
          <FadeIn
            key={item.number}
            delay={i * 0.1}
            y={30}
            className="flex items-start gap-6 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12 border-t first:border-t-0"
            style={{ borderColor: 'rgba(12, 12, 12, 0.15)' }}
          >
            <span
              className="font-black leading-none text-[#0C0C0C] shrink-0"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {item.number}
            </span>

            <div className="flex flex-col gap-2 sm:gap-3 pt-1 sm:pt-2">
              <h3
                className="font-medium uppercase text-[#0C0C0C] leading-tight"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
              >
                {item.name}
              </h3>
              <p
                className="font-light leading-relaxed max-w-2xl text-[#0C0C0C] opacity-60"
                style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
              >
                {item.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};
