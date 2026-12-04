import { useState } from 'react';
import { HeroSection } from './sections/HeroSection';
import { MarqueeSection } from './sections/MarqueeSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { type ProjectItem } from './data/projects';
import { ContactModal } from './components/ContactModal';
import { ProjectPreviewModal } from './components/ProjectPreviewModal';

export function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <main
      className="min-h-screen bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      <HeroSection onContactClick={() => setContactOpen(true)} />
      <MarqueeSection />
      <AboutSection onContactClick={() => setContactOpen(true)} />
      <ServicesSection />
      <ProjectsSection onSelectProject={setSelectedProject} />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
      <ProjectPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}

export default App;
