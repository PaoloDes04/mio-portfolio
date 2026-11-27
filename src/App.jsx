import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ResearchSpotlight from './components/ResearchSpotlight';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#06090F] text-slate-300 relative selection:bg-cyan-400/25 selection:text-cyan-200">
      {/* Ambient architectural backdrop */}
      <div className="fixed inset-0 bg-arch-grid pointer-events-none z-0" />
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 70% 45% at 50% 0%, rgba(34, 211, 238, 0.08), transparent 70%)',
        }}
      />

      <Navbar />

      <main className="relative z-10 max-w-6xl mx-auto px-6 space-y-24 sm:space-y-32 pb-8">
        <Hero />
        <ResearchSpotlight />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </div>
  );
}
