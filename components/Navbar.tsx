
import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { suggestLingerieStyles } from '../services/geminiService';
import { NAV_CONTENT } from '../constants';

interface NavbarProps {
  onOpenModal: (title: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      setSearchQuery(val);
      if (val.length > 2) {
          const newSuggestions = await suggestLingerieStyles(val);
          setSuggestions(newSuggestions);
      } else {
          setSuggestions([]);
      }
  };

  const handleNavClick = (e: React.MouseEvent, item: string) => {
    e.preventDefault();
    if (NAV_CONTENT[item]) {
      onOpenModal(item);
      setMenuOpen(false);
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-violet-950/80 backdrop-blur-lg border-b border-white/5 shadow-lg py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-violet-600 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(248,6,204,0.6)]">
               <span className="font-serif text-white italic font-bold">L</span>
            </div>
            <span className="text-xl md:text-2xl font-display font-bold text-white tracking-wider">
              Lingerie<span className="text-rose-gold">Paradise</span>
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
             {['Collections', 'Best Sellers', 'New Arrivals', 'About'].map((item) => (
               <a 
                 key={item} 
                 href="#" 
                 onClick={(e) => handleNavClick(e, item)}
                 className="text-sm font-sans text-gray-300 hover:text-rose-gold uppercase tracking-widest transition-colors"
               >
                 {item}
               </a>
             ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button onClick={() => setSearchOpen(!searchOpen)} className="text-white hover:text-rose-gold transition-colors">
              <Search size={22} />
            </button>
            <a href="https://amzn.to/3LP1ca6" target="_blank" rel="noreferrer" className="text-white hover:text-rose-gold transition-colors relative">
              <ShoppingBag size={22} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
            </a>
            <button className="md:hidden text-white" onClick={() => setMenuOpen(true)}>
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* AI Search Bar Popup */}
        {searchOpen && (
            <div className="absolute top-full left-0 w-full bg-violet-900/95 backdrop-blur-xl border-b border-white/10 p-4 animate-fade-in-up shadow-2xl">
                <div className="max-w-3xl mx-auto">
                    <div className="relative">
                      <input 
                          type="text" 
                          placeholder="Ask AI: 'Something sexy for an anniversary'..." 
                          className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-rose-500 transition-colors"
                          value={searchQuery}
                          onChange={handleSearchChange}
                      />
                      <button 
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-rose-500 rounded-full text-white hover:bg-rose-600 transition-colors"
                        onClick={() => setSearchOpen(false)}
                      >
                        <Search size={16} />
                      </button>
                    </div>
                    {suggestions.length > 0 && (
                        <div className="mt-3 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                            {suggestions.map((s, i) => (
                                <button key={i} className="text-xs text-rose-200 bg-white/5 hover:bg-rose-500/20 border border-white/10 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors">
                                  {s}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        )}
      </nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-violet-950/98 backdrop-blur-xl flex flex-col items-center justify-center animate-fade-in-up">
          <button className="absolute top-6 right-6 text-white" onClick={() => setMenuOpen(false)}>
            <X size={32} />
          </button>
          <div className="flex flex-col gap-8 text-center">
            {['Collections', 'Best Sellers', 'New Arrivals', 'About'].map((item) => (
               <a 
                 key={item} 
                 href="#" 
                 className="text-2xl font-display text-white hover:text-rose-gold transition-colors"
                 onClick={(e) => handleNavClick(e, item)}
               >
                 {item}
               </a>
             ))}
          </div>
        </div>
      )}
    </>
  );
};
