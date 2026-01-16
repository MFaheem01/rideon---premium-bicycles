
import React, { useState } from 'react';
import { ViewType } from '../types';

interface FooterProps {
  onNavigate: (view: ViewType) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const socials = [
    { 
      name: 'Facebook', 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
        </svg>
      ), 
      hoverGradient: 'hover:bg-gradient-to-br hover:from-[#1877F2] hover:to-[#0052cc] hover:shadow-[#1877F2]/30', 
    },
    { 
      name: 'Instagram', 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      ), 
      hoverGradient: 'hover:bg-gradient-to-br hover:from-[#833ab4] hover:via-[#fd1d1d] hover:to-[#fcb045] hover:shadow-orange-500/30', 
    },
    { 
      name: 'Twitter', 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M22 4s-1 2-2 3c1.2 1.5 0 2.4-4.5 9-5.5 8-10 1-10-1 0 0 2.5-1 4-2.5-1.5-1-1.5-2.5-1.5-3 1.5 1 3 .5 3 .5s-3-2.5-1.5-4.5c.5-.5 1 0 2 0 1-1 1-2 1-2s.5 2 2 3"></path>
        </svg>
      ), 
      hoverGradient: 'hover:bg-gradient-to-br hover:from-[#1DA1F2] hover:to-[#0d8ddb] hover:shadow-[#1DA1F2]/30', 
    },
    { 
      name: 'YouTube', 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
        </svg>
      ), 
      hoverGradient: 'hover:bg-gradient-to-br hover:from-[#FF0000] hover:to-[#cc0000] hover:shadow-red-500/30', 
    }
  ];

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail('');
    }, 3000);
  };

  return (
    <footer className="relative mt-20 md:mt-40 pb-20 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute bottom-0 left-0 w-full h-[500px] pointer-events-none -z-10">
        <div className="absolute bottom-[-10%] left-[10%] w-[400px] h-[400px] bg-blue-600/5 blur-[150px] rounded-full animate-blob"></div>
        <div className="absolute bottom-[-5%] right-[10%] w-[350px] h-[350px] bg-purple-600/5 blur-[150px] rounded-full animate-blob" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mb-24">
        {/* VIP Card with Subtle Gradient Accent corners */}
        <div className="relative overflow-hidden bg-white/70 dark:bg-[#030303] backdrop-blur-[120px] rounded-[3rem] md:rounded-[6rem] p-10 md:p-24 border border-slate-200 dark:border-white/[0.08] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.05)] dark:shadow-[0_80px_160px_-40px_rgba(0,0,0,0.8)] group transition-all duration-1000 hover:border-blue-500/20">
          
          {/* Subtle VIP Gradients */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <div className="absolute -top-[10%] -left-[10%] w-1/2 h-1/2 bg-gradient-to-br from-blue-600/[0.05] via-transparent to-transparent opacity-60 dark:opacity-40"></div>
            <div className="absolute -bottom-[10%] -right-[10%] w-1/2 h-1/2 bg-gradient-to-tl from-purple-600/[0.05] via-transparent to-transparent opacity-60 dark:opacity-40"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/[0.03] blur-[60px] rounded-full animate-pulse"></div>
          </div>

          <div className="grid lg:grid-cols-4 gap-12 md:gap-24 relative z-10">
            
            <div className="lg:col-span-2 space-y-10 md:space-y-12">
              <div 
                className="flex items-center gap-6 group/logo cursor-pointer" 
                onClick={() => { onNavigate('home'); window.scrollTo({top:0, behavior:'smooth'}); }}
              >
                <div className="w-16 h-16 md:w-20 md:h-20 bg-slate-50 dark:bg-white/[0.02] rounded-3xl flex items-center justify-center border border-slate-200 dark:border-white/10 shadow-xl transition-all duration-1000 group-hover/logo:rotate-[15deg] group-hover/logo:scale-110 group-hover/logo:border-blue-500 group-hover/logo:shadow-blue-500/20">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-slate-900 dark:text-white group-hover/logo:text-blue-500 transition-colors">
                    <circle cx="18.5" cy="17.5" r="3.5" />
                    <circle cx="5.5" cy="17.5" r="3.5" />
                    <circle cx="15" cy="5" r="1" />
                    <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="font-oswald text-4xl md:text-6xl tracking-tighter text-slate-900 dark:text-white uppercase leading-none group-hover/logo:text-blue-500 transition-colors duration-500">RIDEON</span>
                  <span className="text-[9px] font-black tracking-[0.6em] text-blue-500 uppercase mt-2">Kinetic Precision Lab</span>
                </div>
              </div>

              <p className="text-slate-600 dark:text-white/40 text-lg md:text-xl leading-relaxed font-light max-w-xl">
                Engineering sculptures of pure momentum. Every frame is a testament to the pursuit of ultimate velocity.
              </p>
              
              <div className="max-w-md space-y-6">
                <h5 className="text-[11px] font-black uppercase tracking-[0.5em] text-blue-500">Signal Subscription</h5>
                <form onSubmit={handleNewsletter} className="relative group/form">
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="pilot@rideon-ops.com"
                      className="w-full bg-slate-100/50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 rounded-2xl px-6 py-5 md:px-8 md:py-6 focus:outline-none focus:border-blue-500 transition-all text-slate-900 dark:text-white shadow-sm text-base md:text-lg placeholder:text-slate-400 dark:placeholder:text-white/10"
                    />
                    <button 
                      type="submit"
                      className="absolute right-2 top-2 bottom-2 aspect-square bg-slate-900 dark:bg-white text-white dark:text-black rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-2xl active:scale-95 group/btn"
                    >
                        {submitted ? (
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="animate-in zoom-in duration-300">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                        ) : (
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="group-hover/btn:translate-x-1 transition-transform">
                            <path d="M5 12h14M12 5l7 7-7 7"/>
                          </svg>
                        )}
                    </button>
                </form>
              </div>

              {/* Enhanced Full-Gradient Social Icons */}
              <div className="flex gap-4 md:gap-5">
                {socials.map((social) => (
                  <a 
                    key={social.name} 
                    href="#" 
                    className={`w-12 h-12 md:w-14 md:h-14 bg-white dark:bg-white/[0.03] rounded-2xl flex items-center justify-center transition-all duration-500 border border-slate-200 dark:border-white/[0.08] ${social.hoverGradient} hover:text-white hover:border-transparent text-slate-600 dark:text-white/60 hover:shadow-2xl hover:-translate-y-2 active:scale-90 group`} 
                    aria-label={social.name}
                  >
                    <div className="group-hover:scale-110 transition-transform duration-500">
                      {social.icon}
                    </div>
                  </a>
                ))}
              </div>
            </div>
            
            <div className="space-y-8 md:space-y-12">
              <h4 className="font-oswald uppercase text-xl md:text-2xl tracking-widest text-blue-500">The Base</h4>
              <ul className="space-y-4 md:space-y-5 text-slate-500 dark:text-white/30 font-black">
                <li><button onClick={() => { onNavigate('home'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-blue-500 transition-all uppercase text-[10px] md:text-[11px] tracking-[0.4em] hover:translate-x-2 inline-block">Home Command</button></li>
                <li><a href="#about" className="hover:text-blue-500 transition-all uppercase text-[10px] md:text-[11px] tracking-[0.4em] hover:translate-x-2 inline-block">The Machines</a></li>
                <li><a href="#blog" className="hover:text-blue-500 transition-all uppercase text-[10px] md:text-[11px] tracking-[0.4em] hover:translate-x-2 inline-block">Signal Intel</a></li>
                <li><a href="#contact" className="hover:text-blue-500 transition-all uppercase text-[10px] md:text-[11px] tracking-[0.4em] hover:translate-x-2 inline-block">Join Us</a></li>
              </ul>
            </div>

            <div className="space-y-8 md:space-y-12">
              <h4 className="font-oswald uppercase text-xl md:text-2xl tracking-widest text-blue-500">Protocols</h4>
              <ul className="space-y-4 md:space-y-5 text-slate-500 dark:text-white/30 font-black">
                <li><button onClick={() => onNavigate('help')} className="hover:text-blue-500 transition-all uppercase text-[10px] md:text-[11px] tracking-[0.4em] hover:translate-x-2 inline-block">Help Center</button></li>
                <li><button onClick={() => onNavigate('warranty')} className="hover:text-blue-500 transition-all uppercase text-[10px] md:text-[11px] tracking-[0.4em] hover:translate-x-2 inline-block">Warranty Lab</button></li>
                <li><button onClick={() => onNavigate('privacy')} className="hover:text-blue-500 transition-all uppercase text-[10px] md:text-[11px] tracking-[0.4em] hover:translate-x-2 inline-block">Data Privacy</button></li>
                <li><button onClick={() => onNavigate('terms')} className="pe-14 hover:text-blue-500 transition-all uppercase text-[10px] md:text-[11px] tracking-[0.4em] hover:translate-x-2 inline-block">Engagement Terms</button></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-6 relative">
          <div className="hr-gradient-dynamic mb-12 shadow-[0_0_20px_rgba(59,130,246,0.1)]"></div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 text-center md:text-left">
              <div className="space-y-2">
                <p className="text-[11px] text-slate-900 dark:text-white/70 uppercase font-black tracking-[0.5em] mb-1">
                  © 2024 RIDEON Inc.
                </p>
                <div className="flex items-center justify-center md:justify-start gap-4">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
                  <p className="text-[9px] text-slate-400 dark:text-white/20 uppercase font-black tracking-[0.3em]">
                    Aerospace Kinetic Architecture // Version 2.4.0
                  </p>
                </div>
              </div>
              
              <div className="flex flex-col md:items-end gap-4">
                <a 
                  href="mailto:oyit8t@gmail.com" 
                  className="text-lg md:text-xl font-oswald text-slate-900 dark:text-white hover:text-blue-500 transition-all tracking-widest uppercase flex items-center gap-3 group"
                >
                  <span className="group-hover:translate-x-1 transition-transform">mf7227164@gmail.com</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-blue-500"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
                <div className="flex gap-8 text-[9px] text-slate-400 dark:text-white/20 uppercase font-black tracking-[0.4em]">
                  <span className="hover:text-blue-500 cursor-default transition-colors">Lab 01 (HQ)</span>
                  <span className="hover:text-blue-500 cursor-default transition-colors">Global Operations</span>
                </div>
              </div>
          </div>
      </div>
    </footer>
  );
};

export default Footer;
