import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function Counter({ value, trigger }) {
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value, 10) || 0;
  const suffix = value.replace(/[0-9]/g, '');

  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const end = numericValue;
    const duration = 1000; // 1 second
    const stepTime = 20; // 50 updates/sec
    const steps = duration / stepTime;
    const increment = end / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [trigger, numericValue]);

  return <span>{trigger ? count : 0}{suffix}</span>;
}

export default function About({ recruiterMode }) {
  const [inView, setInView] = useState(false);

  const stats = [
    { value: '3+', label: 'Projects Built' },
    { value: '5+', label: 'Core Technologies' },
    { value: '1', label: 'Goal: Build Things That Matter' },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 px-6 bg-white border-t border-[#e5e5e5]">
      <div className="max-w-4xl mx-auto flex flex-col gap-12">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-2"
        >
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest">01 / About Me</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a0a0a] tracking-tight">
            Engineering experiences, not just interfaces.
          </h2>
        </motion.div>

        {/* Biography Paragraph - Dimmed in Recruiter Mode */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          animate={{
            opacity: recruiterMode ? 0.4 : 1,
          }}
          className="text-base sm:text-lg md:text-xl text-gray-500 font-light leading-relaxed max-w-3xl transition-opacity"
        >
          I am a Computer Science student at <strong className="text-[#0a0a0a] font-medium">Darshan University</strong> (Graduating 2027) with a deep passion for full-stack engineering. I enjoy bridging the gap between clean backends and high-fidelity frontends to create products that feel organic and perform flawlessly.
        </motion.p>

        {/* Stats Row */}
        <motion.div 
          onViewportEnter={() => setInView(true)}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
              whileHover={{ y: -6, borderColor: '#0a0a0a' }}
              animate={{
                borderColor: recruiterMode ? '#6366f1' : '#e5e5e5',
                borderWidth: recruiterMode ? '2px' : '1px',
                scale: recruiterMode ? 1.02 : 1,
                boxShadow: recruiterMode ? '0 10px 30px -10px rgba(99, 102, 241, 0.15)' : 'none',
              }}
              className="interactive-card p-8 bg-[#f5f5f5] border rounded-xl flex flex-col justify-between h-40 transition-all select-none"
            >
              <span className="text-4xl font-extrabold text-[#0a0a0a] tracking-tight">
                <Counter value={stat.value} trigger={inView} />
              </span>
              <span className="text-sm text-gray-500 font-medium">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
