import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Award, Code, Compass, HeartHandshake, Milestone } from 'lucide-react';
import { ACHIEVEMENTS_DATA, Achievement } from '../data';

// Helper subcomponent to handle number count up animations
function Counter({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [value, duration, hasStarted]);

  return <span ref={elementRef}>{count}</span>;
}

export default function Achievements() {
  const getIcon = (id: string) => {
    switch (id) {
      case 'ach-1': return <Code className="h-6 w-6 text-blue-400" />;
      case 'ach-2': return <Compass className="h-6 w-6 text-purple-400" />;
      case 'ach-3': return <Award className="h-6 w-6 text-orange-400" />;
      default: return <HeartHandshake className="h-6 w-6 text-pink-400" />;
    }
  };

  return (
    <section 
      id="achievements" 
      className="py-20 bg-slate-900 border-t border-slate-850 text-slate-100 relative overflow-hidden"
    >
      {/* Visual neon circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS_DATA.map((ach) => (
            <motion.div
              id={`achievement-card-${ach.id}`}
              key={ach.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              className="bg-slate-950 border border-slate-850 p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between group"
            >
              {/* Dynamic light gradient inside achievement cards */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-500/5 via-transparent to-transparent rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                <div className="p-2.5 w-fit rounded-lg bg-slate-900 border border-slate-800 text-slate-300 mb-4 group-hover:scale-105 transition-transform duration-250">
                  {getIcon(ach.id)}
                </div>

                <div className="flex items-baseline space-x-1">
                  <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-mono">
                    <Counter value={ach.count} />
                  </h3>
                  <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 font-mono">
                    {ach.suffix}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-slate-200 mt-2 tracking-tight group-hover:text-blue-400 transition-colors">
                  {ach.title}
                </h4>
              </div>

              <p className="mt-2 text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-900">
                {ach.description}
              </p>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
