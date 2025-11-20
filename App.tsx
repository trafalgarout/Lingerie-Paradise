
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategorySection } from './components/CategorySection';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { LegalModal } from './components/LegalModal';
import { AdUnit } from './components/AdUnit';
import { CATEGORIES, NAV_CONTENT, LEGAL_CONTENT } from './constants';

function App() {
  const [showCookieConsent, setShowCookieConsent] = useState(false);
  const [activeModal, setActiveModal] = useState<string | null>(null);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setTimeout(() => setShowCookieConsent(true), 2000);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'true');
    setShowCookieConsent(false);
  };

  const handleOpenModal = (title: string) => {
    setActiveModal(title);
  };

  const getModalContent = (title: string | null) => {
    if (!title) return '';
    return NAV_CONTENT[title] || LEGAL_CONTENT[title] || '';
  };

  // Helper to determine which Ad to show after which category index
  const renderAdForIndex = (index: number) => {
    switch (index) {
      case 0: // After "Sexy & Trending"
        return <AdUnit slot="6434061346" format="autorelaxed" />; // ADS 1
      case 1: // After "Romantic & Elegant"
        return <AdUnit slot="7607256800" format="auto" responsive="true" />; // ADS 5 (Responsive)
      case 2: // After "Curvy & Plus"
        return <AdUnit slot="6367871917" format="autorelaxed" />; // ADS 2
      case 3: // After "Nightwear"
        return <AdUnit slot="4626155651" format="auto" responsive="true" />; // ADS 6 (Responsive)
      case 4: // After "Seductive Occasion"
        return <AdUnit slot="3703670817" format="autorelaxed" />; // ADS 3
      case 5: // After "Shapewear"
        return <AdUnit slot="2428626901" format="auto" responsive="true" />; // ADS 7 (Responsive)
      case 6: // After "Premium" (Last category)
        return <AdUnit slot="8920338476" format="autorelaxed" />; // ADS 4
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0518] text-white font-sans selection:bg-rose-500 selection:text-white pb-16 md:pb-0">
      <Navbar onOpenModal={handleOpenModal} />
      
      <main>
        <Hero />
        
        <div className="relative z-20">
           {/* Categories act as Sections 2-7 */}
           {CATEGORIES.map((category, index) => (
             <React.Fragment key={category.id}>
               <CategorySection category={category} index={index} />
               {renderAdForIndex(index)}
             </React.Fragment>
           ))}
        </div>

        {/* Newsletter Section */}
        <section className="py-24 px-4 bg-black relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-rose-900/10 to-transparent pointer-events-none"></div>
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h3 className="text-3xl md:text-5xl font-display text-white mb-6">Join the Inner Circle</h3>
            <p className="text-gray-400 mb-10 font-light text-lg">Unlock exclusive access to new arrivals and VIP sales.</p>
            <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white focus:border-rose-500 focus:outline-none transition-colors"
              />
              <button className="bg-rose-500 hover:bg-rose-600 text-white px-10 py-4 rounded-full font-bold uppercase tracking-wider text-sm transition-transform active:scale-95 shadow-[0_0_20px_rgba(244,63,94,0.4)]">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenModal={handleOpenModal} />
      <MobileBottomNav onOpenModal={handleOpenModal} />

      {/* Global Modal */}
      <LegalModal 
        isOpen={!!activeModal} 
        title={activeModal || ''} 
        content={getModalContent(activeModal)} 
        onClose={() => setActiveModal(null)} 
      />

      {/* Cookie Consent */}
      {showCookieConsent && (
        <div className="fixed bottom-20 md:bottom-8 left-4 right-4 md:left-8 md:right-auto md:max-w-sm bg-violet-950/90 backdrop-blur-xl border border-white/10 p-6 rounded-xl shadow-2xl z-50 animate-fade-in-up">
          <p className="text-sm text-gray-300 mb-4 leading-relaxed">
            We use cookies to enhance your luxury experience. By continuing, you agree to our use of cookies.
          </p>
          <div className="flex gap-4">
            <button onClick={acceptCookies} className="flex-1 bg-rose-500 hover:bg-rose-600 text-white py-2 rounded-lg text-xs font-bold uppercase tracking-wider">
              Accept
            </button>
            <button onClick={() => setShowCookieConsent(false)} className="px-4 text-gray-400 hover:text-white text-xs font-medium">
              Decline
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
