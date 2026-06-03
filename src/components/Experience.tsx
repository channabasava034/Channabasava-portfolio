import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data';

export default function Experience() {
  return (
    <section 
      id="experience" 
      className="py-24 bg-slate-950 border-t border-slate-900 text-slate-100 relative"
    >
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 text-xs font-mono border border-orange-500/20 mb-3"
          >
            <Sparkles className="h-3 w-3" />
            <span>{"PROFESSIONAL JOURNEY"}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            {"Work Experience"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-2 text-slate-400 text-sm font-mono"
          >
            {"My professional internships and industry exposure."}
          </motion.p>
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-slate-800 ml-4 md:ml-12 pl-6 md:pl-10 space-y-12 pb-6">
          {EXPERIENCE_DATA.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="relative"
            >
              {/* Spinning / Glowing Node Icon */}
              <div className="absolute -left-[39px] md:-left-[55px] top-1.5 h-6 w-6 rounded-full bg-slate-950 border-2 border-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/10">
                <Briefcase className="h-3 w-3 text-orange-400" />
              </div>

              {/* Exp card frame */}
              <div className="bg-slate-900 border border-slate-850 p-6 sm:p-8 rounded-2xl shadow-xl hover:border-slate-800 transition-colors">
                
                {/* Meta details */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 mb-6">
                  <div>
                    <h3 className="text-xl font-extrabold text-white tracking-tight">
                      {exp.role}
                    </h3>
                    <div className="flex items-center space-x-2 text-sm text-orange-400 font-bold mt-1">
                      <span>{exp.company}</span>
                      <span className="h-1 w-1 rounded-full bg-slate-700" />
                      <span className="text-slate-400 text-xs font-medium uppercase tracking-wide">{"Internship"}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500">
                    <div className="flex items-center space-x-1.5 bg-slate-950/60 border border-slate-800/80 px-2.5 py-1 rounded-md">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 bg-slate-950/60 border border-slate-800/80 px-2.5 py-1 rounded-md">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Responsibilities bullets */}
                <div className="space-y-4">
                  <h4 className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider">
                    {"Core Responsibilities & Deliverables:"}
                  </h4>
                  <ul className="space-y-3">
                    {exp.responsibilities.map((resp, bIdx) => (
                      <li key={bIdx} className="flex items-start space-x-3 text-sm text-slate-300">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills earned badges */}
                <div className="mt-8 pt-6 border-t border-slate-850">
                  <h4 className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider mb-2.5">
                    {"Core competencies reinforced:"}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.skillsLearned.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-mono font-medium text-slate-400 bg-slate-950 border border-slate-850 px-3 py-1 rounded-lg"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
