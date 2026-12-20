import { useMemo } from 'react';
import { NAV_LINKS } from './data/portfolioData';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useScrollSpy } from './hooks/useScrollSpy';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Coursework from './components/Coursework';
import Achievements from './components/Achievements';
import ResumeBand from './components/ResumeBand';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

/**
 * Root App component assembling the concise 8-section Editorial Engineering Monograph.
 * Content and configuration live in `src/data/portfolioData.js`.
 */
export default function App() {
  const sectionIds = useMemo(() => NAV_LINKS.map((link) => link.id), []);
  const activeSection = useScrollSpy(sectionIds);
  useScrollReveal();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Coursework />
        <Achievements />
        <ResumeBand />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
