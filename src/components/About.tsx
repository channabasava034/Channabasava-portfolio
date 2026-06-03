import { motion } from 'motion/react';
import { Mail, MapPin, Milestone, Sparkles, BookOpen } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function About() {
  const profileDetails = [
    { label: "Email", value: PERSONAL_INFO.email, icon: Mail },
    { label: "Location", value: PERSONAL_INFO.location, icon: MapPin },
    { label: "College", value: "RYMEC College of Engineering, Bellari", icon: BookOpen },
    { label: "Degree Focus", value: "Computer Science Engineering", icon: Milestone }
  ];

  const highlights = [
    { title: "Sleek Front-ends", desc: "Crafting beautiful interactive designs in React with modern tools like Tailwind CSS and Framer Motion." },
    { title: "Enterprise Back-ends", desc: "Architecting reliable, transactional microservices in Java with Spring Boot, Spring Security, and JPA." },
    { title: "Android Mobile", desc: "Developing reliable, native mobile user interfaces and cloud authenticators inside Android Studio." },
    { title: "Cloud Integration", desc: "Deploying secure systems, managing environment pipelines, and configuring Docker on Google Cloud Platform." }
  ];

  return (
    <section 
      id="about" 
      className="py-24 bg-slate-900 border-t border-slate-800 text-slate-100 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.03),transparent_40%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-mono border border-purple-500/20 mb-3"
          >
            <Sparkles className="h-3 w-3" />
            <span>{"KNOW MORE"}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            {"About Me"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            className="mt-2 text-slate-400 font-mono text-sm max-w-xl"
          >
            {"My objective, professional drive, and focus areas."}
          </motion.p>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Objective Statement and text overview */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="bg-slate-800/40 border border-slate-700/50 p-6 sm:p-8 rounded-2xl backdrop-blur-sm"
            >
              <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                <span className="h-2 w-2 rounded-full bg-blue-500" />
                <span>{"Career Objective & Passion"}</span>
              </h3>
              <p className="text-slate-300 leading-relaxed text-base">
                {PERSONAL_INFO.aboutText}
              </p>
              <div className="mt-6 border-t border-slate-700/50 pt-6">
                <h4 className="text-sm font-mono text-purple-400 font-semibold mb-2 uppercase">
                  {"Core Motivation:"}
                </h4>
                <p className="text-slate-400 text-sm italic">
                  {"\"I thrive at the intersection of web frameworks and mobile development. My goal is to build secure, modular application layers that provide users with simple, intuitive interactions on any device.\""}
                </p>
              </div>
            </motion.div>

            {/* Quick Profile details grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profileDetails.map((detail, index) => {
                const IconComp = detail.icon;
                return (
                  <motion.div
                    key={detail.label}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 bg-slate-800/20 border border-slate-800 rounded-xl flex items-start space-x-3 hover:border-slate-700/60 transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                      <IconComp className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-10px font-mono text-slate-500 uppercase">
                        {detail.label}
                      </span>
                      <span className="text-slate-300 text-sm font-semibold break-all">
                        {detail.value}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Bento items - Focus pillars / capabilities */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-lg font-bold text-white font-mono uppercase tracking-wider mb-4 px-1">
              {"Core Focus Areas"}
            </h3>
            
            <div className="grid grid-cols-1 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ delay: index * 0.1 }}
                  className="group p-5 bg-gradient-to-r from-slate-850 to-slate-900 border border-slate-800/80 hover:border-purple-500/30 rounded-xl hover:shadow-lg transition-all"
                >
                  <div className="flex items-start space-x-3.5">
                    <div className="h-6 w-6 rounded-md bg-purple-500/10 text-purple-400 dark:bg-purple-400/10 dark:text-purple-300 flex items-center justify-center font-bold text-xs font-mono group-hover:scale-110 transition-transform">
                      {`0${index + 1}`}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm group-hover:text-purple-400 transition-colors">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-slate-400 text-xs leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
