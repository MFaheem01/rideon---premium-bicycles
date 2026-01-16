
import React from 'react';

const Features: React.FC = () => {
  const highlights = [
    {
      title: 'Aerospace Grade',
      desc: 'Precision machined T1100 carbon fiber for maximum stiffness-to-weight ratio.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      color: 'blue'
    },
    {
      title: 'Neural Braking',
      desc: 'Smart hydraulic sensors that adapt braking force based on speed and terrain tilt.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2v4" />
          <path d="M12 18v4" />
          <path d="M4.93 4.93l2.83 2.83" />
          <path d="M16.24 16.24l2.83 2.83" />
          <path d="M2 12h4" />
          <path d="M18 12h4" />
          <path d="M4.93 19.07l2.83-2.83" />
          <path d="M16.24 7.76l2.83-2.83" />
        </svg>
      ),
      color: 'purple'
    },
    {
      title: 'Bio-Sync Tech',
      desc: 'Integrated biometric sensors that sync with your devices to optimize gear ratios.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      ),
      color: 'emerald'
    }
  ];

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid lg:grid-cols-3 gap-8">
        {highlights.map((item, idx) => (
          <div 
            key={idx} 
            className="group relative glass-card p-10 rounded-[3rem] overflow-hidden border border-slate-200 dark:border-white/10 hover:border-blue-500/50 transition-all duration-500"
          >
            {/* Background Glow */}
            <div className={`absolute -top-20 -right-20 w-40 h-40 bg-${item.color}-500/10 blur-[80px] rounded-full group-hover:scale-150 transition-transform duration-700`}></div>
            
            <div className={`w-16 h-16 rounded-2xl bg-${item.color}-500/10 flex items-center justify-center text-${item.color}-500 mb-8 border border-${item.color}-500/20 shadow-lg group-hover:bg-${item.color}-500 group-hover:text-white transition-all duration-500 group-hover:rotate-[10deg]`}>
              {item.icon}
            </div>
            
            <h3 className="text-3xl font-oswald text-slate-900 dark:text-white mb-4 uppercase tracking-tighter">
              {item.title}
            </h3>
            
            <p className="text-slate-500 dark:text-white/40 leading-relaxed font-light text-lg">
              {item.desc}
            </p>

            <div className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span>Technical Data</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
