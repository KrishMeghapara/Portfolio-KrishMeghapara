import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';
import { EMAIL } from '../constants';

export default function Contact({ recruiterMode }) {
  const [copied, setCopied] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [copiedTemplate, setCopiedTemplate] = useState('');

  const copyEmail = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.warn('Clipboard write failed');
    }
  };

  const emailTemplates = [
    {
      name: 'Interview Offer',
      subject: 'Interview invitation: Full-Stack Developer opportunities',
      body: 'Hi Krish,\n\nI was reviewing your full-stack developer portfolio and was impressed by your SPMS and CardioPredict projects. We would love to invite you to schedule a preliminary conversation regarding active internship/full-time engineering roles in our team.\n\nWarmly,\n[Hiring Team / Recruiter]'
    },
    {
      name: 'Project Collaboration',
      subject: 'Full Stack project integration query',
      body: 'Hi Krish,\n\nI saw your work with React and ASP.NET Core API routing. I am currently launching a collaborative integration project and would love to connect to discuss working together.\n\nBest,\n[Your Name]'
    },
    {
      name: 'General Connection',
      subject: 'Outreach from Krish\'s portfolio',
      body: 'Hi Krish,\n\nI wanted to reach out and say excellent work on your monochrome Apple-styled portfolio. I would love to connect and keep track of your graduation milestones leading up to 2027.\n\nBest regards,\n[Your Name]'
    }
  ];

  const handleCopyTemplate = async (template) => {
    const fullText = `Subject: ${template.subject}\n\n${template.body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedTemplate(template.name);
      setShowDropdown(false);
      setTimeout(() => setCopiedTemplate(''), 2500);
    } catch {
      console.warn('Clipboard write failed');
    }
  };

  // Close dropdown on outside click
  const dropdownRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showDropdown]);

  const contactLinks = [
    {
      label: 'Email',
      icon: copied ? <Check className="w-4 h-4 text-green-500 animate-scale" /> : <Mail className="w-4 h-4" />,
      url: '#',
      isCopy: true,
    },
    {
      label: 'GitHub',
      icon: <GithubIcon className="w-4 h-4" />,
      url: 'https://github.com/KrishMeghapara',
      isCopy: false,
    },
    {
      label: 'LinkedIn',
      icon: <LinkedinIcon className="w-4 h-4" />,
      url: 'https://linkedin.com/in/krishmeghapara',
      isCopy: false,
    },
  ];

  return (
    <section id="contact" className="py-32 sm:py-40 px-6 bg-white border-t border-[#e5e5e5] relative overflow-hidden select-none">
      
      {/* Visual background details */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[600px] h-[600px] rounded-full border border-gray-50/50 dot-grid opacity-60" />
      </div>

      <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-10 relative z-10">
        
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-2"
        >
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest">06 / Contact</span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#0a0a0a] tracking-tight leading-tight mt-2">
            Let's Build Something Together
          </h2>
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-base sm:text-lg text-gray-500 font-light max-w-lg leading-relaxed"
        >
          I am currently open to internships, full-time roles, and interesting collaborative projects. Feel free to reach out through any of these platforms!
        </motion.p>

        {/* Action Pills Container */}
        <div className="flex flex-col items-center gap-4 mt-4 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            {contactLinks.map((link) => {
              const isEmail = link.isCopy;
              const isHighlighted = recruiterMode && isEmail;

              const pillClasses = `relative overflow-hidden group px-6 py-3 border rounded-full flex items-center gap-2.5 text-sm font-semibold transition-all duration-300 z-10 bg-white cursor-pointer select-none ${
                isHighlighted 
                  ? 'border-indigo-600 text-indigo-600 shadow-md shadow-indigo-600/10 scale-105 animate-pulse motion-reduce:animate-none' 
                  : 'border-[#e5e5e5] text-gray-500 hover:border-black'
              }`;

              if (isEmail) {
                return (
                  <div key={link.label} className="relative flex items-center gap-2">
                    {/* Copy Email Button */}
                    <button
                      onClick={copyEmail}
                      className={pillClasses}
                    >
                      <span className="absolute inset-0 bg-[#0a0a0a] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out -z-10" />
                      <span className="group-hover:text-white transition-colors duration-300 flex items-center gap-2">
                        {link.icon}
                        {copied ? 'Email Copied!' : 'Copy Email'}
                      </span>
                      {!copied && <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />}
                    </button>

                    {/* Template Composer Dropdown Toggle */}
                    <div className="relative" ref={dropdownRef}>
                      <button
                        onClick={() => setShowDropdown(!showDropdown)}
                        className="px-3.5 py-3 border border-[#e5e5e5] hover:border-black rounded-full bg-white hover:bg-gray-50 text-gray-500 hover:text-black flex items-center gap-1.5 text-sm font-semibold cursor-pointer transition-all duration-300"
                        title="Prepare email template"
                      >
                        <span>Template</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${showDropdown ? 'rotate-180' : ''}`} />
                      </button>

                      {/* Dropdown Options */}
                      <AnimatePresence>
                        {showDropdown && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 5, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            transition={{ duration: 0.15 }}
                            className="absolute left-0 mt-2 w-52 bg-white border border-[#e5e5e5] rounded-xl shadow-xl z-20 overflow-hidden text-left"
                          >
                            <div className="p-2 text-[10px] font-bold text-gray-400 border-b border-gray-100 uppercase tracking-wider">
                              Choose template to copy
                            </div>
                            <ul className="list-none p-0 m-0">
                              {emailTemplates.map((template) => (
                                <li key={template.name}>
                                  <button
                                    onClick={() => handleCopyTemplate(template)}
                                    className="w-full px-4 py-3 text-xs text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/50 text-left transition-colors font-medium border-b border-gray-50 last:border-b-0 cursor-pointer"
                                  >
                                    {template.name}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={pillClasses}
                >
                  <span className="absolute inset-0 bg-[#0a0a0a] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out -z-10" />
                  <span className="group-hover:text-white transition-colors duration-300 flex items-center gap-2">
                    {link.icon}
                    {link.label}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </a>
              );
            })}
          </motion.div>

          {/* Copy Notification Toast */}
          <AnimatePresence>
            {copiedTemplate && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="inline-flex items-center gap-2 px-4 py-2 border border-green-200 bg-green-50 text-green-700 text-xs font-semibold rounded-full shadow-sm"
              >
                <Check className="w-4 h-4 text-green-600" />
                Copied "{copiedTemplate}" Template!
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
