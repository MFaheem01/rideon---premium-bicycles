
import React, { useState, useEffect } from 'react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = 'hidden';
    } else {
      const timer = setTimeout(() => setIsVisible(false), 500);
      document.body.style.overflow = 'unset';
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen && !isVisible) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (onSuccess) onSuccess();
    }, 1500);
  };

  return (
    <div 
      className={`fixed inset-0 z-[300] flex items-center justify-center p-4 transition-all duration-500 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-xl" 
        onClick={onClose}
      ></div>
      
      <div className={`relative w-full max-w-lg bg-white dark:bg-[#080808] rounded-[3.5rem] overflow-hidden border border-slate-200 dark:border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.4)] transition-all duration-700 transform ${
        isOpen ? 'translate-y-0 scale-100' : 'translate-y-20 scale-90'
      }`}>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full pointer-events-none animate-pulse"></div>

        <button 
          onClick={onClose}
          className="absolute top-10 right-10 z-[310] text-slate-400 dark:text-white/30 hover:text-blue-600 dark:hover:text-white transition-all p-3 hover:bg-slate-100 dark:hover:bg-white/5 rounded-2xl group"
          aria-label="Close terminal"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:rotate-90 transition-transform duration-300">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="p-12 md:p-16">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-blue-600/10 border border-blue-500/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
               <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-blue-500">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
               </svg>
            </div>
            <h2 className="text-5xl font-oswald text-slate-900 dark:text-white uppercase tracking-tighter mb-3">
              {isLogin ? 'Pilot Login' : 'Create Signal'}
            </h2>
            <p className="text-[10px] text-blue-500 font-bold uppercase tracking-[0.6em]">Secure Terminal Access</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {!isLogin && (
              <div className="space-y-3 group">
                <label className="text-[10px] uppercase font-black tracking-[0.4em] text-slate-400 dark:text-white/20 ml-2">Pilot Callsign</label>
                <input type="text" required placeholder="E.g. Velocity_One" className="w-full bg-slate-50 dark:bg-white/[0.03] border-b border-slate-200 dark:border-white/10 focus:border-blue-500 px-6 py-5 focus:outline-none transition-all text-slate-900 dark:text-white font-light text-lg" />
              </div>
            )}
            
            <div className="space-y-3 group">
              <label className="text-[10px] uppercase font-black tracking-[0.4em] text-slate-400 dark:text-white/20 ml-2">Email Identity</label>
              <input type="email" required placeholder="pilot@rideon.com" className="w-full bg-slate-50 dark:bg-white/[0.03] border-b border-slate-200 dark:border-white/10 focus:border-blue-500 px-6 py-5 focus:outline-none transition-all text-slate-900 dark:text-white font-light text-lg" />
            </div>

            <div className="space-y-3 group">
              <label className="text-[10px] uppercase font-black tracking-[0.4em] text-slate-400 dark:text-white/20 ml-2">Secure Cipher</label>
              <input type="password" required placeholder="••••••••••••" className="w-full bg-slate-50 dark:bg-white/[0.03] border-b border-slate-200 dark:border-white/10 focus:border-blue-500 px-6 py-5 focus:outline-none transition-all text-slate-900 dark:text-white font-light text-lg" />
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full h-20 bg-slate-900 dark:bg-white text-white dark:text-black rounded-[2rem] font-black uppercase tracking-[0.3em] text-xs hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-4 active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>{isLogin ? 'Initialize Link' : 'Register Signal'}</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </>
              )}
            </button>
          </form>

          <div className="mt-12 text-center">
            <button onClick={() => setIsLogin(!isLogin)} className="text-[10px] text-slate-400 dark:text-white/30 hover:text-blue-500 transition-all uppercase tracking-[0.4em] font-black">
              {isLogin ? "No active signal? Register now" : "Already registered? Restore link"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
