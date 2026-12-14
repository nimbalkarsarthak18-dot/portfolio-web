import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import SectionTracker from './components/SectionTracker';
import BackgroundCanvas from './components/BackgroundCanvas';
import Toast from './components/Toast';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import DataLab from './sections/DataLab';
import Projects from './sections/Projects';
import Certifications from './sections/Certifications';
import EngineeringLab from './sections/EngineeringLab';
import Journey from './sections/Journey';
import GitHubDashboard from './sections/GitHubDashboard';
import Contact from './sections/Contact';
import { useActiveSection } from './hooks/useActiveSection';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const sectionIds = ['hero', 'about', 'skills', 'datalab', 'projects', 'certifications', 'engineering-lab', 'journey', 'github', 'contact'];
  const activeSection = useActiveSection(sectionIds);
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3200);
  };

  return (
    <div className="portfolio-shell">
      <div className="noise-overlay" />
      <BackgroundCanvas />
      <CustomCursor />
      <AnimatePresence>{loading && <Preloader onComplete={() => setLoading(false)} />}</AnimatePresence>
      <Navbar activeSection={activeSection} />
      <SectionTracker activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Skills />
        <DataLab />
        <Projects />
        <Certifications />
        <EngineeringLab />
        <Journey />
        <GitHubDashboard />
        <Contact onShowToast={triggerToast} />
      </main>
      <Toast message={toastMessage} isVisible={toastVisible} onDismiss={() => setToastVisible(false)} />
    </div>
  );
}
