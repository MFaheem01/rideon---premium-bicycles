
import React, { useState } from 'react';

interface SpecModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SpecModal: React.FC<SpecModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [config, setConfig] = useState({
    type: '',
    tier: '',
    email: ''
  });

  if (!isOpen) return null;

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(4);
    setTimeout(() => {
      onClose();
      setStep(1);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 md:p-6">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-500"
        onClick={onClose}
      ></div>
      
      <div className="relative w-full max-w-2xl glass-card rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden border border-white/20 shadow-3xl animate-in zoom-in-95 duration-500">
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 text-white/40 hover:text-white transition-all z-20 p-2 hover:bg-white/10 rounded-full"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="p-10 md:p-16">
          {step === 1 && (
            <div className="animate-in slide-in-from-right-8 duration-500">
              <span className="text-blue-500 font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">Step 01 / 03</span>
              <h2 className="text-4xl md:text-5xl font-oswald text-white mb-8 uppercase tracking-tighter leading-none">Choose Your Discipline</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['Road', 'Mountain', 'Urban'].map(type => (
                  <button 
                    key={type}
                    onClick={() => { setConfig({ ...config, type }); nextStep(); }}
                    className={`p-6 md:p-10 glass rounded-[2rem] border transition-all flex flex-col items-center gap-6 group hover:scale-105 active:scale-95 ${config.type === type ? 'border-blue-500 bg-blue-500/20 shadow-[0_0_30px_rgba(59,130,246,0.3)]' : 'border-white/5 hover:border-blue-500/50'}`}
                  >
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${config.type === type ? 'bg-blue-600 text-white' : 'bg-white/5 text-white/40 group-hover:text-blue-500'}`}>
                       <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                         <circle cx="18.5" cy="17.5" r="3.5" /><circle cx="5.5" cy="17.5" r="3.5" /><circle cx="15" cy="5" r="1" />
                         <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
                       </svg>
                    </div>
                    <span className="font-oswald uppercase tracking-wider text-white text-lg">{type}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in slide-in-from-right-8 duration-500">
              <span className="text-blue-500 font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">Step 02 / 03</span>
              <h2 className="text-4xl md:text-5xl font-oswald text-white mb-8 uppercase tracking-tighter leading-none">Performance Tier</h2>
              <div className="space-y-4">
                {[
                  { id: 'standard', label: 'Standard Velocity', desc: 'Aluminum frameset with reliable mechanical groupset.' },
                  { id: 'pro', label: 'Pro Carbon', desc: 'Full carbon frameset with electronic shifting.' },
                  { id: 'elite', label: 'Elite Aero', desc: 'Ultra-lightweight carbon with integrated aero cockpit.' }
                ].map(tier => (
                  <button 
                    key={tier.id}
                    onClick={() => { setConfig({ ...config, tier: tier.id }); nextStep(); }}
                    className={`w-full p-6 glass rounded-2xl border text-left transition-all hover:scale-[1.02] active:scale-95 group flex items-center justify-between ${config.tier === tier.id ? 'border-blue-500 bg-blue-500/20' : 'border-white/5 hover:border-blue-500/30'}`}
                  >
                    <div>
                      <p className={`font-oswald text-xl uppercase tracking-wider mb-1 transition-colors ${config.tier === tier.id ? 'text-blue-500' : 'text-white group-hover:text-blue-400'}`}>{tier.label}</p>
                      <p className="text-white/40 text-sm font-light">{tier.desc}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${config.tier === tier.id ? 'bg-blue-600 border-blue-500 text-white' : 'border-white/10 text-white/20 group-hover:border-blue-500/50 group-hover:text-blue-500'}`}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M9 18l6-6-6-6" /></svg>
                    </div>
                  </button>
                ))}
              </div>
              <button onClick={prevStep} className="mt-8 text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 hover:text-white transition-colors">Back to Discipline</button>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={handleFinish} className="animate-in slide-in-from-right-8 duration-500">
              <span className="text-blue-500 font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">Step 03 / 03</span>
              <h2 className="text-4xl md:text-5xl font-oswald text-white mb-8 uppercase tracking-tighter leading-none">Finalize Build</h2>
              <p className="text-white/40 mb-10 font-light text-lg">Your custom RIDEON blueprint is ready. Provide your signal to receive the technical schematics.</p>
              <div className="space-y-6">
                <div className="relative group">
                  <input 
                    type="email" 
                    required
                    placeholder="your@signal.com"
                    className="w-full glass bg-white/5 border-b border-white/10 px-8 py-6 focus:outline-none focus:border-blue-500 transition-all text-white text-lg placeholder:text-white/10"
                    value={config.email}
                    onChange={(e) => setConfig({...config, email: e.target.value})}
                  />
                  <div className="absolute bottom-0 left-0 h-0.5 bg-blue-600 w-0 group-focus-within:w-full transition-all duration-700"></div>
                </div>
                <button className="w-full bg-blue-600 text-white py-6 rounded-2xl font-black uppercase tracking-[0.3em] hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all transform active:scale-95 relative overflow-hidden group">
                  <span className="relative z-10">Generate Schematics</span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform"></div>
                </button>
                <button type="button" onClick={prevStep} className="w-full text-[10px] font-bold uppercase tracking-[0.5em] text-white/30 hover:text-white transition-colors">Adjust Config</button>
              </div>
            </form>
          )}

          {step === 4 && (
            <div className="text-center py-10 animate-in zoom-in-90 duration-500">
              <div className="w-32 h-32 bg-blue-600/10 rounded-[2.5rem] border border-blue-500/30 flex items-center justify-center mx-auto mb-10 shadow-[0_0_50px_rgba(59,130,246,0.2)]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-12 h-12 text-blue-500 animate-pulse">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h2 className="text-5xl font-oswald text-white mb-6 uppercase tracking-tighter">Transmission Sent</h2>
              <p className="text-white/40 font-light text-xl max-w-sm mx-auto leading-relaxed">The high-fidelity schematics have been dispatched to your digital signal.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SpecModal;
