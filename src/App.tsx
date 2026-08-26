import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { BackgroundGrid } from './components/common/BackgroundGrid';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { TerminalModal } from './components/terminal/TerminalModal';
import { ProjectDetailsModal } from './components/modals/ProjectDetailsModal';
import { Project } from './types';

export const App: React.FC = () => {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Global hotkey: Ctrl+K or Cmd+K to toggle Terminal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setTerminalOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 relative transition-colors duration-300">
        {/* Subtle Cyber Grid & Ambient Glow Background */}
        <BackgroundGrid />

        {/* Sticky Blurred Navbar */}
        <Navbar onOpenTerminal={() => setTerminalOpen(true)} />

        {/* Main Content Sections */}
        <main className="relative z-10">
          <Hero onOpenTerminal={() => setTerminalOpen(true)} />
          <About />
          <Skills />
          <Projects onSelectProject={(p) => setSelectedProject(p)} />
          <Experience />
          <Contact />
        </main>

        {/* Clean Engineering Footer */}
        <Footer />

        {/* Interactive CLI Terminal Modal (Ctrl + K) */}
        <TerminalModal
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
        />

        {/* Full Architecture Case Study Modal */}
        <ProjectDetailsModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </ThemeProvider>
  );
};

export default App;
