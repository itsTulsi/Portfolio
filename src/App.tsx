import { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { SayHelloSection } from './components/SayHelloSection';
import { ContactModal } from './components/ContactModal';
import { MascotCursor } from './components/MascotCursor';

export function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div
      className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ overflowX: 'clip' }}
    >
      <MascotCursor />
      <HeroSection onContactClick={() => setContactOpen(true)} />
      <MarqueeSection />
      <AboutSection />
      <ExperienceSection />
      <ServicesSection />
      <ProcessSection />
      <ProjectsSection />
      <CertificationsSection />
      <SayHelloSection onContactClick={() => setContactOpen(true)} />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

export default App;
