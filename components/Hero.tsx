import React, { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Hero: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Parallax Transforms
  const backgroundY = useTransform(scrollY, [0, 500], [0, 150]);
  const textY = useTransform(scrollY, [0, 500], [0, 300]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1.08, 1]);

  const scrollToCollection = () => {
    const element = document.getElementById('sexy-trending');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0f0518]">
      
      {/* Layer 1: Deep Background Fabric (Video/Image Sim) */}
      <motion.div 
        style={{ y: backgroundY, scale }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534119498633-3799d93f2b95?q=80&w=2500&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0518] via-transparent to-[#0f0518]" />
      </motion.div>

      {/* Layer 2: Soft Particles/Sparkles */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-rose-gold/40 rounded-full"
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800), 
              opacity: 0 
            }}
            animate={{ 
              y: [null, Math.random() * -100], 
              opacity: [0, 1, 0] 
            }}
            transition={{ 
              duration: Math.random() * 5 + 5, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          />
        ))}
      </div>

      {/* Layer 3: Main Content */}
      <motion.div 
        style={{ y: textY, opacity }}
        className="relative z-20 text-center px-4 max-w-5xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block py-1 px-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-rose-gold text-xs md:text-sm uppercase tracking-[0.4em] mb-8">
            The Best Sellers Collection
          </span>
        </motion.div>
        
        <motion.h1 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl md:text-7xl lg:text-9xl text-white leading-[0.9] mb-8 drop-shadow-[0_0_25px_rgba(248,6,204,0.2)]"
        >
          Discover Luxury.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-rose-gold to-violet-200 italic font-serif">
            Feel Confident.
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-sans text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light tracking-wide leading-relaxed"
        >
          The most seductive and elegant lingerie collections curated from Amazon’s best sellers. Experience the touch of satin and the allure of lace.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <button 
            onClick={scrollToCollection}
            className="group relative inline-flex items-center justify-center px-10 py-5 text-sm font-bold text-white transition-all duration-500 bg-rose-500/80 rounded-full hover:bg-rose-600 overflow-hidden"
          >
            <span className="relative z-10 uppercase tracking-widest">Explore Best Sellers</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="text-white/50" size={24} />
      </motion.div>
      
      {/* Bottom Gradient Blend */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0f0518] to-transparent z-10" />
    </div>
  );
};