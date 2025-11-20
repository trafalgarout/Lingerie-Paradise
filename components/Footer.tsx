import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import { LEGAL_CONTENT } from '../constants';

interface FooterProps {
  onOpenModal: (title: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenModal }) => {
  
  const handleLegalClick = (e: React.MouseEvent, title: string) => {
    e.preventDefault();
    if (LEGAL_CONTENT[title]) {
      onOpenModal(title);
    }
  };

  return (
    <footer className="bg-[#0a0310] border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-rose-900/20 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
             <span className="text-2xl font-display font-bold text-white tracking-wider block mb-6">
              Lingerie<span className="text-rose-gold">Paradise</span>
            </span>
            <p className="text-gray-400 font-sans font-light max-w-md mb-6">
              Curating the most elegant and seductive lingerie from around the world. 
              Our AI-driven selection ensures you find the perfect fit for every occasion.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-rose-600 hover:text-white transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-serif font-semibold mb-6">Customer Care</h4>
            <ul className="space-y-4">
              {['Contact Us', 'Shipping Info', 'Returns', 'Size Guide'].map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    onClick={(e) => handleLegalClick(e, item)}
                    className="text-gray-400 hover:text-rose-gold transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif font-semibold mb-6">Legal</h4>
            <ul className="space-y-4">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Affiliate Disclosure'].map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    onClick={(e) => handleLegalClick(e, item)}
                    className="text-gray-400 hover:text-rose-gold transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © 2026 Lingerie Paradise. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs max-w-xl text-center md:text-right leading-relaxed">
            Lingerie Paradise participates in affiliate partnerships and may earn commissions from qualifying purchases. 
            Prices and availability are subject to change.
          </p>
        </div>
      </div>
    </footer>
  );
};