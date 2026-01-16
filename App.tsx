
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import AuthModal from './components/AuthModal';
import SpecModal from './components/SpecModal';
import LegalPage from './components/LegalPage';
import { ViewType } from './types';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSpecModalOpen, setIsSpecModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<ViewType>('home');

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    const savedLogin = localStorage.getItem('isLoggedIn') === 'true';
    
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }
    if (savedLogin) {
      setIsLoggedIn(true);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', 'true');
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('isLoggedIn');
  };

  const navigateTo = (view: ViewType) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const requireAuthAction = (action: () => void) => {
    if (!isLoggedIn) {
      setIsAuthModalOpen(true);
    } else {
      action();
    }
  };

  useEffect(() => {
    const reveal = () => {
      const reveals = document.querySelectorAll('.reveal');
      for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
          reveals[i].classList.add('active');
        }
      }
    };

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a');
      if (link && link.getAttribute('href')?.startsWith('#')) {
        const id = link.getAttribute('href')?.slice(1);
        if (id) {
          e.preventDefault();
          // If we are not on the home view, switch to it first
          if (currentView !== 'home') {
            setCurrentView('home');
          }
          
          // Use a small delay to ensure the DOM for the home sections is rendered
          setTimeout(() => {
            const element = document.getElementById(id);
            if (element) {
              const navOffset = 100; 
              const elementPosition = element.getBoundingClientRect().top;
              const offsetPosition = elementPosition + window.pageYOffset - navOffset;
              window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
              });
            }
          }, 50);
        }
      }
    };

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
      reveal();
    };

    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('scroll', handleScroll);
    reveal();

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [currentView]); // Listen for view changes to re-bind or check logic

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading) return <Preloader />;

  return (
    <div className="relative min-h-screen transition-colors duration-500 bg-slate-50 dark:bg-[#020202]">
      {/* Decorative background elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 opacity-30">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-purple-500 rounded-full blur-[150px]"></div>
      </div>

      <Navbar 
        onToggleTheme={toggleTheme} 
        currentTheme={theme} 
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenSpec={() => requireAuthAction(() => setIsSpecModalOpen(true))}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        onHome={() => setCurrentView('home')}
        onNavigate={navigateTo}
      />
      
      <main className="space-y-4 md:space-y-6 pb-8 overflow-hidden">
        {currentView === 'home' ? (
          <>
            <section id="home">
              <Hero onOpenSpec={() => requireAuthAction(() => setIsSpecModalOpen(true))} />
            </section>

            <section id="features" className="px-4 reveal">
              <Features />
            </section>
            
            <section id="about" className="px-4 reveal">
              <About onOpenSpec={() => requireAuthAction(() => setIsSpecModalOpen(true))} />
            </section>

            <section id="blog" className="px-4 reveal">
              <Blog />
            </section>

            <section id="contact" className="px-4 reveal">
              <Contact />
            </section>
          </>
        ) : (
          <LegalPage type={currentView} onBack={() => setCurrentView('home')} />
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onSuccess={handleLoginSuccess}
      />
      <SpecModal isOpen={isSpecModalOpen} onClose={() => setIsSpecModalOpen(false)} />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-10 right-10 z-[60] glass w-14 h-14 rounded-full flex items-center justify-center border border-slate-200 dark:border-white/10 shadow-2xl hover:bg-blue-600 hover:text-white transition-all scroll-top-enter group"
          aria-label="Scroll to top"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-slate-900 dark:text-white group-hover:scale-110 transition-transform">
            <polyline points="18 15 12 9 6 15"></polyline>
          </svg>
        </button>
      )}
    </div>
  );
}

export default App;
