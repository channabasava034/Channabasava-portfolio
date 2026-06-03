import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X, Sun, Moon, Terminal, GraduationCap, Code2, Briefcase, Award, Send } from 'lucide-react';
import { useTheme } from './ThemeContext';
import { PERSONAL_INFO } from '../data';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  
  // Track continuous scroll progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const navLinks = [
    { name: 'About', href: '#about', icon: GraduationCap },
    { name: 'Skills', href: '#skills', icon: Code2 },
    { name: 'Projects', href: '#projects', icon: Terminal },
    { name: 'Experience', href: '#experience', icon: Briefcase },
    { name: 'Certifications', href: '#certifications', icon: Award },
    { name: 'Contact', href: '#contact', icon: Send },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of the navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = targetElement.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav 
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-slate-900/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200/10 shadow-lg' 
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Scroll indicator bar */}
      <motion.div 
        id="scroll-progress-indicator"
        className="h-[3px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 origin-left" 
        style={{ scaleX }} 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo / Branding */}
          <a 
            id="nav-logo"
            href="#hero" 
            onClick={(e) => handleScrollToSection(e, '#hero')}
            className="flex items-center space-x-2 group focus:outline-none"
          >
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 p-[2px] shadow-md shadow-purple-500/10 group-hover:shadow-purple-500/25 transition-all">
              <div className="h-full w-full rounded-[6px] bg-slate-905 dark:bg-slate-900 flex items-center justify-center">
                <span className="text-white font-mono text-sm font-extrabold group-hover:rotate-12 transition-transform duration-200">
                  {"C"}
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-slate-900 dark:text-white font-bold tracking-tight text-sm leading-tight">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-slate-500 dark:text-slate-400 font-mono text-[10px] tracking-widest uppercase">
                {"CS Engineer"}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <a
                id={`desktop-nav-${link.name.toLowerCase()}`}
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollToSection(e, link.href)}
                className="px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors focus:ring-2 focus:ring-purple-500/50 focus:outline-none"
              >
                {link.name}
              </a>
            ))}
            
            <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2" />

            {/* Dark Mode Toggle */}
            <button
              id="theme-toggle-desktop"
              onClick={toggleTheme}
              aria-label="Toggle visual theme"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50 focus:ring-2 focus:ring-purple-500/50 focus:outline-none transition-colors"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5 text-amber-400 animate-pulse-glow" />
              ) : (
                <Moon className="h-5 w-5 text-indigo-600" />
              )}
            </button>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center space-x-2">
            {/* Theme Toggle Mobile */}
            <button
              id="theme-toggle-mobile"
              onClick={toggleTheme}
              aria-label="Toggle visual theme"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50 focus:outline-none"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5 text-amber-400" />
              ) : (
                <Moon className="h-5 w-5 text-indigo-600" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <motion.div 
          id="mobile-navigation-drawer"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-slate-900 border-b border-slate-800 w-full"
        >
          <div className="px-2 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => {
              const IconComp = link.icon;
              return (
                <a
                  id={`mobile-nav-${link.name.toLowerCase()}`}
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollToSection(e, link.href)}
                  className="flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-semibold text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
                >
                  <IconComp className="h-5 w-5 text-slate-400 group-hover:text-white" />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
