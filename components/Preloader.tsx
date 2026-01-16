
import React, { useEffect, useState } from 'react';

const Preloader: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev >= 100 ? 100 : prev + (Math.random() * 20)));
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[1000] bg-[#020202] flex flex-col items-center justify-center transition-opacity duration-1000">
      <div className="relative mb-12">
        <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2.5rem] bg-blue-600/5 border border-blue-500/10 flex items-center justify-center animate-pulse-slow">
           <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-blue-500">
              <circle cx="18.5" cy="17.5" r="3.5" />
              <circle cx="5.5" cy="17.5" r="3.5" />
              <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
           </svg>
        </div>
        <div className="absolute inset-0 border-[3px] border-blue-500/10 rounded-[3rem] scale-125 animate-[spin_4s_linear_infinite]"></div>
      </div>
      
      <div className="text-center">
        <h2 className="font-oswald text-5xl md:text-7xl text-white tracking-[0.3em] mb-4 uppercase">RIDEON</h2>
        <p className="text-[11px] text-blue-500 font-black uppercase tracking-[0.8em] mb-16 opacity-60">Initializing Core</p>
        
        <div className="w-72 h-[2px] bg-white/5 rounded-full overflow-hidden relative">
          <div 
            className="h-full bg-blue-600 transition-all duration-300 ease-out shadow-[0_0_20px_rgba(37,99,235,1)]"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
