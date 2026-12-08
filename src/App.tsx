import './App.css';
import { AboutSection } from './components/sections/AboutSection';
import { IntroSection } from './components/sections/IntroSection/introSection';

function App() {
  return (
    <>
      <div>
        <IntroSection />
        <AboutSection />
      </div>
    </>
  )
}

export default App