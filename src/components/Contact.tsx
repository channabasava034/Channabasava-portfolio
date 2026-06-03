import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Sparkles, Github, Linkedin } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<'success' | 'error' | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Core Client-Side Validations
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill out all the input fields before sending.');
      setStatus('error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Please enter a valid email address.');
      setStatus('error');
      return;
    }

    // Process Simulated Submission
    setIsSending(true);
    setStatus(null);

    setTimeout(() => {
      setIsSending(false);
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' }); // Clear fields after submission
      // Autoclose notification after 5 seconds
      setTimeout(() => setStatus(null), 5000);
    }, 1800);
  };

  return (
    <section 
      id="contact" 
      className="py-24 bg-slate-900 border-t border-slate-855 text-slate-100 relative"
    >
      <div className="absolute top-1/3 left-10 w-80 h-80 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono border border-blue-500/20 mb-3"
          >
            <Sparkles className="h-3 w-3" />
            <span>{"GET IN TOUCH"}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            {"Contact Me"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-2 text-slate-400 max-w-xl mx-auto text-sm font-mono"
          >
            {"Reach out for professional opportunities, projects, or collaborations."}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-6">
          
          {/* Left Details Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-950 border border-slate-850 p-6 sm:p-8 rounded-2xl space-y-6">
              <h3 className="text-lg font-bold text-white tracking-tight pb-4 border-b border-slate-850">
                {"Contact Information"}
              </h3>

              <div className="space-y-4">
                {/* Email Item */}
                <div className="flex items-start space-x-3.5 group">
                  <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/15 group-hover:scale-105 transition-transform">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">{"Email Me"}</span>
                    <a 
                      id="contact-email-link"
                      href={`mailto:${PERSONAL_INFO.email}`} 
                      className="text-slate-300 font-semibold text-sm hover:text-blue-400 transition-colors break-all"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Location Item */}
                <div className="flex items-start space-x-3.5 group">
                  <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/15 group-hover:scale-105 transition-transform">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">{"Location"}</span>
                    <span className="text-slate-300 font-semibold text-sm">
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                </div>

                {/* Optional Phone Item */}
                <div className="flex items-start space-x-3.5 group">
                  <div className="p-2.5 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/15 group-hover:scale-105 transition-transform">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">{"Let's Talk"}</span>
                    <a 
                      id="contact-phone-link"
                      href={`tel:${PERSONAL_INFO.phone}`} 
                      className="text-slate-300 font-semibold text-sm hover:text-pink-400 transition-colors"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Connected social rails */}
              <div className="pt-6 border-t border-slate-850">
                <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-3.5">
                  {"Connected Rails:"}
                </h4>
                <div className="flex items-center space-x-3">
                  <a
                    id="contact-social-github"
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Direct link to Github"
                    className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                  >
                    <Github className="h-4.5 w-4.5" />
                  </a>
                  <a
                    id="contact-social-linkedin"
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Direct link to LinkedIn"
                    className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                  >
                    <Linkedin className="h-4.5 w-4.5" />
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Right Actual Form Panel */}
          <div className="lg:col-span-8">
            <div className="bg-slate-950 border border-slate-850 p-6 sm:p-8 rounded-2xl relative">
              
              {/* Floating Alert System */}
              <AnimatePresence>
                {status && (
                  <motion.div
                    id="contact-notification-toast"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`p-4 rounded-xl mb-6 flex items-start space-x-3 text-sm leading-relaxed ${
                      status === 'success' 
                        ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' 
                        : 'bg-rose-500/10 border border-rose-500/30 text-rose-400'
                    }`}
                  >
                    {status === 'success' ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                        <div>
                          <span className="font-bold block">{"Message Transmitted!"}</span>
                          <span>{"Your professional inquiry was submitted successfully. I will reach out shortly."}</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-5 w-5 shrink-0" />
                        <div>
                          <span className="font-bold block">{"Input Verification Failed"}</span>
                          <span>{errorMessage}</span>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <form id="contact-form" onSubmit={handleFormSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name-input" className="block text-xs font-mono text-slate-400 font-bold uppercase tracking-wider">
                      {"Your Name"}
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      name="name"
                      placeholder="e.g. Jane Doe"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-slate-905 border border-slate-850 hover:border-slate-700/80 focus:border-blue-500 p-3 rounded-xl text-sm text-slate-100 transition-colors focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email-input" className="block text-xs font-mono text-slate-400 font-bold uppercase tracking-wider">
                      {"Email Address"}
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      name="email"
                      placeholder="e.g. name@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-slate-905 border border-slate-850 hover:border-slate-700/80 focus:border-blue-500 p-3 rounded-xl text-sm text-slate-100 transition-colors focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject-input" className="block text-xs font-mono text-slate-400 font-bold uppercase tracking-wider">
                    {"Subject"}
                  </label>
                  <input
                    id="subject-input"
                    type="text"
                    name="subject"
                    placeholder="e.g. Opportunity / project inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-slate-905 border border-slate-850 hover:border-slate-700/80 focus:border-blue-500 p-3 rounded-xl text-sm text-slate-100 transition-colors focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message-input" className="block text-xs font-mono text-slate-400 font-bold uppercase tracking-wider">
                    {"Your Message"}
                  </label>
                  <textarea
                    id="message-input"
                    name="message"
                    rows={4}
                    placeholder="Provide details about your project or role opportunities..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-slate-905 border border-slate-850 hover:border-slate-700/80 focus:border-blue-500 p-3 rounded-xl text-sm text-slate-100 transition-colors focus:outline-none resize-none"
                  />
                </div>

                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={isSending}
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:opacity-95 text-white shadow-lg shadow-purple-500/10 font-bold text-sm tracking-wide rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-500/30 transition-all cursor-pointer group active:scale-98"
                >
                  {isSending ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      <span>{"Sending Message..."}</span>
                    </>
                  ) : (
                    <>
                      <span>{"Transmit Inquiry"}</span>
                      <Send className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
