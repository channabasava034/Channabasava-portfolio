import { motion } from 'motion/react';
import { GraduationCap, Award, BookOpen, Calendar, Milestone } from 'lucide-react';
import { EDUCATION_DATA } from '../data';

export default function Education() {
  return (
    <section 
      id="education" 
      className="py-24 bg-slate-900 border-t border-slate-855 text-slate-100 relative"
    >
      <div className="absolute top-1/3 right-10 w-72 h-72 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono border border-blue-500/20 mb-3"
          >
            <GraduationCap className="h-3.5 w-3.5" />
            <span>{"ACADEMIC TRACK"}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            {"Education Background"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-2 text-slate-400 text-sm font-mono"
          >
            {"My academic foundations, engineering degree, and scores."}
          </motion.p>
        </div>

        {/* Education Item Blocks */}
        <div className="space-y-8">
          {EDUCATION_DATA.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-slate-950/60 border border-slate-850 p-6 sm:p-8 rounded-2xl backdrop-blur-sm relative overflow-hidden group hover:border-blue-500/30 transition-all"
            >
              {/* Corner accent glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-bl-full group-hover:bg-blue-500/10 transition-colors" />

              {/* Main Info Columns */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-white leading-tight">
                    {edu.degree}
                  </h3>
                  <div>
                    <h4 className="text-base font-semibold text-blue-400">
                      {edu.college}
                    </h4>
                    <p className="text-sm text-slate-400 font-medium">
                      {edu.university}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col items-start gap-2 text-xs font-mono">
                  <div className="flex items-center space-x-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-slate-300">
                    <Calendar className="h-4 w-4 text-slate-400" />
                    <span>{edu.period}</span>
                  </div>
                  {edu.gpa && (
                    <div className="flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl text-emerald-400 font-bold">
                      <Award className="h-4 w-4 text-emerald-400" />
                      <span>{edu.gpa}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Detail points */}
              <div className="space-y-4 pt-6 border-t border-slate-850">
                <h4 className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider flex items-center space-x-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-blue-400" />
                  <span>{"Course Highlights & Projects:"}</span>
                </h4>
                <ul className="space-y-2.5">
                  {edu.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start space-x-2.5 text-slate-300 text-sm leading-relaxed">
                      <Milestone className="h-4 w-4 text-purple-400 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
