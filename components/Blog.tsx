
import React, { useRef } from 'react';
import { BLOG_POSTS } from '../constants';

const Blog: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="container mx-auto px-6 py-12 md:py-20">
      <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-8">
        <div className="relative">
          <div className="absolute -top-10 -left-10 -z-10">
            <h3 className="text-[10vw] font-oswald text-slate-900/[0.03] dark:text-white/[0.02] uppercase select-none tracking-tighter">INSIGHTS</h3>
          </div>
          <h2 className="text-5xl md:text-7xl font-oswald uppercase mb-4 tracking-tighter text-slate-900 dark:text-white">THE <span className="text-slate-400 dark:text-white/20 italic">COLLECTIVE</span></h2>
          <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.4em] text-blue-500">
              <div className="w-10 h-px bg-blue-500/30"></div>
              <span>Journal & Engineering Lab</span>
          </div>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={() => scroll('left')}
            className="w-12 h-12 rounded-full glass border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-md text-slate-900 dark:text-white"
            aria-label="Previous posts"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button 
            onClick={() => scroll('right')}
            className="w-12 h-12 rounded-full glass border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-md text-slate-900 dark:text-white"
            aria-label="Next posts"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="rotate-180"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex overflow-x-auto gap-6 pb-8 no-scrollbar snap-x snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {BLOG_POSTS.map((post) => (
          <article 
            key={post.id} 
            className="min-w-[85vw] md:min-w-[45vw] lg:min-w-[30vw] snap-center group glass-card rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden flex flex-col h-full border border-slate-200 dark:border-white/5 shadow-lg transition-all duration-700"
          >
            <div className="relative h-64 md:h-80 overflow-hidden">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover transition-all duration-[2s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="absolute top-6 left-6 glass px-5 py-2 rounded-xl text-[9px] font-bold tracking-widest uppercase backdrop-blur-3xl border border-white/20 text-white group-hover:bg-blue-600">
                {post.date}
              </div>
            </div>
            
            <div className="p-10 md:p-12 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="text-3xl md:text-4xl font-oswald text-slate-900 dark:text-white mb-6 group-hover:text-blue-500 transition-colors uppercase leading-[1.1] tracking-tight">
                  {post.title}
                </h3>
                <p className="text-slate-500 dark:text-white/40 text-base md:text-lg leading-relaxed mb-10 font-light group-hover:text-slate-700 dark:group-hover:text-white/60 transition-colors line-clamp-2">
                  {post.excerpt}
                </p>
              </div>
              
              <button className="flex items-center justify-between w-full group/btn pb-2 border-b border-slate-200 dark:border-white/10 hover:border-blue-500 transition-all">
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-900 dark:text-white group-hover/btn:text-blue-500 transition-colors">Full Report</span>
                <div className="w-10 h-10 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center group-hover/btn:bg-blue-600 group-hover/btn:border-blue-600 group-hover/btn:text-white transition-all group-hover/btn:rotate-45 text-slate-900 dark:text-white">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
