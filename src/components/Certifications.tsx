import { motion } from 'motion/react';
import { Award, Cloud, FileCode2, ExternalLink, Sparkles, Smartphone, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../data';

export default function Certifications() {
  const getIcon = (title: string) => {
    const term = title.toLowerCase();
    if (term.includes('cloud') || term.includes('gcp')) {
      return <Cloud className="h-6 w-6 text-blue-400" />;
    }
    if (term.includes('android') || term.includes('mobile')) {
      return <Smartphone className="h-6 w-6 text-orange-400" />;
    }
    if (term.includes('spring') || term.includes('boot')) {
      return <FileCode2 className="h-6 w-6 text-purple-400" />;
    }
    return <Award className="h-6 w-6 text-pink-400" />;
  };

  return (
    <section 
      id="certifications" 
      className="py-24 bg-slate-950 border-t border-slate-900 text-slate-100 relative"
    >
      <div className="absolute bottom-1/4 left-10 w-96 h-96 rounded-full bg-pink-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-500/10 text-pink-400 text-xs font-mono border border-pink-500/20 mb-3"
          >
            <Sparkles className="h-3 w-3" />
            <span>{"ACCREDITED MILESTONES"}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            {"Certifications"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-2 text-slate-400 max-w-xl mx-auto text-sm font-mono"
          >
            {"Professional validation programs completed in cloud, mobile, and full-stack development."}
          </motion.p>
        </div>

        {/* Certifications Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTIFICATIONS_DATA.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="bg-slate-900 border border-slate-850 p-5 rounded-2xl flex flex-col justify-between hover:border-pink-500/25 hover:shadow-lg transition-all group"
            >
              <div>
                {/* Icon wrapper with animated glow */}
                <div className="p-3 w-fit rounded-xl bg-slate-950 border border-slate-800/80 mb-5 text-slate-350 group-hover:scale-105 transition-all">
                  {getIcon(cert.title)}
                </div>

                <h3 className="text-sm font-bold text-white tracking-tight line-clamp-2 leading-snug mb-1 group-hover:text-pink-400 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs font-mono text-slate-400">
                  {cert.issuer}
                </p>
                {cert.credentialId && (
                  <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase tracking-[0.2em]">
                    {cert.credentialId}
                  </p>
                )}
                <p className="text-[10px] text-slate-500 font-mono mt-2 flex items-center space-x-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  <span>{`Issued: ${cert.date}`}</span>
                </p>
              </div>

              {/* Verified Verification link btn */}
              {cert.link && (
                <div className="mt-5 pt-4 border-t border-slate-850/80 flex items-center justify-between">
                  <span className="text-[10px] font-mono font-medium text-slate-500 uppercase">
                    {"Verified Credential"}
                  </span>
                  <a
                    id={`cert-link-${idx}`}
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Verify credentials for ${cert.title}`}
                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
