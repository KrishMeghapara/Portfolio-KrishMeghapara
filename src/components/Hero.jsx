import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { ArrowRight, Download, Mail, Check } from 'lucide-react';
import { EMAIL } from '../constants';

const roles = ["Full Stack Developer.", "Problem Solver.", "Builder."];

export default function Hero({ recruiterMode }) {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);

    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      };
      const formatted = new Intl.DateTimeFormat('en-US', options).format(now);
      setLocalTime(`${formatted} (IST)`);
    };
    updateTime();
    const clockInterval = setInterval(updateTime, 30000);

    return () => {
      clearInterval(interval);
      clearInterval(clockInterval);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.warn('Clipboard write failed');
    }
  };

  // Title container animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1], // easeOutExpo
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[95vh] flex flex-col justify-center items-center px-6 overflow-hidden bg-white dot-grid select-none"
    >
      {/* Slow Floating Subtle Shapes - Hidden in Recruiter Mode */}
      <AnimatePresence>
        {!recruiterMode && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 pointer-events-none overflow-hidden"
            >
              <motion.div
                animate={{
                  x: [0, 40, -20, 0],
                  y: [0, -30, 20, 0],
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-[20%] left-[15%] w-72 h-72 rounded-full border border-gray-100/50 bg-[#fbfbfb]/30 pointer-events-none"
              />
              <motion.div
                animate={{
                  x: [0, -30, 30, 0],
                  y: [0, 40, -30, 0],
                }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-[20%] right-[10%] w-96 h-96 rounded-full border border-gray-100 bg-[#fafafa]/40 pointer-events-none"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Hero Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl text-center flex flex-col items-center gap-6"
      >
        {/* Subtle Badge + Local Time */}
        <motion.div
          variants={itemVariants}
          className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-1.5 rounded-full border border-[#e5e5e5] bg-[#f5f5f5] text-xs font-semibold text-gray-500 tracking-tight"
        >
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            Active
          </div>
          <span className="text-gray-300">|</span>
          <span className="font-medium text-gray-400">Local Time: {localTime || 'Calculating...'}</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-[#0a0a0a] tracking-tight leading-[1.08]"
        >
          Hi, I'm Krish Meghapara
        </motion.h1>

        {/* Subtitle - Role Cycler */}
        <motion.div
          variants={itemVariants}
          className="h-10 sm:h-12 md:h-16 flex items-center justify-center overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={currentRoleIndex}
              initial={{ y: 25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -25, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-xl sm:text-2xl md:text-4xl font-semibold text-indigo-600 tracking-tight"
            >
              {roles[currentRoleIndex]}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        {/* One-liner */}
        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg md:text-xl text-gray-500 max-w-xl mx-auto leading-relaxed font-light"
        >
          I build scalable, modern web applications that solve real problems.
        </motion.p>

        {/* Actions */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto"
        >
          {recruiterMode ? (
            <>
              <a
                href="/KrishMeghapara_Resume.pdf"
                download="Krish_Meghapara_Resume.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#0a0a0a] text-white font-semibold text-sm rounded-lg hover:shadow-[0_8px_30px_rgba(99,102,241,0.2)] hover:bg-black transition-all border border-black animate-bounce motion-reduce:animate-none"
              >
                <Download className="w-4 h-4" />
                Download Resume (PDF)
              </a>
              <button
                onClick={copyEmail}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white border border-indigo-600 text-indigo-600 font-semibold text-sm rounded-lg hover:bg-indigo-50/50 transition-all cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Mail className="w-4 h-4" />}
                {copied ? 'Email Copied!' : 'Copy Email'}
              </button>
            </>
          ) : (
            <>
              <Link
                to="projects"
                smooth={true}
                duration={500}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#0a0a0a] text-white font-medium text-sm rounded-lg hover:shadow-[0_4px_20px_rgba(0,0,0,0.1)] hover:bg-black transition-all cursor-pointer group"
              >
                View My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href="/KrishMeghapara_Resume.pdf"
                download="Krish_Meghapara_Resume.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white border border-[#e5e5e5] text-[#0a0a0a] font-medium text-sm rounded-lg hover:border-[#0a0a0a] transition-all group"
              >
                Download Resume
                <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </a>
            </>
          )}
        </motion.div>
      </motion.div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs text-gray-400 font-light"
        aria-hidden="true"
      >
        Scroll to explore
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-1 h-3 rounded-full bg-gray-300"
        />
      </motion.div>

      {/* Floating Keyboard Shortcuts Cheatsheet (Desktop Only) */}
      <div className="fixed bottom-6 left-6 z-[998] hidden lg:block select-none pointer-events-none" role="note" aria-label="Keyboard shortcuts">
        <div className="bg-white/80 backdrop-blur-md border border-[#e5e5e5] px-3.5 py-2.5 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] text-[10px] text-gray-500 font-medium tracking-tight flex flex-col gap-1.5">
          <span className="text-[#0a0a0a] font-bold block mb-0.5">Quick Shortcuts</span>
          <div className="flex gap-3.5">
            <span><kbd className="px-1.5 py-0.5 border border-gray-300 rounded bg-gray-50 font-bold text-gray-700 mr-1 shadow-sm">A</kbd>About</span>
            <span><kbd className="px-1.5 py-0.5 border border-gray-300 rounded bg-gray-50 font-bold text-gray-700 mr-1 shadow-sm">S</kbd>Skills</span>
            <span><kbd className="px-1.5 py-0.5 border border-gray-300 rounded bg-gray-50 font-bold text-gray-700 mr-1 shadow-sm">P</kbd>Projects</span>
            <span><kbd className="px-1.5 py-0.5 border border-gray-300 rounded bg-gray-50 font-bold text-gray-700 mr-1 shadow-sm">C</kbd>Contact</span>
            <span><kbd className="px-1.5 py-0.5 border border-gray-300 rounded bg-gray-50 font-bold text-gray-700 mr-1 shadow-sm">R</kbd>Resume</span>
          </div>
        </div>
      </div>
    </section>
  );
}
