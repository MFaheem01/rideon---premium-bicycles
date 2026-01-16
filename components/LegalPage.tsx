
import React from 'react';
import { ViewType } from '../types';

interface LegalPageProps {
  type: ViewType;
  onBack: () => void;
}

const LegalPage: React.FC<LegalPageProps> = ({ type, onBack }) => {
  const content = {
    help: {
      title: 'Help Center',
      tag: 'SUPPORT_UNIT',
      code: 'HC-770',
      description: 'Technical guidance and operational support for your RIDEON machine.',
      sections: [
        { q: 'ASSEMBLY GUIDANCE', a: 'RIDEON bikes arrive 95% assembled. You only need to install the front wheel, seatpost, and handlebar using the provided torque wrench. Follow the "Initial Setup" video in our mobile app for calibration.' },
        { q: 'BATTERY OPTIMIZATION', a: 'To maximize the lifespan of your Bio-Sync battery, avoid complete discharges. Keep the charge between 20% and 80% for long-term storage and use only the supplied high-voltage charger.' },
        { q: 'SHIPPING & RETURNS', a: 'We offer worldwide white-glove delivery. If your machine doesn\'t meet your performance expectations, you can return it within 30 days in its original flight case for a full refund minus shipping.' },
        { q: 'TECHNICAL SERVICE', a: 'Standard maintenance can be performed by any certified carbon specialist. However, structural audits and firmware resets must be logged via our authorized Global Lab network.' },
      ]
    },
    warranty: {
      title: 'Warranty',
      tag: 'PROTECTION_CORE',
      code: 'WR-992',
      description: 'Comprehensive structural and component coverage for RIDEON pilots.',
      sections: [
        { q: 'FRAME PROTECTION', a: 'Lifetime structural warranty for the original owner on all T1100 G-Carbon framesets. This covers manufacturing defects and structural fatigue under normal operating conditions.' },
        { q: 'COMPONENT COVERAGE', a: 'Electronic shifting systems, hydraulic brakes, and integrated motors are covered for 24 months. Consumables like tires and chains are excluded unless defective from the factory.' },
        { q: 'CRASH REPLACEMENT', a: 'In the event of an unsanctioned impact, RIDEON offers a 40% discount on replacement framesets for registered pilots. A structural ultrasound scan is required for all claims.' },
        { q: 'PAINT & FINISH', a: 'The aesthetic finish and integrated decals are covered against peeling or fading for 12 months, provided the bike is not cleaned with high-pressure water systems.' },
      ]
    },
    privacy: {
      title: 'Privacy',
      tag: 'DATA_ENCRYPTION',
      code: 'PV-101',
      description: 'Your pilot telemetry is your own. We prioritize encryption and sovereignty.',
      sections: [
        { q: 'TELEMETRY LOGGING', a: 'Your velocity, cadence, and power metrics are stored locally on the bike\'s hub. Cloud syncing to the RIDEON App is optional and uses 256-bit end-to-end encryption.' },
        { q: 'STRAVA INTEGRATION', a: 'When linked to third-party platforms, only the GPS and performance tokens you authorize are shared. We never share your biometric "Pilot Pulse" data with outside entities.' },
        { q: 'DATA SOVEREIGNTY', a: 'You have full control over your data. At any time, you can trigger a "Protocol Wipe" from the cockpit settings to permanently delete all local and cloud-synced history.' },
        { q: 'COOKIES & TRACKING', a: 'Our digital interface uses functional cookies to remember your pilot profile and configuration preferences. We do not use tracking pixels for third-party advertising.' },
      ]
    },
    terms: {
      title: 'Terms',
      tag: 'ENGAGEMENT_RULES',
      code: 'TR-440',
      description: 'Legal guidelines and pilot engagement protocols for high-velocity operation.',
      sections: [
        { q: 'PILOT LIABILITY', a: 'Cycling at high speeds is inherently dangerous. By operating a RIDEON machine, you acknowledge all risks and agree to maintain your equipment to professional standards.' },
        { q: 'USAGE LIMITATIONS', a: 'Our racing models are designed for paved or gravel surfaces as specified. Using an Aero-Sprint model for downhill mountain biking immediately voids all safety certifications.' },
        { q: 'SOFTWARE LICENSING', a: 'The RIDEON OS is proprietary. Attempting to "jailbreak" the motor controller or modify performance governors is a breach of the pilot agreement and voids the warranty.' },
        { q: 'ARBITRATION', a: 'Any disputes arising from equipment performance or safety will be settled through binding arbitration in accordance with International Cycling Safety Protocols.' },
      ]
    }
  };

  const active = content[type as keyof typeof content] || content.help;

  return (
    <div className="min-h-screen pt-32 md:pt-48 pb-32 px-6 animate-in fade-in duration-1000">
      <div className="container mx-auto max-w-6xl">
        
        {/* Header Navigation */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16 border-b border-slate-200 dark:border-white/5 pb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-10 h-[1px] bg-blue-500"></span>
              <span className="text-blue-500 font-mono text-[9px] tracking-[0.5em] uppercase">{active.tag}</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-oswald text-slate-900 dark:text-white uppercase tracking-tighter leading-none">
              {active.title} <span className="text-blue-500 italic">Lab</span>
            </h1>
          </div>
          <div className="flex flex-col md:items-end">
            <span className="text-[10px] font-black tracking-[0.4em] text-slate-400 dark:text-white/20 uppercase mb-2">Internal Index</span>
            <span className="text-3xl md:text-4xl font-oswald text-slate-900 dark:text-white tracking-widest">{active.code}</span>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">
          {/* Summary Column */}
          <div className="lg:col-span-4 space-y-10">
            <div>
              <p className="text-base md:text-lg text-slate-600 dark:text-white/40 leading-relaxed font-light mb-10">
                {active.description}
              </p>
              
              <button 
                onClick={onBack}
                className="group flex items-center gap-5 glass px-8 py-4 rounded-2xl border-slate-200 dark:border-white/10 hover:border-blue-500/50 transition-all shadow-sm active:scale-95"
              >
                <div className="w-10 h-10 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white transition-all text-slate-900 dark:text-white">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-900 dark:text-white">Back to Command</span>
              </button>
            </div>

            {/* Micro-HUD Decorations */}
            <div className="hidden lg:block space-y-6 pt-10 border-t border-slate-100 dark:border-white/5">
              <div className="flex items-center gap-4 p-4 border-l-2 border-blue-500 bg-blue-500/5">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="text-[9px] font-mono text-slate-400 dark:text-white/30 uppercase tracking-widest">Protocol Sync Active</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="h-1 bg-slate-200 dark:bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500/30 w-full animate-pulse" style={{ animationDelay: `${i * 200}ms` }}></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Details Column */}
          <div className="lg:col-span-8 space-y-12">
            {active.sections.map((section, idx) => (
              <div 
                key={idx} 
                className="group relative flex gap-6 md:gap-10 border-b border-slate-100 dark:border-white/5 pb-10 hover:border-blue-500/20 transition-all duration-500"
              >
                <div className="flex-shrink-0 pt-1">
                  <span className="font-oswald text-xl md:text-2xl text-blue-500 opacity-30 group-hover:opacity-100 transition-opacity">0{idx + 1}</span>
                </div>
                <div>
                  <h3 className="text-xs md:text-sm font-black text-slate-900 dark:text-white uppercase tracking-[0.3em] mb-4 group-hover:text-blue-600 transition-colors">
                    {section.q}
                  </h3>
                  <p className="text-sm md:text-base text-slate-500 dark:text-white/40 leading-relaxed font-light max-w-2xl group-hover:text-slate-800 dark:group-hover:text-white/60 transition-colors">
                    {section.a}
                  </p>
                </div>
              </div>
            ))}
            
            {/* Contact Terminal */}
            <div className="mt-8 p-8 md:p-12 glass rounded-[2rem] border border-slate-200 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500 mb-2">Awaiting Pilot Signal</p>
                <p className="text-xl text-slate-900 dark:text-white font-oswald uppercase tracking-widest">Support Laboratory 01</p>
              </div>
              <a 
                href="mailto:oyit8t@gmail.com" 
                className="flex items-center gap-4 bg-slate-900 dark:bg-white text-white dark:text-black px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-blue-600 hover:text-white transition-all shadow-md"
              >
                <span>Initialize Transmission</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalPage;
