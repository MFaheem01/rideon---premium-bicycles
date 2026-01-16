import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
      <div className="max-w-7xl mx-auto glass rounded-[2.5rem] md:rounded-[4rem] overflow-hidden border border-slate-200 dark:border-white/5 shadow-2xl relative transition-all">
        <div className="grid lg:grid-cols-5 min-h-[auto] lg:min-h-[750px]">
          {/* Left Panel */}
          <div className="lg:col-span-2 relative p-8 md:p-14 flex flex-col justify-between overflow-hidden bg-slate-50 dark:bg-white/[0.03] border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/5">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] pointer-events-none opacity-[0.05] dark:opacity-[0.07] animate-float rotate-12">
                <img 
                    src="https://plus.unsplash.com/premium_photo-1678727283198-74db6f970acf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Q29udGFjdCUyMFZpc3VhbCUyMGJpY3ljbGV8ZW58MHx8MHx8fDA%3D" 
                    alt="Contact Visual"
                    className="w-full h-full rounded-full object-contain"
                />
            </div>

            <div className="relative z-10">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-blue-600/10 dark:bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mb-10 transition-transform hover:scale-110">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-blue-600 dark:text-blue-400">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                 </svg>
              </div>
              <h2 className="text-5xl md:text-7xl font-oswald uppercase tracking-tighter leading-[0.8] mb-12 text-slate-900 dark:text-white">
                JOIN <br /><span className="text-blue-500 italic">US</span>
              </h2>
              
              <div className="space-y-10">
                <div>
                  <p className="text-[10px] text-slate-400 dark:text-white/30 font-bold uppercase tracking-[0.4em] mb-4">Laboratory Mail</p>
                  <a href="mailto:oyit8t@gmail.com" className="font-oswald text-2xl md:text-3xl text-slate-900 dark:text-white hover:text-blue-500 transition-colors break-words">mf7227164@gmail.com</a>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 dark:text-white/30 font-bold uppercase tracking-[0.4em] mb-4">Follow Motion</p>
                  <div className="flex gap-6">
                    {['IG', 'TW', 'YT'].map(s => <span key={s} className="text-xs font-bold text-slate-600 dark:text-white/60 hover:text-blue-500 cursor-pointer transition-colors uppercase tracking-widest">{s}</span>)}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative z-10 pt-16">
               <div className="flex items-center gap-5 p-5 rounded-[2rem] glass border border-slate-200 dark:border-white/5 shadow-lg backdrop-blur-3xl group cursor-pointer hover:border-blue-500/30 transition-all">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-[1.2rem] overflow-hidden grayscale group-hover:grayscale-0 transition-all border border-slate-200 dark:border-white/10 flex-shrink-0">
                    <img src="https://images.pexels.com/photos/17539276/pexels-photo-17539276.jpeg" alt="Consultant" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 mb-0.5">Marcus Wright</p>
                    <p className="text-xs text-slate-500 dark:text-white/40 font-light italic">Lead Custom Architect</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Right Panel */}
          <div className="lg:col-span-3 p-8 md:p-14 lg:p-20 bg-white/50 dark:bg-black/50 backdrop-blur-xl flex flex-col justify-center">
            {status === 'success' ? (
              <div className="text-center space-y-8 animate-in fade-in zoom-in-95 duration-700">
                <div className="w-24 h-24 md:w-32 md:h-32 bg-blue-500/10 rounded-3xl border border-blue-500/30 flex items-center justify-center mx-auto shadow-inner">
                    {/* Fixed invalid md:width/md:height props by moving responsive sizing to className */}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-10 h-10 md:w-12 md:h-12 text-blue-500 animate-pulse">
                        <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
                    </svg>
                </div>
                <div>
                  <h3 className="text-3xl md:text-5xl font-oswald uppercase mb-4 tracking-tighter text-slate-900 dark:text-white">Sync Complete</h3>
                  <p className="text-slate-500 dark:text-white/40 text-base md:text-lg max-w-sm mx-auto font-light leading-relaxed">
                    Our architects have received your request. Expect a response at <span className="text-blue-600 dark:text-blue-400 underline decoration-blue-500/30">mf7227164@gmail.com</span> soon.
                  </p>
                </div>
                <button 
                  onClick={() => setStatus('idle')}
                  className="px-10 py-4 glass border-slate-200 dark:border-white/10 rounded-2xl text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-black transition-all text-slate-900 dark:text-white shadow-md"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8 max-w-2xl mx-auto w-full">
                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-slate-400 dark:text-white/20 ml-2 block">Identity</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Alex Rideon"
                      className="w-full bg-slate-100/50 dark:bg-white/[0.03] border-b border-slate-200 dark:border-white/10 focus:border-blue-500 px-6 py-4 transition-all text-slate-900 dark:text-white font-light text-base md:text-lg focus:outline-none placeholder:text-slate-300 dark:placeholder:text-white/5"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-slate-400 dark:text-white/20 ml-2 block">Digital Signal</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="alex@motion.com"
                      className="w-full bg-slate-100/50 dark:bg-white/[0.03] border-b border-slate-200 dark:border-white/10 focus:border-blue-500 px-6 py-4 transition-all text-slate-900 dark:text-white font-light text-base md:text-lg focus:outline-none placeholder:text-slate-300 dark:placeholder:text-white/5"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-slate-400 dark:text-white/20 ml-2 block">Objective</label>
                  <input 
                    type="text" 
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Custom Series Inquiry"
                    className="w-full bg-slate-100/50 dark:bg-white/[0.03] border-b border-slate-200 dark:border-white/10 focus:border-blue-500 px-6 py-4 transition-all text-slate-900 dark:text-white font-light text-base md:text-lg focus:outline-none placeholder:text-slate-300 dark:placeholder:text-white/5"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-slate-400 dark:text-white/20 ml-2 block">Details</label>
                  <textarea 
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Describe your perfect build..."
                    className="w-full bg-slate-100/50 dark:bg-white/[0.03] border-b border-slate-200 dark:border-white/10 focus:border-blue-500 px-6 py-4 transition-all text-slate-900 dark:text-white font-light text-base md:text-lg focus:outline-none resize-none placeholder:text-slate-300 dark:placeholder:text-white/5 min-h-[100px]"
                  ></textarea>
                </div>

                <button 
                  disabled={status === 'submitting'}
                  className="group relative w-full overflow-hidden h-20 rounded-2xl md:rounded-3xl bg-slate-900 dark:bg-white transition-all hover:shadow-xl active:scale-[0.98] disabled:opacity-50"
                >
                  <div className="absolute inset-0 bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                  <div className="relative z-10 flex items-center justify-center gap-4 group-hover:text-white transition-colors duration-300">
                    {status === 'submitting' ? (
                      <div className="w-6 h-6 border-3 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <span className="font-oswald text-xl md:text-2xl uppercase tracking-tighter text-white dark:text-black group-hover:text-white transition-colors">Initialize Link</span>
                        <div className="w-8 h-8 rounded-full border border-white/20 dark:border-black/10 flex items-center justify-center group-hover:border-white/20 group-hover:rotate-45 transition-all text-white dark:text-black group-hover:text-white">
                           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                        </div>
                      </>
                    )}
                  </div>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;