import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Database, Layers, GitBranch, Shield, Cpu, Copy, Check, Play, ArrowRight, LayoutGrid, List, FileCode2 } from 'lucide-react';
import { GithubIcon } from './icons';

export default function Projects({ recruiterMode }) {
  const [activeProject, setActiveProject] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [simStep, setSimStep] = useState(0); // 0 = idle, 1 to 4 = simulator steps
  const [isSimulating, setIsSimulating] = useState(false);
  
  // UX Enhancement: Grid vs List view toggle
  const [viewMode, setViewMode] = useState('grid');
  
  // UX Enhancement: Tab selection inside case-study modals
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'architecture' | 'code'
  
  // UX Enhancement: Code snippet clipboard copy state
  const [copiedCode, setCopiedCode] = useState(false);

  // Disable background scrolling when modal is open
  useEffect(() => {
    if (activeProject) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [activeProject]);

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && activeProject) {
        clearSimTimers();
        setActiveProject(null);
        setSimStep(0);
        setIsSimulating(false);
        setActiveTab('overview');
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [activeProject]);

  const copyCloneCommand = async (repoUrl, id, e) => {
    if (e) e.stopPropagation();
    const command = `git clone ${repoUrl}.git`;
    try {
      await navigator.clipboard.writeText(command);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      console.warn('Clipboard write failed');
    }
  };

  const copyCodeToClipboard = async (codeText) => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      console.warn('Clipboard write failed');
    }
  };

  const simTimers = useRef([]);

  const clearSimTimers = () => {
    simTimers.current.forEach(clearTimeout);
    simTimers.current = [];
  };

  const startRequestSimulation = () => {
    if (isSimulating) return;
    clearSimTimers();
    setIsSimulating(true);
    setSimStep(1);
    
    const sequence = [
      { step: 2, delay: 1500 },
      { step: 3, delay: 3000 },
      { step: 4, delay: 4500 },
      { step: 0, delay: 6500 }
    ];

    sequence.forEach(({ step, delay }) => {
      const id = setTimeout(() => {
        setSimStep(step);
        if (step === 0) {
          setIsSimulating(false);
        }
      }, delay);
      simTimers.current.push(id);
    });
  };

  const projects = [
    {
      id: 'quickmart',
      title: 'QuickMart',
      subtitle: 'E-Commerce Platform',
      tech: ['React', '.NET Core', 'SQL Server', 'JWT', 'Leaflet.js', 'EF Core'],
      oneLiner: 'Full-stack e-commerce engine with modular layers, token authorization, and map lookups.',
      bullets: [
        'Full-stack e-commerce architecture with clean separation of concerns.',
        'Secure authentication integrated using JWT and Google OAuth API.',
        'Features Leaflet.js maps for store location mapping, EF Core database migrations, and RESTful API endpoints.',
      ],
      github: 'https://github.com/KrishMeghapara/QuickMart-Frontend',
      githubBackend: 'https://github.com/KrishMeghapara/QuickMark-Api',
      gatewayName: 'ASP.NET Core Web API',
      storageName: 'SQL Server Database',
      simulationData: {
        step1: 'React UI packs client request & fetches token; dispatches POST request with secure Bearer JWT.',
        step2: 'ASP.NET middleware decrypts & authorizes JWT payload, routing request to ProductsController.',
        step3: 'EF Core maps Product model & fires transaction to SQL Server querying inventory quantities.',
        step4: 'API controller converts DB response, returning 200 OK JSON containing active purchase receipts.'
      },
      overview: 'QuickMart is a high-performance, full-stack e-commerce engine designed with a clean separation of concerns. It focuses on modular service layers, secure stateless authentication, and real-time geographical lookup for physical store branches.',
      codeSnippet: `// AuthMiddleware.cs - JWT token verification & role check
public class JwtMiddleware 
{
    private readonly RequestDelegate _next;
    public JwtMiddleware(RequestDelegate next) => _next = next;

    public async Task Invoke(HttpContext context, IUserService userService, IJwtUtils jwtUtils) 
    {
        var token = context.Request.Headers["Authorization"].FirstOrDefault()?.Split(" ").Last();
        var userId = jwtUtils.ValidateToken(token);
        if (userId != null) {
            // Attach user to HTTP context on successful JWT validation
            context.Items["User"] = await userService.GetById(userId.Value);
        }
        await _next(context);
    }
}`,
      architecture: [
        { layer: 'Frontend Layer', detail: 'React.js, Tailwind CSS, Context API for state management.' },
        { layer: 'API Gateway & Services', detail: 'ASP.NET Core Web API controller endpoints for secure routing and request mapping.' },
        { layer: 'Data Access Layer', detail: 'Entity Framework Core (EF Core) acting as ORM mapping models to relational tables.' },
        { layer: 'Database', detail: 'SQL Server relational instance managing transactions, orders, and spatial coordinates.' }
      ],
      dbSchema: [
        { table: 'Users', columns: 'Id (PK, int), Email (nvarchar, unique), PasswordHash (nvarchar), Role (int), CreatedAt (datetime)' },
        { table: 'Products', columns: 'Id (PK, int), Name (nvarchar), Description (nvarchar), Price (decimal), Stock (int), CategoryId (FK, int)' },
        { table: 'Orders', columns: 'Id (PK, int), UserId (FK, int), OrderDate (datetime), TotalAmount (decimal), Status (nvarchar)' },
        { table: 'OrderItems', columns: 'Id (PK, int), OrderId (FK, int), ProductId (FK, int), Quantity (int), UnitPrice (decimal)' }
      ],
      extraBullets: [
        'JWT Auth: Implemented secure login with automatic token refresh in HTTP-Only cookies to protect against XSS/CSRF.',
        'Leaflet.js Map Integration: Interactive store-locator feature querying spatial geography SQL data via Web APIs.',
        'EF Migrations: Obsessive database schema iterations for continuous staging and production deployments.'
      ]
    },
    {
      id: 'cardiopredict',
      title: 'CardioPredict',
      subtitle: 'ML Risk Prediction System',
      tech: ['React', 'Scikit-learn', 'Random Forest', 'Python', 'FastAPI'],
      oneLiner: 'Standardized inference pipeline and FastAPI classifier estimating cardiovascular failure risk.',
      bullets: [
        'Trained a Scikit-learn Random Forest Machine Learning model to predict cardiovascular risk from health parameters.',
        'React frontend with real-time prediction updates and data display.',
        'Implemented end-to-end ML model integration via a FastAPI service.',
      ],
      github: 'https://github.com/KrishMeghapara/ML-CardioFrontend',
      githubBackend: 'https://github.com/KrishMeghapara/Ml-backed-cardio',
      gatewayName: 'FastAPI Web Gateway',
      storageName: 'Random Forest Model',
      simulationData: {
        step1: 'React UI packages 13 continuous health parameters & makes fetch request to predict endpoint.',
        step2: 'FastAPI routing triggers validation schema, ensuring inputs fit boundaries.',
        step3: 'Python StandardScaler normalizes vectors, piping them through Scikit-Learn classifier weights.',
        step4: 'FastAPI returns a JSON prediction containing target probability score (e.g. 82.5% cardiovascular risk).'
      },
      overview: 'CardioPredict connects a predictive health classifier directly to a high-fidelity client interface. Users can input primary diagnostic metrics, which are then formatted, standardized, and scored against an optimized machine learning model in milliseconds.',
      codeSnippet: `# main.py - RandomForest inference model route
@app.post("/predict")
def predict_cardio(data: HealthParameters):
    # 1. Map input variables to numpy array
    features = np.array([[data.age, data.sex, data.cp, data.trestbps, 
                          data.chol, data.fbs, data.restecg, data.thalach]])
    # 2. Standardize numerical continuous inputs
    scaled_features = scaler.transform(features)
    # 3. Compute target probability score
    probability = model.predict_proba(scaled_features)[0][1]
    # 4. Return formatted JSON response
    return {
        "risk_score": float(probability),
        "classification": "high_risk" if probability >= 0.5 else "low_risk"
    }`,
      architecture: [
        { layer: 'Frontend Layer', detail: 'React.js client offering real-time slider fields and data input charts.' },
        { layer: 'API Service Layer', detail: 'FastAPI python service exposing inference routes, handling parameter validation.' },
        { layer: 'Inference Pipeline', detail: 'Scikit-Learn preprocessor scaler loading trained model weights in real-time.' },
        { layer: 'ML Classifier Model', detail: 'Random Forest Ensemble classifier trained on heart disease UCI dataset.' }
      ],
      mlParams: [
        { param: 'Dataset Scope', detail: 'Heart Disease Dataset with health indicators (blood pressure, cholesterol, resting ECG).' },
        { param: 'Feature Scaler', detail: 'StandardScaler applied to continuous variables (age, trestbps, chol, thalach).' },
        { param: 'Ensemble Config', detail: 'Random Forest (100 estimators, max_depth=10, random_state=42).' },
        { param: 'Accuracy Target', detail: 'Achieved ~86.5% classification accuracy on cross-validated test splits.' }
      ],
      extraBullets: [
        'Feature Pipeline: Automated pipeline matching server-side parameter names directly to client form values.',
        'FastAPI JSON Schema: Auto-documented schema validation checking for health bound constraints (e.g. cholesterol values).',
        'State Visualizer: Real-time risk indicator ring that matches output prediction probability dynamically.'
      ]
    },
    {
      id: 'spms',
      title: 'SPMS',
      subtitle: 'Student Project Management System',
      tech: ['Next.js', 'API Routes', 'SQL Server', 'Tailwind CSS'],
      oneLiner: 'Relational management platform for team workflows, schedules, guides and reports.',
      bullets: [
        'Full-stack project tracking, team management, and automated meeting scheduling.',
        'Secure role-based access control (RBAC) customized for Admin, Staff, and Students.',
        'Includes an export pipeline enabling PDF/Excel project report generation.',
      ],
      github: 'https://github.com/KrishMeghapara/SPMS',
      githubBackend: null,
      gatewayName: 'Next.js Serverless APIs',
      storageName: 'SQL Server Database',
      simulationData: {
        step1: 'Student dashboard queries schedules & triggers API fetch on calendar state change.',
        step2: 'Next.js api route checks middleware session role credentials to authorise access.',
        step3: 'Next.js queries SQL tables retrieving records of assigned faculties and meetings.',
        step4: 'API response transfers JSON calendar feed back, populating frontend views.'
      },
      overview: 'SPMS manages complex academic project workflows. It includes features for project submission approval, meeting log scheduling, faculty guides matching, and generating data export metrics for university administrators.',
      codeSnippet: `// pages/api/meetings/schedule.js - Middleware session checks
export default async function handler(req, res) {
    const session = await getSession({ req });
    if (!session) {
        return res.status(401).json({ error: "Unauthorized session access" });
    }
    const { role } = session.user;
    // Only Admin and Faculty guides can schedule milestones review meetings
    if (role !== 'Admin' && role !== 'Faculty') {
        return res.status(403).json({ error: "Access denied. Forbidden guide action" });
    }
    const { projectId, date, duration } = req.body;
    const result = await db.query(
        'INSERT INTO Meetings (ProjectId, Date, Duration, Status) VALUES (@p1, @p2, @p3, @p4)', 
        [projectId, date, duration, 'Scheduled']
    );
    return res.status(200).json({ success: true, message: "Meeting logged successfully" });
}`,
      architecture: [
        { layer: 'Application Framework', detail: 'Next.js App router providing server-side layout rendering.' },
        { layer: 'Serverless Handlers', detail: 'Next.js API routes interacting directly with query clients.' },
        { layer: 'Access Control Layer', detail: 'Custom Session middleware checking and authorizing roles (Admin, Faculty, Student).' },
        { layer: 'Database Layer', detail: 'SQL Server hosting transaction tables, foreign keys mapping project progress.' }
      ],
      dbSchema: [
        { table: 'Students', columns: 'Id (PK, int), Name (nvarchar), EnrollmentNo (nvarchar, unique), Email (nvarchar), TeamId (FK, int)' },
        { table: 'Faculties', columns: 'Id (PK, int), Name (nvarchar), Email (nvarchar), Department (nvarchar)' },
        { table: 'Projects', columns: 'Id (PK, int), Title (nvarchar), Description (nvarchar), Status (nvarchar), TeamId (FK), GuideId (FK)' },
        { table: 'Meetings', columns: 'Id (PK, int), ProjectId (FK, int), Date (datetime), Duration (int), Status (nvarchar), Minutes (nvarchar)' }
      ],
      extraBullets: [
        'Role-Based Authorization: Route-guard interceptors validating permissions based on student enrollment or staff guide roles.',
        'Export Pipeline: Utilizes backend buffer packages to generate formatted Excel spreadsheets and PDF milestones reports on the fly.',
        'Meeting Scheduling: Shared calendars module keeping track of faculty guides check-ins and project updates.'
      ]
    },
  ];

  return (
    <section id="projects" className="py-24 sm:py-32 px-6 bg-white border-t border-[#e5e5e5]">
      <div className="max-w-4xl mx-auto flex flex-col gap-16">
        
        {/* Section Heading with Grid vs List Toggles */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-2"
          >
            <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest">03 / Portfolio</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0a0a0a] tracking-tight">
              Featured Projects
            </h2>
          </motion.div>

          {/* Grid vs List View Selector */}
          <div className="inline-flex border border-[#e5e5e5] rounded-lg p-1 bg-[#fafafa] select-none self-start">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md flex items-center justify-center transition-all cursor-pointer ${
                viewMode === 'grid' 
                  ? 'bg-white text-black shadow-sm' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
              title="Grid Layout"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md flex items-center justify-center transition-all cursor-pointer ${
                viewMode === 'list' 
                  ? 'bg-white text-black shadow-sm' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
              title="Spreadsheet List Layout"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Project Views */}
        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            /* GRID LAYOUT VIEW */
            <motion.div 
              key="grid"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 gap-8"
            >
              {projects.map((project, idx) => {
                const isSPMS = project.id === 'spms';
                const isSecondary = recruiterMode && isSPMS;
                const isHighlighted = recruiterMode && !isSPMS;

                return (
                  <motion.div
                    key={project.title}
                    layoutId={`project-container-${project.id}`}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    animate={{
                      opacity: isSecondary ? 0.25 : 1,
                      scale: isSecondary ? 0.97 : isHighlighted ? 1.01 : 1,
                      borderColor: isHighlighted ? '#6366f1' : '#e5e5e5',
                      boxShadow: isHighlighted ? '0 20px 45px -15px rgba(99, 102, 241, 0.12)' : 'none'
                    }}
                    whileHover={!isSecondary ? { 
                      y: -6, 
                      borderColor: '#6366f1',
                      boxShadow: '0 20px 40px -15px rgba(99, 102, 241, 0.08)'
                    } : {}}
                    onClick={() => !isSecondary && setActiveProject(project)}
                    className="interactive-card relative overflow-hidden bg-white border rounded-xl flex flex-col justify-between transition-all duration-300 cursor-pointer group"
                  >
                    {/* Indigo Accent Top-Bar */}
                    <div className="h-1 w-full bg-indigo-600 absolute top-0 left-0" />

                    <div className="p-8 sm:p-10 flex flex-col gap-6">
                      
                      {/* Title & Subtitle */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold text-[#0a0a0a] tracking-tight group-hover:text-indigo-600 transition-colors">
                            {project.title}
                          </h3>
                          <span className="text-sm font-medium text-indigo-600/80">
                            {project.subtitle}
                          </span>
                        </div>

                        {/* Actions Helper */}
                        <span className="text-xs font-semibold text-gray-400 group-hover:text-indigo-600 group-hover:underline transition-all">
                          Read Case Study →
                        </span>
                      </div>

                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 text-xs font-semibold text-gray-600 bg-[#f5f5f5] rounded-md border border-[#e5e5e5]/60"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Bullet Points */}
                      <ul className="flex flex-col gap-3 text-sm text-gray-500 leading-relaxed font-light mt-2 list-none">
                        {project.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex gap-3">
                            <span className="text-indigo-600 mt-1 select-none font-bold">•</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Action Buttons on Card */}
                      <div className="flex flex-wrap gap-2.5 pt-2">
                        {project.githubBackend ? (
                          <>
                            <div className="flex items-center gap-1">
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#e5e5e5] hover:border-black rounded-lg hover:bg-black hover:text-white transition-all text-xs text-gray-600 font-semibold bg-[#fafafa]"
                              >
                                <GithubIcon className="w-3.5 h-3.5" />
                                Frontend Repo
                              </a>
                              <button
                                onClick={(e) => copyCloneCommand(project.github, `${project.id}-fe`, e)}
                                className="p-2 border border-[#e5e5e5] hover:border-black rounded-lg hover:bg-gray-100 transition-colors text-gray-500 cursor-pointer"
                                title="Copy Clone Command"
                              >
                                {copiedId === `${project.id}-fe` ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                              </button>
                            </div>
                            
                            <div className="flex items-center gap-1">
                              <a
                                href={project.githubBackend}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#e5e5e5] hover:border-black rounded-lg hover:bg-black hover:text-white transition-all text-xs text-gray-600 font-semibold bg-[#fafafa]"
                              >
                                <GithubIcon className="w-3.5 h-3.5" />
                                Backend API
                              </a>
                              <button
                                onClick={(e) => copyCloneCommand(project.githubBackend, `${project.id}-be`, e)}
                                className="p-2 border border-[#e5e5e5] hover:border-black rounded-lg hover:bg-gray-100 transition-colors text-gray-500 cursor-pointer"
                                title="Copy Clone Command"
                              >
                                {copiedId === `${project.id}-be` ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                              </button>
                            </div>
                          </>
                        ) : (
                          <div className="flex items-center gap-1">
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#e5e5e5] hover:border-black rounded-lg hover:bg-black hover:text-white transition-all text-xs text-gray-600 font-semibold bg-[#fafafa]"
                            >
                              <GithubIcon className="w-3.5 h-3.5" />
                              GitHub Repo
                            </a>
                            <button
                              onClick={(e) => copyCloneCommand(project.github, `${project.id}-single`, e)}
                              className="p-2 border border-[#e5e5e5] hover:border-black rounded-lg hover:bg-gray-100 transition-colors text-gray-500 cursor-pointer"
                              title="Copy Clone Command"
                            >
                              {copiedId === `${project.id}-single` ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            /* COMPACT DENSE LIST LAYOUT VIEW */
            <motion.div 
              key="list"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="border border-[#e5e5e5] rounded-xl overflow-hidden bg-white shadow-sm flex flex-col select-none"
            >
              {projects.map((project, idx) => {
                const isSPMS = project.id === 'spms';
                const isSecondary = recruiterMode && isSPMS;
                const isHighlighted = recruiterMode && !isSPMS;

                return (
                  <div
                    key={project.id}
                    onClick={() => !isSecondary && setActiveProject(project)}
                    className={`flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 border-b border-[#e5e5e5] last:border-b-0 hover:bg-[#fafafa] transition-colors cursor-pointer group ${
                      isSecondary ? 'opacity-25 pointer-events-none' : ''
                    }`}
                  >
                    <div className="flex flex-col gap-2.5 max-w-xl">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className={`text-base font-bold text-[#0a0a0a] group-hover:text-indigo-600 transition-colors ${isHighlighted ? 'text-indigo-600' : ''}`}>
                          {project.title}
                        </span>
                        <span className="text-xs text-indigo-500 font-medium">{project.subtitle}</span>
                      </div>
                      <p className="text-xs text-gray-500 font-light leading-normal">{project.oneLiner}</p>
                      
                      {/* Tech Stack Horizontal List */}
                      <div className="flex flex-wrap gap-1">
                        {project.tech.map((t) => (
                          <span key={t} className="text-[10px] font-semibold text-gray-400 border border-gray-100 rounded px-1.5 py-0.5 bg-gray-50">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Repository Links & Details Button */}
                    <div className="flex flex-wrap items-center gap-3 shrink-0" onClick={(e) => e.stopPropagation()}>
                      {project.githubBackend ? (
                        <>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#e5e5e5] hover:border-black rounded-lg hover:bg-black hover:text-white transition-all text-[10px] text-gray-500 font-bold bg-[#fafafa]"
                          >
                            <GithubIcon className="w-3 h-3" />
                            FE Repo
                          </a>
                          <a
                            href={project.githubBackend}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#e5e5e5] hover:border-black rounded-lg hover:bg-black hover:text-white transition-all text-[10px] text-gray-500 font-bold bg-[#fafafa]"
                          >
                            <GithubIcon className="w-3 h-3" />
                            BE API
                          </a>
                        </>
                      ) : (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#e5e5e5] hover:border-black rounded-lg hover:bg-black hover:text-white transition-all text-[10px] text-gray-500 font-bold bg-[#fafafa]"
                        >
                          <GithubIcon className="w-3 h-3" />
                          GitHub Repo
                        </a>
                      )}
                      
                      <button
                        onClick={() => setActiveProject(project)}
                        className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 text-[10px] font-bold rounded-lg transition-colors cursor-pointer"
                      >
                        Case Study →
                      </button>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Case Study Modal Dialog */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={`${activeProject.title} Case Study`}>
            
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                clearSimTimers();
                setActiveProject(null);
                setSimStep(0);
                setIsSimulating(false);
                setActiveTab('overview');
              }}
              className="absolute inset-0 bg-black/50 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Box */}
            <motion.div
              layoutId={`project-container-${activeProject.id}`}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-2xl bg-white border border-[#e5e5e5] rounded-2xl shadow-2xl z-10 overflow-hidden flex flex-col max-h-[85vh]"
            >
              {/* Top Accent Line */}
              <div className="h-1.5 w-full bg-indigo-600 shrink-0" />

              {/* Close Button */}
              <button
                onClick={() => {
                  clearSimTimers();
                  setActiveProject(null);
                  setSimStep(0);
                  setIsSimulating(false);
                  setActiveTab('overview');
                }}
                className="absolute top-5 right-5 p-2 rounded-full border border-[#e5e5e5] hover:border-black text-gray-500 hover:text-black hover:bg-gray-50 transition-all cursor-pointer z-10"
                title="Close"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Scrollable Container */}
              <div className="p-8 sm:p-10 overflow-y-auto flex flex-col gap-6">
                
                {/* Header */}
                <div className="flex flex-col gap-1">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0a0a0a] tracking-tight">
                    {activeProject.title}
                  </h3>
                  <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest">
                    {activeProject.subtitle}
                  </span>
                </div>

                {/* Modal Navigation Tabs */}
                <div className="flex border-b border-[#e5e5e5] select-none text-sm shrink-0">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`pb-2.5 px-4 font-bold border-b-2 cursor-pointer transition-all ${
                      activeTab === 'overview' 
                        ? 'border-indigo-600 text-indigo-600' 
                        : 'border-transparent text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    1. Overview
                  </button>
                  <button
                    onClick={() => setActiveTab('architecture')}
                    className={`pb-2.5 px-4 font-bold border-b-2 cursor-pointer transition-all ${
                      activeTab === 'architecture' 
                        ? 'border-indigo-600 text-indigo-600' 
                        : 'border-transparent text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    2. Architecture
                  </button>
                  <button
                    onClick={() => setActiveTab('code')}
                    className={`pb-2.5 px-4 font-bold border-b-2 cursor-pointer transition-all flex items-center gap-1.5 ${
                      activeTab === 'code' 
                        ? 'border-indigo-600 text-indigo-600' 
                        : 'border-transparent text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <FileCode2 className="w-4 h-4" />
                    3. Code Snippet
                  </button>
                </div>

                {/* Dynamic Tab Panels */}
                <AnimatePresence mode="wait">
                  {activeTab === 'overview' && (
                    <motion.div
                      key="overview"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col gap-6"
                    >
                      {/* Direct Action Links with clone helper */}
                      <div className="flex flex-wrap items-center gap-4 border-b border-gray-100 pb-5">
                        {activeProject.githubBackend ? (
                          <>
                            <div className="flex items-center gap-1.5 bg-[#f5f5f5] p-1.5 rounded-lg border border-[#e5e5e5]">
                              <a
                                href={activeProject.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#0a0a0a] text-white hover:bg-black font-semibold text-xs rounded-md transition-colors"
                              >
                                <GithubIcon className="w-3.5 h-3.5" />
                                Frontend GitHub
                              </a>
                              <button
                                onClick={() => copyCloneCommand(activeProject.github, 'modal-fe')}
                                className="p-1.5 bg-white border border-[#e5e5e5] hover:border-black rounded-md hover:bg-gray-50 text-gray-500 cursor-pointer flex items-center justify-center gap-1 text-[10px] font-bold"
                                title="Copy git clone frontend"
                              >
                                {copiedId === 'modal-fe' ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                                Copy Clone
                              </button>
                            </div>

                            <div className="flex items-center gap-1.5 bg-[#f5f5f5] p-1.5 rounded-lg border border-[#e5e5e5]">
                              <a
                                href={activeProject.githubBackend}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#0a0a0a] text-white hover:bg-black font-semibold text-xs rounded-md transition-colors"
                              >
                                <GithubIcon className="w-3.5 h-3.5" />
                                Backend API GitHub
                              </a>
                              <button
                                onClick={() => copyCloneCommand(activeProject.githubBackend, 'modal-be')}
                                className="p-1.5 bg-white border border-[#e5e5e5] hover:border-black rounded-md hover:bg-gray-50 text-gray-500 cursor-pointer flex items-center justify-center gap-1 text-[10px] font-bold"
                                title="Copy git clone backend"
                              >
                                {copiedId === 'modal-be' ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                                Copy Clone
                              </button>
                            </div>
                          </>
                        ) : (
                          <div className="flex items-center gap-1.5 bg-[#f5f5f5] p-1.5 rounded-lg border border-[#e5e5e5]">
                            <a
                              href={activeProject.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#0a0a0a] text-white hover:bg-black font-semibold text-xs rounded-md transition-colors"
                            >
                              <GithubIcon className="w-3.5 h-3.5" />
                              GitHub Repository
                            </a>
                            <button
                              onClick={() => copyCloneCommand(activeProject.github, 'modal-single')}
                              className="p-1.5 bg-white border border-[#e5e5e5] hover:border-black rounded-md hover:bg-gray-50 text-gray-500 cursor-pointer flex items-center justify-center gap-1 text-[10px] font-bold"
                              title="Copy git clone"
                            >
                              {copiedId === 'modal-single' ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                              Copy Clone
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Project Overview */}
                      <div className="flex flex-col gap-3">
                        <h4 className="text-sm font-bold text-[#0a0a0a] uppercase tracking-wider flex items-center gap-2">
                          <Shield className="w-4 h-4 text-indigo-600" />
                          Project Overview
                        </h4>
                        <p className="text-sm text-gray-500 font-light leading-relaxed">
                          {activeProject.overview}
                        </p>
                      </div>

                      {/* Database Schema or ML Parameters */}
                      {activeProject.dbSchema && (
                        <div className="flex flex-col gap-3">
                          <h4 className="text-sm font-bold text-[#0a0a0a] uppercase tracking-wider flex items-center gap-2">
                            <Database className="w-4 h-4 text-indigo-600" />
                            Relational Database Schema
                          </h4>
                          <div className="border border-[#e5e5e5] rounded-xl overflow-hidden text-xs">
                            {activeProject.dbSchema.map((item, index) => (
                              <div key={index} className="flex flex-col sm:flex-row border-b border-[#e5e5e5] last:border-b-0">
                                <div className="w-full sm:w-1/4 bg-[#f5f5f5] p-3 text-[#0a0a0a] font-semibold sm:border-r border-b sm:border-b-0 border-[#e5e5e5]">
                                  {item.table}
                                </div>
                                <div className="w-full sm:w-3/4 p-3 text-gray-500 font-mono font-light break-all leading-normal">
                                  {item.columns}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {activeProject.mlParams && (
                        <div className="flex flex-col gap-3">
                          <h4 className="text-sm font-bold text-[#0a0a0a] uppercase tracking-wider flex items-center gap-2">
                            <Cpu className="w-4 h-4 text-indigo-600" />
                            ML Pipeline Parameters
                          </h4>
                          <div className="border border-[#e5e5e5] rounded-xl overflow-hidden text-xs">
                            {activeProject.mlParams.map((item, index) => (
                              <div key={index} className="flex border-b border-[#e5e5e5] last:border-b-0">
                                <div className="w-1/3 bg-[#f5f5f5] p-3 text-[#0a0a0a] font-semibold border-r border-[#e5e5e5]">
                                  {item.param}
                                </div>
                                <div className="w-2/3 p-3 text-gray-500 font-light">
                                  {item.detail}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Core Implementation Insights */}
                      <div className="flex flex-col gap-3">
                        <h4 className="text-sm font-bold text-[#0a0a0a] uppercase tracking-wider flex items-center gap-2">
                          <GitBranch className="w-4 h-4 text-indigo-600" />
                          Key Implementations
                        </h4>
                        <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-gray-500 font-light leading-relaxed list-none pl-0">
                          {activeProject.extraBullets.map((bullet, idx) => (
                            <li key={idx} className="flex gap-2.5">
                              <span className="text-indigo-600 select-none font-bold">•</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'architecture' && (
                    <motion.div
                      key="architecture"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col gap-6"
                    >
                      {/* Request Flow Simulator Block */}
                      <div className="flex flex-col gap-4 p-6 bg-[#fbfbfb] border border-[#e5e5e5] rounded-xl select-none">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div>
                            <h4 className="text-sm font-bold text-[#0a0a0a] flex items-center gap-2">
                              <Cpu className="w-4 h-4 text-indigo-600" />
                              Interactive API Request Simulator
                            </h4>
                            <span className="text-[10px] text-gray-400 font-light">Trace request mapping triggers.</span>
                          </div>
                          <button
                            onClick={startRequestSimulation}
                            disabled={isSimulating}
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer self-start shrink-0"
                          >
                            <Play className="w-3.5 h-3.5 fill-white" />
                            {isSimulating ? 'Processing...' : 'Simulate API Request'}
                          </button>
                        </div>

                        {/* Flow Map Visualizer */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2 pt-4 border-t border-gray-100 text-center relative">
                          <div className={`p-3 rounded-lg border transition-all ${
                            simStep === 1 
                              ? 'border-indigo-500 bg-indigo-50/50 shadow-md shadow-indigo-600/10' 
                              : simStep === 4 
                                ? 'border-green-500 bg-green-50/20'
                                : 'border-gray-200 bg-white'
                          }`}>
                            <span className="text-xs font-bold block text-[#0a0a0a]">Client</span>
                            <span className="text-[10px] font-medium text-indigo-600">React App</span>
                          </div>

                          <div className={`p-3 rounded-lg border transition-all ${
                            simStep === 2 
                              ? 'border-indigo-500 bg-indigo-50/50 shadow-md shadow-indigo-600/10' 
                              : 'border-gray-200 bg-white'
                          }`}>
                            <span className="text-xs font-bold block text-[#0a0a0a]">API Router</span>
                            <span className="text-[10px] font-medium text-indigo-600 truncate block px-1">
                              {activeProject.gatewayName}
                            </span>
                          </div>

                          <div className={`p-3 rounded-lg border transition-all ${
                            simStep === 3 
                              ? 'border-indigo-500 bg-indigo-50/50 shadow-md shadow-indigo-600/10' 
                              : 'border-gray-200 bg-white'
                          }`}>
                            <span className="text-xs font-bold block text-[#0a0a0a]">Processing</span>
                            <span className="text-[10px] font-medium text-indigo-600 truncate block px-1">
                              {activeProject.storageName}
                            </span>
                          </div>

                          {/* Connections */}
                          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-around pointer-events-none px-[12%]">
                            <ArrowRight className={`w-4 h-4 transition-all ${
                              simStep === 1 
                                ? 'text-indigo-600 translate-x-2 animate-pulse' 
                                : simStep === 4 
                                  ? 'text-green-500 -scale-x-100 -translate-x-2 animate-pulse'
                                  : 'text-gray-300'
                            }`} />
                            <ArrowRight className={`w-4 h-4 transition-all ${
                              simStep === 2 
                                ? 'text-indigo-600 translate-x-2 animate-pulse' 
                                : simStep === 3 
                                  ? 'text-indigo-600 -scale-x-100 -translate-x-2 animate-pulse'
                                  : 'text-gray-300'
                            }`} />
                          </div>
                        </div>

                        {/* Flow description */}
                        <div className="min-h-[50px] mt-2 flex items-center justify-center p-3 rounded-lg bg-white border border-gray-100">
                          <p className="text-xs text-gray-600 font-light leading-relaxed text-center">
                            {simStep === 0 && 'Click "Simulate API Request" to view request processing logs.'}
                            {simStep === 1 && `[Step 1] ${activeProject.simulationData.step1}`}
                            {simStep === 2 && `[Step 2] ${activeProject.simulationData.step2}`}
                            {simStep === 3 && `[Step 3] ${activeProject.simulationData.step3}`}
                            {simStep === 4 && `[Step 4] ${activeProject.simulationData.step4}`}
                          </p>
                        </div>
                      </div>

                      {/* System Architecture */}
                      <div className="flex flex-col gap-3">
                        <h4 className="text-sm font-bold text-[#0a0a0a] uppercase tracking-wider flex items-center gap-2">
                          <Layers className="w-4 h-4 text-indigo-600" />
                          System Architecture Layers
                        </h4>
                        <div className="border border-[#e5e5e5] rounded-xl overflow-hidden text-xs">
                          {activeProject.architecture.map((item, index) => (
                            <div key={index} className="flex border-b border-[#e5e5e5] last:border-b-0">
                              <div className="w-1/3 bg-[#f5f5f5] p-3 text-[#0a0a0a] font-semibold border-r border-[#e5e5e5]">
                                {item.layer}
                              </div>
                              <div className="w-2/3 p-3 text-gray-500 font-light">
                                {item.detail}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'code' && (
                    <motion.div
                      key="code"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Production Logic Preview</span>
                        <button
                          onClick={() => copyCodeToClipboard(activeProject.codeSnippet)}
                          className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 border border-[#e5e5e5] rounded-lg text-xs font-semibold text-gray-600 flex items-center gap-1.5 transition-colors cursor-pointer select-none"
                        >
                          {copiedCode ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                          {copiedCode ? 'Copied Code!' : 'Copy Code'}
                        </button>
                      </div>

                      <div className="relative rounded-xl overflow-hidden border border-[#e5e5e5] bg-[#fafafa]">
                        {/* Fake Code Window Header */}
                        <div className="bg-[#f0f0f0] border-b border-[#e5e5e5] px-4 py-2 flex items-center gap-1.5 select-none shrink-0">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                        </div>
                        {/* Code Container */}
                        <pre className="p-5 text-[11px] font-mono text-gray-700 overflow-x-auto leading-relaxed select-text bg-[#fafafa]">
                          <code>{activeProject.codeSnippet}</code>
                        </pre>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
