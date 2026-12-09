import './App.css';
import { AboutSection } from './components/sections/AboutSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { IntroSection } from './components/sections/IntroSection/introSection';
import { SkillsSection } from './components/sections/SkillsSection';

function App() {
  return (
    <>
      <div>
        <IntroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
      </div>
    </>
  )
}

export default App