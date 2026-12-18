import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedProjects } from './components/SelectedProjects';
import { EntrepreneurshipSection } from './components/EntrepreneurshipSection';
import { Skills } from './components/Skills';
import { ProfessionalExperiences } from './components/ProfessionalExperiences';
import { About } from './components/About';
import { Journey } from './components/Journey';
import { Transcripts } from './components/Transcripts';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080B12] text-[#F8FAFC] selection:bg-[#168FFF]/30 selection:text-[#22D3EE]">
        <a href="#main-content" className="sr-only fixed left-4 top-4 z-[100] rounded-lg bg-[#168FFF] px-4 py-2 text-sm font-semibold text-white focus:not-sr-only">
          Aller au contenu principal
        </a>
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        <main id="main-content" tabIndex={-1}>
          <Hero onOpenResume={() => setIsResumeOpen(true)} />
          <SelectedProjects />
          <Skills />
          <ProfessionalExperiences />
          <About />
          <Journey />
          <Transcripts />
          <EntrepreneurshipSection />
          <Contact onOpenResume={() => setIsResumeOpen(true)} />
        </main>

        <Footer />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
