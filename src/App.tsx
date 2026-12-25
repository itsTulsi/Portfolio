import { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { SayHelloSection } from './components/SayHelloSection';
import { ContactModal } from './components/ContactModal';
import { MascotCursor } from './components/MascotCursor';

export function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-night text-fg-2 overflow-x-clip">
      <MascotCursor />
      <HeroSection onContactClick={() => setContactOpen(true)} />
      <MarqueeSection />
      <ProjectsSection />
      <CertificationsSection />
      <AboutSection />
      <ExperienceSection />
      <ServicesSection />
      <ProcessSection />
      <SayHelloSection onContactClick={() => setContactOpen(true)} />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

export default App;
