import { motion } from 'framer-motion';
import { Layers, Zap, Target } from 'lucide-react';

export default function WhyMe({ recruiterMode }) {
  const points = [
    {
      icon: <Layers className="w-6 h-6 text-indigo-400" />,
      title: 'Full Stack Thinking',
      description: "I don't just build UIs or APIs. I think in systems. From database structure to service layering to client interaction, I ensure every layer integrates efficiently.",
      slideFrom: 'left',
    },
    {
      icon: <Zap className="w-6 h-6 text-indigo-400" />,
      title: 'Fast Learner',
      description: 'From React to ASP.NET Core to Machine Learning pipelines — I pick up what the project needs. I adapt quickly to solve complex problems and build features.',
      slideFrom: 'right',
    },
    {
      icon: <Target className="w-6 h-6 text-indigo-400" />,
      title: 'Clean Code, Real Impact',
      description: "I write code that's readable, scalable, and built for the long run. I focus on industry best practices, performance, and writing software that developers love to maintain.",
      slideFrom: 'left',
    },
  ];

  return (
    <section id="whyme" className="py-28 sm:py-36 px-6 bg-[#0a0a0a] text-white relative overflow-hidden dot-grid-dark">
      {/* Background radial highlight */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at center, rgba(49, 46, 129, 0.1) 0%, transparent 60%)' }} />

      <div className="max-w-4xl mx-auto flex flex-col gap-20 relative z-10">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-2 text-center items-center"
        >
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">04 / My Philosophy</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Why Work With Me?
          </h2>
        </motion.div>

        {/* Horizontal Cards Layout */}
        <div className="flex flex-col gap-8">
          {points.map((point, idx) => {
            const isLeft = point.slideFrom === 'left';
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, x: isLeft ? -80 : 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ type: 'spring', damping: 25, stiffness: 180, delay: 0.1 }}
                whileHover={{ scale: 1.02, borderColor: '#ffffff' }}
                className="interactive-card flex flex-col md:flex-row items-start md:items-center gap-6 p-8 bg-[#121212] border border-[#262626] rounded-xl transition-all duration-300 select-none cursor-default"
              >
                {/* Circular Icon Wrapper */}
                <div className="p-4 bg-indigo-950/40 rounded-xl border border-indigo-900/30 flex items-center justify-center shrink-0">
                  {point.icon}
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    {point.title}
                  </h3>
                  <p className={`text-sm sm:text-base text-gray-400 font-light leading-relaxed transition-opacity duration-300 ${recruiterMode ? 'opacity-40' : 'opacity-100'}`}>
                    {point.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
