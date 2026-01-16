
import React, { useRef } from 'react';
import { BIKE_CATEGORIES, GALLERY_ITEMS } from '../constants';

interface AboutProps {
  onOpenSpec: () => void;
}

const About: React.FC<AboutProps> = ({ onOpenSpec }) => {
  const categoriesRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const scrollContainer = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const { scrollLeft, clientWidth } = ref.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      ref.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
      {/* Disciplines Section */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-10 md:mb-16">
        <div className="max-w-2xl">
          <div className="inline-block px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-md text-blue-500 text-[10px] font-bold uppercase tracking-[0.4em] mb-4">Disciplines</div>
          <h2 className="text-5xl md:text-8xl font-oswald uppercase leading-[0.8] mb-6 tracking-tighter text-slate-900 dark:text-white">
            THE <span className="text-blue-500 italic block">MACHINES</span>
          </h2>
          <p className="text-slate-600 dark:text-white/40 text-base md:text-lg font-light leading-relaxed">
            Engineering kinetic sculptures that translate every gram of effort into pure momentum.
          </p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={() => scrollContainer(categoriesRef, 'left')}
            className="w-12 h-12 rounded-full glass border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all active:scale-90 shadow-md text-slate-900 dark:text-white"
            aria-label="Scroll left"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button 
            onClick={() => scrollContainer(categoriesRef, 'right')}
            className="w-12 h-12 rounded-full glass border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all active:scale-90 shadow-md text-slate-900 dark:text-white"
            aria-label="Scroll right"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="rotate-180"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
        </div>
      </div>

      <div 
        ref={categoriesRef}
        className="flex overflow-x-auto gap-8 no-scrollbar snap-x snap-mandatory scroll-smooth pb-12 mb-12 px-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {BIKE_CATEGORIES.map((cat, idx) => (
          <div 
            key={idx}
            className="min-w-[85vw] sm:min-w-[60vw] lg:min-w-[28vw] snap-center group relative h-full transition-all duration-700"
          >
            <div className="glass-card rounded-[3rem] p-8 md:p-10 flex flex-col h-full min-h-[600px] relative overflow-hidden group-hover:border-blue-500/40 shadow-xl">
                <div className="absolute -top-10 -right-10 text-[10rem] md:text-[15rem] font-oswald text-slate-900/[0.03] dark:text-white/[0.02] pointer-events-none italic select-none transition-colors duration-700">
                  {idx + 1}
                </div>

                <div className="relative z-10 flex-1">
                    <div className="w-16 h-16 rounded-2xl bg-blue-600/5 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center mb-8 transition-all duration-700 shadow-lg group-hover:bg-blue-600 group-hover:text-white">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5.5 17.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM18.5 17.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
                            <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
                            <circle cx="15" cy="5" r="1" />
                        </svg>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-oswald text-slate-900 dark:text-white mb-4 uppercase tracking-tighter group-hover:text-blue-500 transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-slate-500 dark:text-white/40 leading-relaxed font-light mb-8 text-sm md:text-base group-hover:text-slate-700 dark:group-hover:text-white/60 transition-colors">
                        {cat.description}
                    </p>
                </div>

                <div className="relative z-10 mt-auto">
                    <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-8 border border-slate-200 dark:border-white/10 shadow-lg transform group-hover:scale-[1.02] transition-transform duration-700">
                        <img 
                            src={cat.image} 
                            alt={cat.title} 
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1s] ease-out group-hover:scale-110"
                            loading="lazy"
                        />
                    </div>
                    
                    <button 
                      onClick={onOpenSpec}
                      className="w-full py-5 rounded-[1.5rem] bg-slate-900 dark:bg-white text-white dark:text-black font-black uppercase tracking-[0.3em] text-[10px] group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 flex items-center justify-center gap-4 active:scale-95 shadow-lg"
                    >
                        Configure Build
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </button>
                </div>
            </div>
          </div>
        ))}
      </div>

      {/* Gallery Section */}
      <div className="relative py-12">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-6">
            <div className="max-w-2xl">
                <span className="text-blue-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-3 block">Engineering Lab</span>
                <h3 className="text-4xl md:text-6xl font-oswald uppercase tracking-tighter mb-4 leading-none text-slate-900 dark:text-white">ULTIMATE <span className="text-slate-400/20 dark:text-white/20 italic block md:inline">SERIES</span></h3>
            </div>
            <div className="flex gap-3">
                <button 
                  onClick={() => scrollContainer(galleryRef, 'left')}
                  className="w-12 h-12 rounded-full glass border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-md text-slate-900 dark:text-white"
                  aria-label="Previous gallery"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
                </button>
                <button 
                  onClick={() => scrollContainer(galleryRef, 'right')}
                  className="w-12 h-12 rounded-full glass border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-md text-slate-900 dark:text-white"
                  aria-label="Next gallery"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="rotate-180"><path d="M15 18l-6-6 6-6"/></svg>
                </button>
            </div>
        </div>

        <div 
          ref={galleryRef}
          className="flex overflow-x-auto gap-8 no-scrollbar snap-x snap-mandatory scroll-smooth pb-12 px-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
            {GALLERY_ITEMS.map((item) => (
                <div key={item.id} className="min-w-[85vw] md:min-w-[65vw] snap-center">
                    <div className="relative h-[450px] md:h-[650px] rounded-[3rem] overflow-hidden group border border-slate-200 dark:border-white/10 shadow-2xl">
                        <img 
                          src={item.image} 
                          className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-110" 
                          alt={item.title} 
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                        
                        <div className="absolute inset-0 p-10 md:p-16 flex flex-col justify-end">
                            <div className="max-w-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                                <div className="inline-flex items-center gap-3 glass px-5 py-2 rounded-full mb-6 border-white/20">
                                   <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                                   <span className="text-white font-black uppercase tracking-[0.4em] text-[9px]">{item.feature}</span>
                                </div>
                                <h4 className="text-4xl md:text-7xl font-oswald text-white uppercase mb-8 tracking-tighter leading-none">{item.title}</h4>
                                <div className="grid grid-cols-2 gap-4 md:gap-6">
                                    {item.specs.map((spec, sidx) => (
                                        <div key={sidx} className="bg-white/10 backdrop-blur-3xl p-6 rounded-[1.5rem] border border-white/10">
                                            <p className="text-[9px] text-white/40 uppercase font-black tracking-[0.3em] mb-2">{spec.label}</p>
                                            <p className="text-white font-oswald text-xl md:text-3xl uppercase tracking-wider">{spec.value}</p>
                                        </div>
                                    ))}
                                </div>
                                <button 
                                  onClick={onOpenSpec}
                                  className="mt-10 px-10 py-5 bg-white text-black rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.4em] hover:bg-blue-600 hover:text-white transition-all active:scale-95 flex items-center gap-4"
                                >
                                  Request Blueprint
                                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default About;
