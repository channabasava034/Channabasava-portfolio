import { useState } from 'react';
import { motion } from 'motion/react';
import { Code, Layout, Server, Database, Cloud, Terminal, Sparkles } from 'lucide-react';
import { SKILLS_DATA, SkillCategory } from '../data';

export default function Skills() {
  const [activeTab, setActiveTab] = useState<'All' | string>('All');

  // Map icon names to Lucide icon components
  const getIcon = (name: string) => {
    switch (name) {
      case 'Code': return <Code className="h-5 w-5" />;
      case 'Layout': return <Layout className="h-5 w-5" />;
      case 'Server': return <Server className="h-5 w-5" />;
      case 'Database': return <Database className="h-5 w-5" />;
      case 'Cloud': return <Cloud className="h-5 w-5" />;
      case 'Terminal': return <Terminal className="h-5 w-5" />;
      default: return <Terminal className="h-5 w-5" />;
    }
  };

  const getGradient = (index: number) => {
    const gradients = [
      'from-blue-500 to-cyan-400',
      'from-purple-500 to-indigo-400',
      'from-pink-500 to-rose-400',
      'from-amber-500 to-orange-400',
      'from-emerald-500 to-teal-400',
    ];
    return gradients[index % gradients.length];
  };

  const filteredCategories = activeTab === 'All' 
    ? SKILLS_DATA 
    : SKILLS_DATA.filter(cat => cat.title === activeTab);

  const tabs = ['All', ...SKILLS_DATA.map(cat => cat.title)];

  return (
    <section 
      id="skills" 
      className="py-24 bg-slate-950 border-t border-slate-900 text-slate-100 relative"
    >
      {/* Decorative subtle visual glows */}
      <div className="absolute top-1/3 left-10 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-96 h-96 rounded-full bg-pink-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono border border-blue-500/20 mb-3"
          >
            <Sparkles className="h-3 w-3" />
            <span>{"TECHNICAL COMPETENCIES"}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            {"Skills & Tooling"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-2 text-slate-400 max-w-xl mx-auto text-sm font-mono"
          >
            {"My competencies, cloud platforms, and developer tooling grouped by discipline."}
          </motion.p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              id={`skills-tab-${tab.toLowerCase().split(' ').join('-')}`}
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold border transition-all ${
                activeTab === tab
                  ? 'bg-blue-500 hover:bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-500/15'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Skills Bento List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {filteredCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.1 }}
              className="p-6 sm:p-8 bg-slate-900/60 border border-slate-850 rounded-2xl backdrop-blur-sm hover:border-slate-800 transition-colors"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/15">
                  {getIcon(cat.icon)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {cat.title}
                  </h3>
                  <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">
                    {`${cat.skills.length} Tools & Frameworks`}
                  </p>
                </div>
              </div>

              {/* Specific Skills Indicator Rows */}
              <div className="space-y-5">
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-slate-300">
                        {skill.name}
                      </span>
                      <span className="font-mono text-slate-400">
                        {`${skill.level}%`}
                      </span>
                    </div>
                    {/* Progress Bar Frame */}
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className={`h-full rounded-full bg-gradient-to-r ${getGradient(catIdx)}`}
                      />
                    </div>
                  </div>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
