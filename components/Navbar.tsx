
import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../constants';
import { ViewType } from '../types';

interface NavbarProps {
  onToggleTheme: () => void;
  currentTheme: 'dark' | 'light';
  onOpenAuth: () => void;
  onOpenSpec: () => void;
  isLoggedIn: boolean;
  onLogout: () => void;
  onHome: () => void;
  onNavigate?: (view: ViewType) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onToggleTheme, currentTheme, onOpenAuth, onOpenSpec, isLoggedIn, onLogout, onHome, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const handleMobileAuth = () => {
    setMobileMenuOpen(false);
    onOpenAuth();
  };

  const handleMobileSpec = () => {
    setMobileMenuOpen(false);
    onOpenSpec();
  };

  const handleMobileNav = (view: ViewType) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
        onNavigate(view);
    } else {
        onHome();
    }
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
          scrolled ? 'py-2 md:py-3' : 'py-4 md:py-8'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className={`glass px-4 md:px-8 py-2 md:py-4 rounded-[1.2rem] md:rounded-[2.5rem] flex items-center justify-between transition-all duration-700 border ${
            scrolled 
              ? 'shadow-2xl bg-white/85 dark:bg-black/40 backdrop-blur-[50px] border-white/30 dark:border-white/10' 
              : 'bg-transparent border-transparent'
          }`}>
            {/* Logo */}
            <div className="flex items-center gap-3 group cursor-pointer" onClick={() => { onHome(); window.scrollTo({top:0, behavior:'smooth'}); }}>
              <div className="w-10 h-10 md:w-14 md:h-14 bg-blue-600/5 dark:bg-white/5 rounded-2xl flex items-center justify-center border border-slate-200 dark:border-white/10 group-hover:border-blue-500 group-hover:bg-blue-600/10 transition-all duration-700 group-hover:rotate-[15deg] group-hover:scale-110 relative overflow-hidden">
                <div className="absolute inset-0 bg-blue-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors relative z-10">
                  <circle cx="18.5" cy="17.5" r="3.5" />
                  <circle cx="5.5" cy="17.5" r="3.5" />
                  <circle cx="15" cy="5" r="1" />
                  <path d="M15 7a2 2 0 0 1 2 2" />
                  <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
                </svg>
              </div>
              <span className="font-oswald text-2xl md:text-4xl tracking-tighter text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors duration-500 uppercase">RIDEON</span>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-10">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="relative text-[10px] font-black text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-all tracking-[0.4em] uppercase group py-2"
                >
                  <span className="relative z-10 group-hover:text-blue-500 transition-all duration-300 transform group-hover:-translate-y-1 inline-block">
                    {item.label}
                  </span>
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[3px] bg-blue-600 transition-all duration-500 ease-out group-hover:w-full rounded-full"></span>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3 md:gap-5">
              {/* Auth Button - Updated Light Mode Only */}
              {isLoggedIn ? (
                <button 
                  onClick={onLogout}
                  className="hidden sm:flex items-center gap-3 glass px-8 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.3em] text-slate-900 dark:text-white hover:bg-red-500 hover:text-white transition-all border border-slate-200 dark:border-white/10 active:scale-95 group"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>
                  <span>Log Out</span>
                </button>
              ) : (
                <button 
                  onClick={onOpenAuth}
                  className="hidden sm:flex items-center gap-3 glass px-8 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.3em] text-slate-900 dark:text-white hover:bg-blue-600 hover:text-black hover:border-blue-600 hover:shadow-xl hover:shadow-blue-500/20 dark:hover:bg-white dark:hover:bg-white dark:hover:text-black dark:hover:border-white transition-all border border-slate-200 dark:border-white/10 active:scale-95 group"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="group-hover:scale-110 transition-transform"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  <span>Sign In</span>
                </button>
              )}

              <button 
                onClick={onToggleTheme}
                className="w-12 h-12 md:w-14 md:h-14 glass rounded-2xl flex items-center justify-center border-slate-200 dark:border-white/10 text-slate-900 dark:text-white hover:text-blue-500 hover:border-blue-500/50 transition-all active:scale-90"
                aria-label="Toggle Theme"
              >
                {currentTheme === 'dark' ? (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
                ) : (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                )}
              </button>

              <button 
                onClick={onOpenSpec}
                className="hidden md:block relative group overflow-hidden bg-slate-900 dark:bg-white text-white dark:text-black px-10 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.3em] transition-all hover:shadow-xl active:scale-95"
              >
                <span className="relative z-10">Initialize</span>
                <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-700 cubic-bezier(0.16, 1, 0.3, 1)"></div>
              </button>

              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden w-12 h-12 md:w-14 md:h-14 glass rounded-2xl flex items-center justify-center border-slate-200 dark:border-white/10 text-slate-900 dark:text-white hover:text-blue-500 hover:border-blue-500/50 transition-all active:scale-90 relative z-[70]"
              >
                <div className="relative w-6 h-6 flex items-center justify-center">
                  <span className={`absolute h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? 'w-6 rotate-45' : 'w-5 -translate-y-1.5'}`}></span>
                  <span className={`absolute h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : 'w-6'}`}></span>
                  <span className={`absolute h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? 'w-6 -rotate-45' : 'w-4 translate-y-1.5'}`}></span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 z-[65] lg:hidden transition-all duration-700 ease-in-out ${
          mobileMenuOpen ? 'visible' : 'invisible'
        }`}
      >
        <div 
          className={`absolute inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-xl transition-opacity duration-700 ${
            mobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMobileMenuOpen(false)}
        ></div>
        
        <div 
          className={`absolute top-0 right-0 h-full w-full sm:w-[85%] max-w-lg bg-white dark:bg-[#050505] shadow-2xl transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          } border-l border-slate-200 dark:border-white/10 flex flex-col overflow-hidden`}
        >
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-10 right-10 z-[80] w-14 h-14 glass rounded-[1.5rem] flex items-center justify-center border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white hover:bg-blue-600 hover:text-white transition-all active:scale-90"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>

          <div className="p-12 pt-40 md:p-16 flex-1 flex flex-col justify-start">
            <h2 className="text-7xl font-oswald uppercase tracking-tighter text-slate-900 dark:text-white mb-16">NAVIGATE</h2>
            <div className="space-y-6 md:space-y-10">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="group flex items-center gap-10"
                >
                  <span className="text-xs font-black text-slate-300 dark:text-white/10 group-hover:text-blue-500">0{idx + 1}</span>
                  <span className="text-6xl font-oswald uppercase tracking-tighter text-slate-900 dark:text-white group-hover:text-blue-500 transition-all">{item.label}</span>
                </a>
              ))}
              
              <div className="pt-10 space-y-4">
                <button onClick={() => handleMobileNav('help')} className="block text-slate-400 hover:text-blue-500 transition-colors uppercase font-black tracking-widest text-xs">Help Center</button>
                <button onClick={() => handleMobileNav('warranty')} className="block text-slate-400 hover:text-blue-500 transition-colors uppercase font-black tracking-widest text-xs">Warranty</button>
              </div>
            </div>
          </div>

          <div className="p-12 border-t border-slate-100 dark:border-white/10">
            {isLoggedIn ? (
              <button onClick={() => { onLogout(); setMobileMenuOpen(false); }} className="w-full h-20 rounded-[2rem] bg-red-500 text-white font-black uppercase tracking-[0.3em] text-xs transition-all active:scale-95 mb-4">Log Out</button>
            ) : (
              <button onClick={handleMobileAuth} className="w-full h-20 rounded-[2rem] bg-slate-900 dark:bg-white text-white dark:text-black font-black uppercase tracking-[0.3em] text-xs transition-all active:scale-95 mb-4 hover:bg-blue-600 hover:text-white">Sign In</button>
            )}
            <button onClick={handleMobileSpec} className="w-full h-20 rounded-[2rem] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white font-black uppercase tracking-[0.3em] text-xs transition-all active:scale-95">Initialize Build</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
