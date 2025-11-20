import React, { useEffect, useState, useRef } from 'react';
import { Category, Product } from '../types';
import { getProductsByCategory } from '../services/amazonService';
import { ProductCard } from './ProductCard';
import { Loader2 } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface CategorySectionProps {
  category: Category;
  index: number; // 0 to 6
}

// Helper component moved outside to prevent re-creation on render and fixed typing
const FloatingCard = ({ product, index }: { product: Product, index: number }) => {
  // FIX: Explicitly type the ref as HTMLDivElement
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? 50 : -50, index % 2 === 0 ? -50 : 50]);
  
  return (
    <motion.div 
      ref={cardRef}
      style={{ y }} 
      className="h-full"
    >
      <ProductCard product={product} />
    </motion.div>
  );
}

export const CategorySection: React.FC<CategorySectionProps> = ({ category, index }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const ref = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  useEffect(() => {
    let mounted = true;
    const fetch = async () => {
      const data = await getProductsByCategory(category);
      if (mounted) {
        setProducts(data);
        setLoading(false);
      }
    };
    fetch();
    return () => { mounted = false; };
  }, [category]);

  // --- Animation Variants based on Section ---

  // Section 2: Horizontal Slide (Index 0)
  const renderHorizontalSlide = () => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      {products.map((product, i) => (
        <motion.div
          key={product.id}
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.8, 
            delay: i * 0.15, 
            ease: [0.22, 1, 0.36, 1] 
          }}
        >
          <ProductCard product={product} />
        </motion.div>
      ))}
    </div>
  );

  // Section 3: Curtain Reveal (Index 1)
  const renderCurtainReveal = () => (
    <div className="relative">
      {/* The Curtain */}
      <motion.div 
        initial={{ scaleX: 1 }}
        whileInView={{ scaleX: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        className="absolute inset-0 bg-rose-950 z-20 origin-right pointer-events-none"
      />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5 + (i * 0.1), duration: 0.6 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </div>
  );

  // Section 5: Cinematic Zoom (Index 3)
  const renderCinematicZoom = () => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {products.map((product, i) => (
        <motion.div
          key={product.id}
          initial={{ scale: 1.2, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
          className="overflow-hidden rounded-2xl"
        >
          <ProductCard product={product} />
        </motion.div>
      ))}
    </div>
  );

  // Section 6: Split Screen Reveal (Index 4)
  const renderSplitScreen = () => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {products.map((product, i) => (
        <motion.div
          key={product.id}
          initial={{ y: i % 2 === 0 ? 100 : -100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: i * 0.1 }}
        >
          <ProductCard product={product} />
        </motion.div>
      ))}
    </div>
  );

  // Section 7: Particle & Depth (Index 5 & 6)
  const renderParticleDepth = () => (
    <div className="relative">
      {/* Gold Particles */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-yellow-200/20 rounded-full blur-sm pointer-events-none z-0"
          initial={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }}
          animate={{ y: [0, -100], opacity: [0, 1, 0] }}
          transition={{ duration: Math.random() * 5 + 5, repeat: Infinity }}
        />
      ))}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, z: -500 }}
            whileInView={{ opacity: 1, z: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.15 }}
          >
            <div className="group hover:shadow-[0_0_40px_rgba(183,110,121,0.3)] transition-shadow duration-500 rounded-2xl">
              <ProductCard product={product} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );


  // --- Background & Layout ---

  const getBackgroundStyle = () => {
    switch(index) {
      case 0: return "bg-gradient-to-b from-[#0f0518] to-[#1a0b2e]";
      case 1: return "bg-[#1a0b2e]"; // Dark Satin
      case 2: return "bg-[#0f0518]";
      case 3: return "bg-gradient-to-br from-[#150824] to-[#2E0249]";
      case 4: return "bg-[#0f0518]";
      case 5: return "bg-gradient-to-t from-[#000000] to-[#1a0b2e]";
      default: return "bg-[#0f0518]";
    }
  }

  return (
    <section ref={ref} className={`py-20 md:py-32 relative overflow-hidden ${getBackgroundStyle()}`} id={category.id}>
      
      {/* Shared Background Texture/Motion */}
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, 100]) }}
        className="absolute inset-0 opacity-10 pointer-events-none mix-blend-screen"
      >
         {/* Abstract patterns based on index could go here */}
         <div className={`absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]`} />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10 px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12 md:mb-20 text-center">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <span className="text-rose-gold/60 text-sm uppercase tracking-[0.3em] block mb-2">Collection 0{index + 1}</span>
            <h2 className="text-3xl md:text-5xl font-display text-white mb-4 drop-shadow-lg">
              {category.name}
            </h2>
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-rose-500 to-transparent mx-auto"></div>
          </motion.div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-[400px]">
             <Loader2 className="animate-spin text-rose-gold" size={40} />
          </div>
        ) : (
          <>
            {index === 0 && renderHorizontalSlide()}
            {index === 1 && renderCurtainReveal()}
            {index === 2 && <div className="grid grid-cols-2 md:grid-cols-4 gap-6">{products.map((p, i) => <FloatingCard key={p.id} product={p} index={i} />)}</div>}
            {index === 3 && renderCinematicZoom()}
            {index === 4 && renderSplitScreen()}
            {(index === 5 || index === 6) && renderParticleDepth()}
          </>
        )}
      </div>
      
      {/* Transition Separator */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
    </section>
  );
};