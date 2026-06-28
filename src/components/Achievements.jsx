import { motion } from 'framer-motion';
import { Award, GraduationCap, PlusCircle } from 'lucide-react';

export default function Achievements({ recruiterMode }) {
  const achievements = [
    {
      title: 'State Level Tech Fest Participant',
      event: 'Code-A-Thon, Frolic 2025',
      description: 'Participated in a state-level competitive coding hackathon showcasing web engineering and problem-solving skills.',
      date: '2025',
    },
  ];

  const education = [
    {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'Darshan University',
      duration: '2023 – 2027',
      details: 'Focusing on core software engineering principles, databases, data structures, and full-stack development.',
    },
    {
      degree: 'Higher Secondary Certificate (12th)',
      institution: 'Sorath International School, Junagadh',
      duration: '2022 – 2023',
      details: 'Completed senior secondary schooling with a focus on science and computer application fundamentals.',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="education" className="py-24 sm:py-32 px-6 bg-white border-t border-[#e5e5e5]">
      <div className="max-w-4xl mx-auto flex flex-col gap-16">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-2"
        >
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest">05 / Milestones</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a0a0a] tracking-tight">
            Achievements & Education
          </h2>
        </motion.div>

        {/* Two Columns Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          {/* Left Column - Achievements */}
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-2.5 pb-2 border-b border-[#e5e5e5]">
              <Award className="w-5 h-5 text-[#0a0a0a]" />
              <h3 className="text-lg font-bold text-[#0a0a0a] tracking-tight">Achievements</h3>
            </div>

            <div className="relative pl-6 border-l border-[#e5e5e5] flex flex-col gap-8">
              {achievements.map((ach) => (
                <motion.div
                  key={ach.title}
                  variants={itemVariants}
                  className="relative group"
                >
                  {/* Custom Dot Marker */}
                  <div className="absolute -left-[30px] top-1.5 w-2 h-2 rounded-full bg-[#0a0a0a] border-4 border-white outline outline-1 outline-[#e5e5e5] transition-all group-hover:bg-indigo-600 group-hover:outline-indigo-600" />
                  
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-semibold text-indigo-600">{ach.date}</span>
                    <h4 className="text-base font-bold text-[#0a0a0a] tracking-tight leading-snug">
                      {ach.title}
                    </h4>
                    <span className="text-sm font-medium text-gray-700">{ach.event}</span>
                    <p className="text-xs text-gray-500 font-light leading-relaxed mt-1">
                      {ach.description}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Minimalist Dashboard Placeholder Slots */}
              <motion.div
                variants={itemVariants}
                whileHover={{ borderColor: '#0a0a0a', color: '#0a0a0a' }}
                animate={{
                  opacity: recruiterMode ? 0.25 : 1,
                  scale: recruiterMode ? 0.97 : 1,
                }}
                className="relative flex items-center justify-center p-6 border border-dashed border-[#e5e5e5] rounded-xl text-gray-400 select-none cursor-default transition-all duration-300 group"
              >
                <div className="flex flex-col items-center gap-1.5 text-center">
                  <PlusCircle className="w-4 h-4 text-gray-300 group-hover:text-[#0a0a0a] transition-colors" />
                  <span className="text-xs font-semibold tracking-wider uppercase">Next Venture</span>
                  <span className="text-[10px] font-light text-gray-400">Loading future milestones...</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column - Education */}
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-2.5 pb-2 border-b border-[#e5e5e5]">
              <GraduationCap className="w-5 h-5 text-[#0a0a0a]" />
              <h3 className="text-lg font-bold text-[#0a0a0a] tracking-tight">Education</h3>
            </div>

            <div className="relative pl-6 border-l border-[#e5e5e5] flex flex-col gap-8">
              {education.map((edu, idx) => {
                const isHighSchool = idx === 1;
                const isDimmed = recruiterMode && isHighSchool;

                return (
                  <motion.div
                    key={edu.degree}
                    variants={itemVariants}
                    animate={{
                      opacity: isDimmed ? 0.25 : 1,
                      scale: isDimmed ? 0.97 : 1,
                    }}
                    className="relative group transition-all duration-300"
                  >
                    {/* Custom Dot Marker */}
                    <div className="absolute -left-[30px] top-1.5 w-2 h-2 rounded-full bg-[#0a0a0a] border-4 border-white outline outline-1 outline-[#e5e5e5] transition-all group-hover:bg-indigo-600 group-hover:outline-indigo-600" />
                    
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-indigo-600">{edu.duration}</span>
                      <h4 className="text-base font-bold text-[#0a0a0a] tracking-tight leading-snug">
                        {edu.degree}
                      </h4>
                      <span className="text-sm font-medium text-gray-700">{edu.institution}</span>
                      <p className="text-xs text-gray-500 font-light leading-relaxed mt-1">
                        {edu.details}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
