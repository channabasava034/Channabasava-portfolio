import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, ExternalLink, Terminal, ChevronDown, ChevronUp, Sparkles, Smartphone, Cpu } from 'lucide-react';
import { PROJECTS_DATA, Project } from '../data';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<'All' | string>('All');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const categories = ['All', 'Full Stack', 'Android', 'Machine Learning'];

  const filteredProjects = activeCategory === 'All' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(project => project.category === activeCategory);

  const toggleExpand = (projectId: string) => {
    if (expandedProjectId === projectId) {
      setExpandedProjectId(null);
    } else {
      setExpandedProjectId(projectId);
    }
  };

  // Get illustrative vectors or gradients based on project
  const getProjectIllustration = (imageUrl: string) => {
    switch (imageUrl) {
      case 'smart_college_system':
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 via-blue-900/60 to-slate-950 flex flex-col items-center justify-center p-6 text-center">
            <Terminal className="h-12 w-12 text-blue-400 mb-3 animate-float" />
            <h4 className="text-white font-mono text-xs font-bold uppercase tracking-widest bg-blue-500/20 px-2 py-0.5 rounded border border-blue-500/20">
              {"SECURE PORTALS & REST APIs"}
            </h4>
            <span className="text-[10px] text-slate-400 font-mono mt-1">{"React + Spring Boot Admin Engine"}</span>
          </div>
        );
      case 'android_otp':
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-orange-950/60 to-slate-950 flex flex-col items-center justify-center p-6 text-center">
            <Smartphone className="h-12 w-12 text-orange-400 mb-3 animate-float" />
            <h4 className="text-white font-mono text-xs font-bold uppercase tracking-widest bg-orange-500/20 px-2 py-0.5 rounded border border-orange-500/20">
              {"FIREBASE AUTH PIPELINE"}
            </h4>
            <span className="text-[10px] text-slate-400 font-mono mt-1">{"Native Android OTP Client"}</span>
          </div>
        );
      case 'custom_project':
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-900/80 to-slate-800 flex flex-col items-center justify-center p-6 text-center">
            <Sparkles className="h-12 w-12 text-violet-400 mb-3 animate-float" />
            <h4 className="text-white font-mono text-xs font-bold uppercase tracking-widest bg-violet-500/20 px-2 py-0.5 rounded border border-violet-500/20">
              {"ADD YOUR OWN PROJECT"}
            </h4>
            <span className="text-[10px] text-slate-400 font-mono mt-1">{"Replace this illustration with your project details"}</span>
          </div>
        );
      default:
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/80 via-emerald-950/60 to-slate-950 flex flex-col items-center justify-center p-6 text-center">
            <Cpu className="h-12 w-12 text-cyan-400 mb-3 animate-float" />
            <h4 className="text-white font-mono text-xs font-bold uppercase tracking-widest bg-cyan-500/20 px-2 py-0.5 rounded border border-cyan-500/20">
              {"SURVEILLANCE AI TENSORFLOW"}
            </h4>
            <span className="text-[10px] text-slate-400 font-mono mt-1">{"Computer Vision Recognition Engine"}</span>
          </div>
        );
    }
  };

  return (
    <section 
      id="projects" 
      className="py-24 bg-slate-900 border-t border-slate-850 text-slate-100 relative"
    >
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-mono border border-purple-500/20 mb-3"
          >
            <Sparkles className="h-3 w-3" />
            <span>{"PORTFOLIO EXPEDITIONS"}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            {"Featured Projects"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-2 text-slate-400 max-w-xl mx-auto text-sm font-mono"
          >
            {"Interactive review of custom-engineered systems, portals, and AI pipelines."}
          </motion.p>
        </div>

        {/* Categories Tab selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              id={`projects-filter-${cat.toLowerCase().split(' ').join('-')}`}
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setExpandedProjectId(null); // Reset detail expander
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 text-white shadow-lg shadow-purple-500/15'
                  : 'bg-slate-800 border-slate-700 hover:border-slate-600 text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isExpanded = expandedProjectId === project.id;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-slate-950 border border-slate-850 rounded-2xl overflow-hidden hover:border-purple-500/30 flex flex-col h-full hover:shadow-xl transition-all"
                >
                  
                  {/* Visual Header / Custom illustration */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900/45 border-b border-slate-850">
                    {getProjectIllustration(project.imageUrl)}
                    {/* Dark gradient shadow inside illustrative thumbnail */}
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950 to-transparent" />
                    
                    {/* Category Overlay Tag */}
                    <span className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md text-xs font-semibold px-2.5 py-1 rounded-lg border border-slate-700/50 text-purple-300 font-mono">
                      {project.category}
                    </span>
                  </div>

                  {/* Description Info Body */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-[10px] font-mono text-purple-400 dark:text-purple-300 uppercase tracking-wider mb-2 font-bold">
                        {project.subtitle}
                      </p>
                      <p className="text-slate-400 text-xs leading-relaxed line-clamp-3">
                        {project.description}
                      </p>

                      {/* Tech Badge Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] font-mono font-bold bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-850">
                      {/* Expander Drawer Trigger */}
                      <button
                        id={`project-expand-${project.id}`}
                        onClick={() => toggleExpand(project.id)}
                        className="w-full flex items-center justify-between text-xs text-slate-400 hover:text-white transition-colors py-2 group focus:outline-none"
                      >
                        <span className="font-semibold font-mono tracking-wide">
                          {isExpanded ? "Hide key implementation features" : "Show key implementation features"}
                        </span>
                        {isExpanded ? <ChevronUp className="h-4 w-4 text-purple-400" /> : <ChevronDown className="h-4 w-4" />}
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden mt-2 pt-2 border-t border-slate-900 space-y-2 text-xs"
                          >
                            <h4 className="font-mono text-[10px] text-purple-400 font-bold uppercase tracking-wider">
                              {"Key Deliverables:"}
                            </h4>
                            <ul className="space-y-1.5 list-disc list-inside text-slate-300">
                              {project.features.map((feat, idx) => (
                                <li key={idx} className="leading-relaxed">
                                  {feat}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* External CTA Links row */}
                      <div className="flex items-center space-x-2 mt-4 pt-4">
                        <a
                          id={`project-github-${project.id}`}
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View GitHub repo for ${project.title}`}
                          className="flex-1 inline-flex items-center justify-center space-x-1.5 px-3 py-2 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 text-xs font-semibold text-slate-300 rounded-lg transition-all focus:outline-none focus:ring-1 focus:ring-purple-500/30"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>{"GitHub Repo"}</span>
                        </a>

                        {project.demoUrl && (
                          <a
                            id={`project-demo-${project.id}`}
                            href={project.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`View Live demo for ${project.title}`}
                            className="flex-1 inline-flex items-center justify-center space-x-1.5 px-3 py-2 bg-blue-600/10 hover:bg-blue-600/25 border border-blue-500/20 text-xs font-semibold text-blue-400 rounded-lg transition-all focus:outline-none focus:ring-1 focus:ring-blue-500/30"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{"Live Demo"}</span>
                          </a>
                        )}
                      </div>

                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
