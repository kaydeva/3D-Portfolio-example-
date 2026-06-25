import { Cursor } from './components/Cursor';
import { FadeIn } from './components/FadeIn';
import { ContactButton } from './components/ContactButton';
import { LiveProjectButton } from './components/LiveProjectButton';
import { HeroSection } from './sections/HeroSection';
import { MarqueeSection } from './sections/MarqueeSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ScrollProgress } from './components/ScrollProgress';

function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0C0C0C] text-[#D7E2EA] font-sans">
      <ScrollProgress />
      <Cursor />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_center,_rgba(255,122,47,0.18),_transparent_38%)] opacity-60 blur-3xl" />
      <main className="relative overflow-x-clip">
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
      </main>
    </div>
  );
}

export default App;
