import React from 'react';
import { Terminal, ChevronUp, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Footer() {
  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleScrollToLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const position = elementRect - bodyRect - offset;
      window.scrollTo({ top: position, behavior: 'smooth' });
    }
  };

  return (
    <footer 
      id="main-footer"
      className="bg-slate-950 border-t border-slate-900 text-slate-400 py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center pb-8 border-b border-slate-900">
          
          {/* Logo Brand info */}
          <div className="text-center md:text-left space-y-2">
            <div className="flex items-center justify-center md:justify-start space-x-2">
              <Terminal className="h-5 w-5 text-purple-400" />
              <span className="text-white font-extrabold tracking-tight text-base font-sans">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-xs font-mono text-slate-500">
              {"Aspiring Full Stack Engineer | Bengaluru, IN"}
            </p>
          </div>

          {/* Quick links lists */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {quickLinks.map((link) => (
              <a
                id={`footer-link-${link.name.toLowerCase()}`}
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollToLink(e, link.href)}
                className="text-xs text-slate-500 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Social icons connection + Back to Top */}
          <div className="flex items-center justify-center md:justify-end space-x-6">
            <div className="flex items-center space-x-3.5">
              <a
                id="footer-social-github"
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Direct link to Github"
                className="text-slate-500 hover:text-slate-300 transition-colors"
              >
                <Github className="h-4.5 w-4.5" />
              </a>
              <a
                id="footer-social-linkedin"
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Direct link to LinkedIn"
                className="text-slate-500 hover:text-slate-300 transition-colors"
              >
                <Linkedin className="h-4.5 w-4.5" />
              </a>
              <a
                id="footer-social-email"
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Direct link to Email"
                className="text-slate-500 hover:text-slate-300 transition-colors"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>

            <div className="h-5 w-[1px] bg-slate-900 hidden sm:block" />

            <button
              id="footer-back-to-top"
              onClick={handleScrollToTop}
              aria-label="Back to top"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all cursor-pointer shadow focus:outline-none"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
          </div>

        </div>

        {/* Copy segment */}
        <div className="pt-8 text-center md:flex md:items-center md:justify-between text-[11px] text-slate-600 font-mono">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className="mt-2 md:mt-0">{"Designed & Engineered with React + Tailwind 4"}</p>
        </div>

      </div>
    </footer>
  );
}
