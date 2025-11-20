import React from 'react';
import { Home, Grid, Award } from 'lucide-react';

interface MobileBottomNavProps {
  onOpenModal: (title: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ onOpenModal }) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-violet-950/90 backdrop-blur-xl border-t border-white/10 z-40 pb-safe">
      <div className="flex justify-around items-center h-16">
        <a href="#" className="flex flex-col items-center gap-1 text-rose-gold">
          <Home size={20} />
          <span className="text-[10px] font-medium">Home</span>
        </a>
        <button 
          onClick={() => onOpenModal('Collections')}
          className="flex flex-col items-center gap-1 text-gray-400 hover:text-rose-gold"
        >
          <Grid size={20} />
          <span className="text-[10px] font-medium">Categories</span>
        </button>
        <button 
          onClick={() => onOpenModal('Best Sellers')}
          className="flex flex-col items-center gap-1 text-gray-400 hover:text-rose-gold"
        >
          <Award size={20} />
          <span className="text-[10px] font-medium">Best Sellers</span>
        </button>
      </div>
    </div>
  );
};