import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Info } from 'lucide-react';

export default function Skills({ recruiterMode }) {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const skillCategories = [
    {
      title: 'Languages',
      skills: ['C#', 'JavaScript', 'Java', 'Python', 'C'],
    },
    {
      title: 'Frontend',
      skills: ['React', 'Next.js', 'HTML5', 'CSS3'],
    },
    {
      title: 'Backend',
      skills: ['ASP.NET Core', 'Entity Framework', 'REST APIs', '.NET Core'],
    },
    {
      title: 'Databases',
      skills: ['SQL Server', 'PostgreSQL'],
    },
    {
      title: 'Tools',
      skills: ['Git', 'JWT', 'OAuth', 'Visual Studio', 'VS Code'],
    },
  ];

  // Map of skills to proof-of-work statements
  const skillProofs = {
    'C#': 'Primary backend language. Used to write clean API controller filters and service models in QuickMark-Api.',
    'JavaScript': 'Used to orchestrate custom spring cursors, responsive routing states, and fetch handlers.',
    'Java': 'Developed object-oriented systems, data structure laboratories, and algorithm solutions.',
    'Python': 'Used to train Random Forest classifiers and build inference service scripts in CardioPredict.',
    'C': 'Wrote procedural code, low-level data pointers, and compiler configurations.',
    'React': 'Core framework for QuickMart Frontend, CardioPredict UI, and SPMS Dashboards.',
    'Next.js': 'Leveraged Next.js App routing and serverless function handlers to power SPMS workspaces.',
    'HTML5': 'Constructed semantic, screen-reader friendly elements and keyboard accessible inputs.',
    'CSS3': 'Configured glassmorphic shadows, custom scrollbars, and keyframe animations.',
    'ASP.NET Core': 'Built QuickMark-Api controller structures, route guards, and business logic frameworks.',
    'Entity Framework': 'Acting ORM mapping models to relational tables and running migration updates.',
    'REST APIs': 'Exposed endpoints bridging client components to SQL database controllers.',
    '.NET Core': 'Primary backend runtime environment powering QuickMark-Api transaction routes.',
    'SQL Server': 'Engineered tables, constraints, and relational schemas for QuickMart and SPMS.',
    'PostgreSQL': 'Configured relational databases for local data pipelines and querying tests.',
    'Git': 'Orchestrated branches, merges, and remote repositories for QuickMart, CardioPredict, and SPMS.',
    'JWT': 'Programmed secure stateless login systems using JWT cookies in QuickMark-Api.',
    'OAuth': 'Integrated Google OAuth 2.0 single-sign-on credentials within QuickMart authentication.',
    'Visual Studio': 'Primary IDE utilized for C# libraries, NuGet configurations, and EF Core migrations.',
    'VS Code': 'Main editor for styling React components, Next.js routes, and FastAPI scripts.'
  };

  // High-priority core skills for recruiter scan mode
  const recruiterSkills = ['C#', 'React', 'Next.js', 'ASP.NET Core', '.NET Core', 'SQL Server', 'Python', 'JWT', 'Git'];

  // Container variants to cascade animation to items
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 20,
      },
    },
  };

  return (
    <section id="skills" className="py-24 sm:py-32 px-6 bg-white border-t border-[#e5e5e5]">
      <div className="max-w-4xl mx-auto flex flex-col gap-16">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-2"
        >
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest">02 / Skills</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a0a0a] tracking-tight">
            What I Work With
          </h2>
        </motion.div>

        {/* Skill Groups Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category) => {
            // Check if any skill in this category is currently hovered
            const activeProof = category.skills.includes(hoveredSkill) ? skillProofs[hoveredSkill] : null;

            return (
              <div
                key={category.title}
                className="p-8 border border-[#e5e5e5] rounded-xl flex flex-col justify-between gap-6 bg-white shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.02)] transition-all duration-300 min-h-[300px]"
              >
                <div className="flex flex-col gap-6">
                  <h3 className="text-lg font-bold text-[#0a0a0a] tracking-tight">
                    {category.title}
                  </h3>
                  
                  {/* Pills Cloud */}
                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => {
                      const isHighPriority = recruiterSkills.includes(skill);
                      const isHighlighted = recruiterMode && isHighPriority;
                      const isDimmed = recruiterMode && !isHighPriority;

                      return (
                        <motion.div
                          key={skill}
                          variants={itemVariants}
                        onMouseEnter={() => setHoveredSkill(skill)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          onClick={() => setHoveredSkill(hoveredSkill === skill ? null : skill)}
                          whileHover={{ 
                            scale: 1.05, 
                            y: -2,
                            backgroundColor: 'rgba(99, 102, 241, 0.06)',
                            borderColor: '#6366f1',
                            color: '#4f46e5'
                          }}
                          animate={{
                            opacity: isDimmed ? 0.25 : 1,
                            scale: isDimmed ? 0.96 : isHighlighted ? 1.05 : 1,
                            borderColor: isHighlighted ? '#6366f1' : '#e5e5e5',
                            backgroundColor: isHighlighted ? 'rgba(99, 102, 241, 0.03)' : '#ffffff',
                            color: isHighlighted ? '#4f46e5' : '#6b7280',
                            fontWeight: isHighlighted ? 600 : 500
                          }}
                          className="interactive-pill px-4 py-2 border text-sm rounded-full select-none cursor-default transition-all"
                        >
                          {skill}
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Interactive Proof-of-Work Footer Panel */}
                <div className="pt-4 border-t border-[#f5f5f5] flex items-start gap-2.5 min-h-[64px] transition-all">
                  {activeProof ? (
                    <>
                      <ShieldCheck className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">Verification: {hoveredSkill}</span>
                        <p className="text-xs text-gray-700 font-light leading-relaxed animate-fade-in">
                          {activeProof}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <Info className="w-4 h-4 text-gray-300 shrink-0 mt-0.5" />
                      <p className="text-xs text-gray-400 font-light italic leading-relaxed">
                        Hover or tap a skill pill to view implementation details and proof-of-work.
                      </p>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
