import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal } from 'lucide-react';
import { ThemeProvider } from './components/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

function PortfolioApp() {
  const [isLoading, setIsLoading] = useState(true);
  const [bootText, setBootText] = useState('Initializing local compilers...');
  const [bootProgress, setBootProgress] = useState(0);

  useEffect(() => {
    // Simulator parameters for a premium tech boot trace sequence
    const logs = [
      { progress: 15, text: 'Resolving Spring Boot context...' },
      { progress: 40, text: 'Binding Hibernate repositories with MySQL schemas...' },
      { progress: 70, text: 'Optimizing Android MVVM views & gradle modules...' },
      { progress: 95, text: 'Deploying React interactive pipelines...' },
      { progress: 100, text: 'System ready.' },
    ];

    let currentLogIdx = 0;
    
    const progressInterval = setInterval(() => {
      setBootProgress((prev) => {
        const next = prev + 1.5;
        if (next >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        
        // Update boot status traces
        const currentLog = logs[currentLogIdx];
        if (currentLog && next >= currentLog.progress) {
          setBootText(currentLog.text);
          currentLogIdx++;
        }
        
        return next;
      });
    }, 25);

    const loaderTimeout = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(loaderTimeout);
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <motion.div
          id="portfolio-preloader"
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-slate-100 p-6"
        >
          {/* preloader widget content */}
          <div className="max-w-md w-full space-y-6 text-center">
            
            {/* Spinning code element icon */}
            <div className="relative mx-auto h-16 w-16 rounded-2xl bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 p-0.5 shadow-xl shadow-purple-500/10">
              <div className="h-full w-full rounded-[14px] bg-slate-950 flex items-center justify-center">
                <Terminal className="h-8 w-8 text-blue-400 animate-pulse" />
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-bold font-mono tracking-tight text-white block">
                {"Channabasava_Portfolio.sh"}
              </h2>
              <div className="text-xs text-slate-500 font-mono flex justify-center items-center h-5">
                <span>{bootText}</span>
              </div>
            </div>

            {/* Micro Progress horizontal bar */}
            <div className="space-y-1.5 pt-2">
              <div className="h-[4px] w-full bg-slate-900 rounded-full overflow-hidden border border-slate-900">
                <motion.div 
                  className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 rounded-full"
                  style={{ width: `${bootProgress}%` }}
                />
              </div>
              <div className="flex justify-between font-mono text-[9px] text-slate-600">
                <span>{"BOOTSTRAP PROCESS"}</span>
                <span>{`${Math.round(bootProgress)}%`}</span>
              </div>
            </div>

          </div>
        </motion.div>
      ) : (
        <motion.div
          id="portfolio-main-layout"
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="min-h-screen bg-slate-900 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 flex flex-col"
        >
          <Navbar />
          <main className="flex-grow">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Certifications />
            <Achievements />
            <Contact />
          </main>
          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}
