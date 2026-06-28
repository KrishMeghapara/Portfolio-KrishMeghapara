import { useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when navbar hides (user scrolls back to top)
  useEffect(() => {
    if (!isScrolled) {
      setIsMobileMenuOpen(false);
    }
  }, [isScrolled]);

  const navItems = [
    { label: 'About', target: 'about' },
    { label: 'Skills', target: 'skills' },
    { label: 'Projects', target: 'projects' },
    { label: 'Why Me', target: 'whyme' },
    { label: 'Education', target: 'education' },
    { label: 'Contact', target: 'contact' },
  ];

  const handleMobileLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <AnimatePresence>
      {isScrolled && (
        <motion.div
          initial={{ y: -80, x: '-50%', opacity: 0 }}
          animate={{ y: 0, x: '-50%', opacity: 1 }}
          exit={{ y: -80, x: '-50%', opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-xl"
        >
          <nav
            aria-label="Main navigation"
            className="bg-white/80 backdrop-blur-md border border-[#e5e5e5] px-6 py-3 rounded-full flex items-center justify-between shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
          >
            <Link
              to="hero"
              smooth={true}
              duration={500}
              className="font-bold text-[#0a0a0a] tracking-tight hover:opacity-75 transition-opacity select-none cursor-pointer text-sm"
            >
              KM.
            </Link>

            {/* Desktop / Tablet nav links — visible at md and above */}
            <ul className="hidden md:flex items-center gap-5 md:gap-6">
              {navItems.map((item) => (
                <li key={item.target}>
                  <Link
                    to={item.target}
                    smooth={true}
                    duration={500}
                    spy={true}
                    activeClass="text-[#0a0a0a] font-medium"
                    className="text-xs text-gray-500 hover:text-[#0a0a0a] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Hamburger toggle — visible below md */}
            <button
              className="md:hidden flex items-center justify-center text-[#0a0a0a] hover:opacity-75 transition-opacity"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </nav>

          {/* Mobile slide-down menu panel */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="md:hidden mt-2 overflow-hidden bg-white/80 backdrop-blur-md border border-[#e5e5e5] rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
              >
                <ul className="flex flex-col items-center gap-4 py-4">
                  {navItems.map((item) => (
                    <li key={item.target}>
                      <Link
                        to={item.target}
                        smooth={true}
                        duration={500}
                        spy={true}
                        activeClass="text-[#0a0a0a] font-medium"
                        className="text-sm text-gray-500 hover:text-[#0a0a0a] transition-colors cursor-pointer"
                        onClick={handleMobileLinkClick}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
