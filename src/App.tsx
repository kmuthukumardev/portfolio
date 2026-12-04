import { MotionConfig } from 'framer-motion';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { useActiveSection } from './hooks/useActiveSection';
import { AboutSection } from './sections/About/AboutSection';
import { AIEngineeringSection } from './sections/AIEngineering/AIEngineeringSection';
import { ContactSection } from './sections/Contact/ContactSection';
import { EducationSection } from './sections/Education/EducationSection';
import { ExperienceSection } from './sections/Experience/ExperienceSection';
import { ExpertiseSection } from './sections/Expertise/ExpertiseSection';
import { HeroSection } from './sections/Hero/HeroSection';
import { PhilosophySection } from './sections/Philosophy/PhilosophySection';
import { ProjectsSection } from './sections/Projects/ProjectsSection';
import { SecuritySection } from './sections/Security/SecuritySection';

const SECTION_IDS = [
  'hero',
  'about',
  'ai-engineering',
  'expertise',
  'experience',
  'projects',
  'security',
  'philosophy',
  'education',
  'contact',
];

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#101419] text-[#F3F1E9]">
        {/* Very subtle surface grain overlay */}
        <div
          className="noise-overlay pointer-events-none fixed inset-0 z-50 opacity-60"
          aria-hidden="true"
        />

        <Navbar activeSection={activeSection} />

        <main>
          <HeroSection />
          <AboutSection />
          <AIEngineeringSection />
          <ExpertiseSection />
          <ExperienceSection />
          <ProjectsSection />
          <SecuritySection />
          <PhilosophySection />
          <EducationSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
