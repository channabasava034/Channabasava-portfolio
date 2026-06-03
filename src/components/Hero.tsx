import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, ArrowRight, Download, CheckCircle, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const roles = PERSONAL_INFO.subTitles;
  const period = 100; // time between characters

  useEffect(() => {
    let ticker = setInterval(() => {
      handleType();
    }, isDeleting ? period / 2 : period);

    return () => {
      clearInterval(ticker);
    };
  }, [typedText, isDeleting, roleIndex]);

  const handleType = () => {
    const currentRole = roles[roleIndex];
    if (!isDeleting) {
      setTypedText(currentRole.substring(0, typedText.length + 1));
      if (typedText === currentRole) {
        // Pause at full word
        setTimeout(() => setIsDeleting(true), 1500);
      }
    } else {
      setTypedText(currentRole.substring(0, typedText.length - 1));
      if (typedText === '') {
        setIsDeleting(false);
        setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
      }
    }
  };

  const handleDownloadResume = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!PERSONAL_INFO.resumeUrl) return;

    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      setDownloadSuccess(true);

      const link = document.createElement('a');
      link.href = PERSONAL_INFO.resumeUrl;
      link.setAttribute('download', `Channabasava_Resume.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => setDownloadSuccess(false), 3000);
    }, 1500);
  };

  const handleScrollToContact = () => {
    const target = document.querySelector('#contact');
    if (target) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const position = elementRect - bodyRect - offset;
      window.scrollTo({ top: position, behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-slate-900 text-slate-100 dark:bg-slate-950 transition-colors duration-300"
    >
      {/* Decorative Blur Background Circles */}
      <div className="absolute top-20 left-10 md:left-20 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl animate-pulse-glow" style={{ animationDelay: '0s' }} />
      <div className="absolute bottom-20 right-10 md:right-20 w-80 h-80 rounded-full bg-purple-500/10 blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-cyan-400/10 blur-3xl animate-pulse-glow" style={{ animationDelay: '4s' }} />

      {/* Grid Overlay for Tech aesthetics */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(51,65,85,0.15),transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Content Info */}
          <div className="col-span-1 lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              id="hero-badge"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 dark:bg-blue-400/10 dark:text-blue-300 text-xs font-mono border border-blue-500/20 shadow-sm"
            >
              <Terminal className="h-3.5 w-3.5 animate-pulse" />
              <span>{"AVAILABLE FOR INTERNSHIPS & ROLES 2026"}</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h4
                id="hero-greet"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-base font-mono font-medium tracking-wide text-purple-400 dark:text-purple-300"
              >
                {"Hi, my name is"}
              </motion.h4>

              <motion.h1
                id="hero-name"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white focus:outline-none"
              >
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500">
                  {PERSONAL_INFO.name}
                </span>
              </motion.h1>

              {/* Typewriter Effect Row */}
              <motion.h2
                id="hero-typed-heading"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-300 flex items-center justify-center lg:justify-start h-10"
              >
                <span>{"I'm an "}</span>
                <span className="ml-2 text-blue-400 border-r-2 border-blue-400 pr-1 animate-pulse">
                  {typedText}
                </span>
              </motion.h2>

              <motion.p
                id="hero-tagline"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed"
              >
                {PERSONAL_INFO.tagline}
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              id="hero-ctas"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                id="hero-cta-contact"
                onClick={handleScrollToContact}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 font-semibold text-white shadow-lg hover:shadow-purple-500/20 active:scale-95 transition-all group focus:ring-4 focus:ring-purple-500/30 focus:outline-none"
              >
                <span>{"Get In Touch"}</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-cta-resume"
                onClick={handleDownloadResume}
                disabled={isDownloading || downloadSuccess}
                className={`w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl border font-semibold hover:bg-slate-800 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${
                  downloadSuccess 
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' 
                    : 'border-slate-700 text-slate-300'
                }`}
              >
                {isDownloading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-blue-400" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    <span>{"Downloading..."}</span>
                  </>
                ) : downloadSuccess ? (
                  <>
                    <CheckCircle className="h-4 w-4 text-emerald-400" />
                    <span>{"Downloaded PDF!"}</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 text-slate-400 group-hover:text-white" />
                    <span>{"Get Resume"}</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Social Connect links */}
            <motion.div
              id="hero-socials"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex items-center justify-center lg:justify-start space-x-4 pt-4"
            >
              <a
                id="hero-social-github"
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Account Link"
                className="p-2.5 rounded-lg border border-slate-700/60 text-slate-400 hover:text-white hover:border-slate-600 transition-colors focus:ring-2 focus:ring-blue-500/50 focus:outline-none"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                id="hero-social-linkedin"
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Account Link"
                className="p-2.5 rounded-lg border border-slate-700/60 text-slate-400 hover:text-white hover:border-slate-600 transition-colors focus:ring-2 focus:ring-blue-500/50 focus:outline-none"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                id="hero-social-email"
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Send direct email"
                className="p-2.5 rounded-lg border border-slate-700/60 text-slate-400 hover:text-white hover:border-slate-600 transition-colors focus:ring-2 focus:ring-blue-500/50 focus:outline-none"
              >
                <Mail className="h-5 w-5" />
              </a>
            </motion.div>
          </div>

          {/* Right Visual graphics banner */}
          <div className="col-span-1 lg:col-span-12 lg:col-start-9 md:opacity-100 flex justify-center">
            <motion.div
              id="hero-avatar"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80"
            >
              {/* Spinning gradient decorative ring */}
              <div className="absolute inset-0 rounded-3xl bg-[conic-gradient(from_0deg,#3b82f6,#8b5cf6,#06b6d4,#f97316,#3b82f6)] animate-spin" style={{ animationDuration: '12s' }} />
              <div className="absolute inset-1 rounded-3xl bg-slate-900 flex flex-col items-center justify-center p-6 text-center shadow-inner">
                
                {/* Tech Dashboard Mock avatar widget */}
                <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white mb-4 shadow-md font-bold text-2xl font-mono">
                  {"CB"}
                </div>
                <h3 className="font-mono text-cyan-400 text-xs font-bold tracking-wider uppercase mb-1">
                  {"SYSTEM: LOADED"}
                </h3>
                <h2 className="text-white font-bold text-sm">
                  {PERSONAL_INFO.name}
                </h2>
                <span className="text-[10px] text-slate-400 font-mono mt-1">
                  {"RYMEC CSE STUDENT"}
                </span>

                <div className="w-full mt-4 space-y-1.5 font-mono text-left bg-slate-950/80 p-3 rounded-lg border border-slate-800/80">
                  <div className="text-[10px] text-slate-500 flex justify-between">
                    <span>{"LANG:"}</span>
                    <span className="text-blue-400 font-bold">{"Java / JS / TS"}</span>
                  </div>
                  <div className="text-[10px] text-slate-500 flex justify-between">
                    <span>{"BACKEND:"}</span>
                    <span className="text-purple-400 font-bold">{"Spring Boot"}</span>
                  </div>
                  <div className="text-[10px] text-slate-500 flex justify-between">
                    <span>{"MOBILE:"}</span>
                    <span className="text-orange-400 font-bold">{"Android Native"}</span>
                  </div>
                  <div className="text-[10px] text-slate-500 flex justify-between">
                    <span>{"DATABASE:"}</span>
                    <span className="text-cyan-400 font-bold">{"MySQL & Postgres"}</span>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
