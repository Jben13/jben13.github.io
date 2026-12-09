import './App.css';
import { AboutSection } from './components/sections/AboutSection';
import { IntroSection } from './components/sections/IntroSection/introSection';
import { SkillsSection } from './components/sections/SkillsSection';

function App() {
  return (
    <>
      <div>
        <IntroSection />
        <AboutSection />
        <SkillsSection />
      </div>
    </>
  )
}

export default App