import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { scroller } from 'react-scroll';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import WhyMe from './components/WhyMe';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Scroll Progress Setup
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 150, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };

    const handleKeyDown = (e) => {
      const el = document.activeElement;
      if (
        el.tagName === 'INPUT' ||
        el.tagName === 'TEXTAREA' ||
        el.tagName === 'SELECT' ||
        el.isContentEditable ||
        el.getAttribute('role') === 'textbox'
      ) return;

      const key = e.key.toLowerCase();
      if (key === 'a') {
        scroller.scrollTo('about', { smooth: true, duration: 500 });
      } else if (key === 's') {
        scroller.scrollTo('skills', { smooth: true, duration: 500 });
      } else if (key === 'p') {
        scroller.scrollTo('projects', { smooth: true, duration: 500 });
      } else if (key === 'c') {
        scroller.scrollTo('contact', { smooth: true, duration: 500 });
      } else if (key === 'r') {
        const link = document.createElement('a');
        link.href = '/KrishMeghapara_Resume.pdf';
        link.download = 'Krish_Meghapara_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-white">
      {/* Scroll Progress Line at Top */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-indigo-600 z-[1000] origin-left pointer-events-none"
        style={{ scaleX }}
      />

      {/* Global Interactive Custom Cursor */}
      <CustomCursor />

      {/* Recruiter Scan Mode Switch */}
      <div className="fixed top-6 right-6 z-[999]">
        <button
          onClick={() => setRecruiterMode(!recruiterMode)}
          className={`px-4 py-2 border rounded-full text-xs font-bold tracking-tight shadow-md transition-all flex items-center gap-2 cursor-pointer select-none ${
            recruiterMode
              ? 'bg-[#0a0a0a] text-white border-[#0a0a0a] shadow-indigo-500/20'
              : 'bg-white/90 backdrop-blur-md text-gray-700 border-[#e5e5e5] hover:border-black'
          }`}
        >
          <span className={`w-2 h-2 rounded-full transition-colors ${recruiterMode ? 'bg-green-400 animate-pulse' : 'bg-gray-300'}`} />
          {recruiterMode ? 'Recruiter Scan: ON' : 'Recruiter Scan'}
        </button>
      </div>

      {/* Floating Header Navigation */}
      <Navbar />

      {/* Main Flow Layout */}
      <main className="w-full relative">
        <Hero recruiterMode={recruiterMode} />
        <About recruiterMode={recruiterMode} />
        <Skills recruiterMode={recruiterMode} />
        <Projects recruiterMode={recruiterMode} />
        <WhyMe recruiterMode={recruiterMode} />
        <Achievements recruiterMode={recruiterMode} />
        <Contact recruiterMode={recruiterMode} />
      </main>

      {/* Back to Top Floating Arrow */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            onClick={() => scroller.scrollTo('hero', { smooth: true, duration: 500 })}
            className="fixed bottom-6 right-6 z-[998] p-3 rounded-full border border-[#e5e5e5] bg-white/95 backdrop-blur-md text-gray-500 hover:text-black hover:border-black shadow-md cursor-pointer flex items-center justify-center transition-all select-none"
            title="Scroll to Top"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Minimal Footer */}
      <Footer />
    </div>
  );
}
