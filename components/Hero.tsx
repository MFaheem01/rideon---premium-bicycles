
import React, { useEffect, useState } from 'react';

interface HeroProps {
  onOpenSpec: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenSpec }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToMachines = () => {
    const element = document.getElementById('about');
    if (element) {
      const navOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const benefits = [
    {
      title: 'Ultralight Core',
      desc: 'T1100 Grade Carbon',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
          <line x1="16" y1="8" x2="2" y2="22" />
          <line x1="17.5" y1="15" x2="9" y2="15" />
        </svg>
      )
    },
    {
      title: 'Aero Dynamic',
      desc: 'Wind Tunnel Tested',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      )
    },
    {
      title: 'Elite Security',
      desc: 'Lifetime Frame Care',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      )
    }
  ];

  return (
    <div className="relative min-h-[95vh] md:min-h-screen flex items-center pt-32 md:pt-40 pb-16 overflow-hidden">
      {/* Background Flow Elements */}
      <div className="absolute top-[10%] left-[5%] w-64 h-64 md:w-[600px] md:h-[600px] bg-blue-600/10 dark:bg-blue-600/10 blur-[180px] rounded-full animate-blob pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[5%] w-64 h-64 md:w-[500px] md:h-[500px] bg-purple-600/10 dark:bg-purple-600/10 blur-[150px] rounded-full animate-blob pointer-events-none" style={{ animationDelay: '4s' }}></div>

      {/* Parallax Background Video */}
      <div
        className="absolute inset-0 -z-20 overflow-hidden"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      >
        <div className="relative w-full h-full">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute min-w-full min-h-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 object-cover opacity-20 dark:opacity-60 pointer-events-none"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-cyclist-training-at-sunset-41444-large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white/40 to-white dark:from-black dark:via-black/60 dark:to-black transition-colors duration-500"></div>
          <div className="absolute inset-0 bg-blue-900/10 mix-blend-color-dodge opacity-10"></div>
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[linear-gradient(rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.1)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass mb-6 md:mb-10 border border-blue-500/30 shadow-sm">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-black tracking-[0.4em] text-slate-800 dark:text-white uppercase">Aerospace Precision Lab</span>
            </div>
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-oswald text-slate-900 dark:text-white leading-[0.8] mb-8 md:mb-12 tracking-tighter text-glow">
              FAST <br />
              <span className="text-blue-500 italic relative inline-block">
                FORWARD
                <span className="absolute -bottom-2 md:-bottom-4 left-0 w-1/2 h-1 md:h-2 bg-blue-500/40 blur-sm"></span>
              </span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-slate-600 dark:text-white/40 max-w-xl mb-10 md:mb-14 leading-relaxed font-light mx-auto lg:mx-0">
              Merging aerospace innovation with raw potential. Every RIDEON chassis is sculpted for the ultimate pursuit of speed.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 md:gap-6 mb-16">
              <button
                onClick={onOpenSpec}
                className="group relative overflow-hidden bg-slate-900 dark:bg-white text-white dark:text-black px-8 md:px-12 py-5 md:py-6 rounded-2xl md:rounded-[2rem] font-black uppercase tracking-[0.3em] text-[10px] md:text-xs transition-all hover:shadow-2xl active:scale-95 shadow-lg"
              >
                <span className="relative z-10">Get Your Spec</span>
                <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-700 cubic-bezier(0.16, 1, 0.3, 1)"></div>
              </button>
              <button
                onClick={scrollToMachines}
                className="glass text-slate-900 dark:text-white px-8 md:px-12 py-5 md:py-6 rounded-2xl md:rounded-[2rem] font-black uppercase tracking-[0.3em] text-[10px] md:text-xs border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 transition-all flex items-center gap-4 active:scale-95 group shadow-sm"
              >
                Explore Lab
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="group-hover:translate-x-2 transition-transform"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative order-1 lg:order-2 overflow-hidden">
            <div className="animate-float">
              <div className="relative z-10 hero-image-container overflow-hidden group">
                <div className='overflow-hidden'>
                  <img
                    src="https://images.pexels.com/photos/9471134/pexels-photo-9471134.jpeg"
                    alt="Premium Racing Bike"
                    className="w-full h-[350px] md:h-[600px] overflow-hidden lg:h-[700px] object-cover scale-105 group-hover:scale-110 transition-transform duration-[10s]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-transparent opacity-40"></div>

                <div className="absolute inset-0 pointer-events-none p-6 md:p-12 flex flex-col justify-between">
                  <div className="flex justify-end">
                    <div className="glass px-5 py-3 md:px-8 md:py-6 rounded-2xl md:rounded-[2rem] border border-blue-500/30 backdrop-blur-3xl shadow-xl">
                      <div className="text-blue-600 dark:text-blue-400 font-oswald text-3xl md:text-5xl leading-none tracking-tighter">6.4<span className="text-sm md:text-base ml-1 font-inter font-black uppercase opacity-60">kg</span></div>
                      <div className="text-[8px] md:text-[9px] uppercase tracking-[0.4em] text-slate-500 dark:text-black/30 font-black mt-2">Featherweight Series</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-blue-600/5 dark:bg-blue-600/10 blur-[150px] -z-10 rounded-full animate-pulse pointer-events-none"></div>
          </div>
        </div>

        {/* Benefits Bar */}
        <div className="mt-16 lg:mt-32 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {benefits.map((benefit, idx) => (
            <div
              key={idx}
              className="glass p-8 rounded-[2rem] border border-slate-200 dark:border-white/10 hover:border-blue-500/40 transition-all group hover:-translate-y-2 duration-500 flex items-center gap-6 shadow-sm hover:shadow-xl"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-blue-600 dark:text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
                {benefit.icon}
              </div>
              <div>
                <h4 className="font-oswald text-lg md:text-xl uppercase tracking-wider text-slate-900 dark:text-white mb-1 group-hover:text-blue-600 transition-colors">
                  {benefit.title}
                </h4>
                <p className="text-[9px] uppercase font-black tracking-[0.3em] text-slate-400 dark:text-white/20">
                  {benefit.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
