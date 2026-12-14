import './App.css';
import { AboutSection } from '@/components/sections/AboutSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { IntroSection } from '@/components/sections/IntroSection/introSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection/ProjectsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ContactSection } from '@/components/sections/ContactSection';

function App() {
  return (
    <>
      <div>
        <IntroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </div>
    </>
  );
}

export default App;
