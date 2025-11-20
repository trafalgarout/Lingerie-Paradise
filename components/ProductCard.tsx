import React, { useEffect, useState } from 'react';
import { Product } from '../types';
import { Star, Heart, ShoppingBag } from 'lucide-react';
import { generateSensualDescription } from '../services/geminiService';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [description, setDescription] = useState<string>(product.description || "");
  const [isHovered, setIsHovered] = useState(false);

  // Effect to enhance description with AI if available
  useEffect(() => {
    let mounted = true;
    const enhanceDescription = async () => {
        if (product.description && product.description.length > 80 && mounted) {
           const newDesc = await generateSensualDescription(product.title);
           if (mounted) setDescription(newDesc);
        }
    };
    enhanceDescription();
    return () => { mounted = false; };
  }, [product.title, product.description]);

  return (
    <a 
      href={product.affiliateLink}
      target="_blank" 
      rel="noopener noreferrer"
      className="group relative flex flex-col w-full h-full rounded-xl overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(248,6,204,0.3)] transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      
      <div className="relative z-10 flex flex-col h-full">
        {/* Image Container */}
        <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-white/5">
          <img 
            src={product.image} 
            alt={product.title} 
            className={`h-full w-full object-cover transition-transform duration-1000 ease-out ${isHovered ? 'scale-110' : 'scale-100'}`}
            loading="lazy"
          />
          
          {/* Floating Tags/Badges */}
          <div className="absolute top-3 left-3 bg-rose-gold/90 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider backdrop-blur-md shadow-lg">
            Best Seller
          </div>

          {/* Hover Overlay Actions - CTA */}
          <div className={`absolute inset-0 bg-gradient-to-t from-violet-950/90 via-transparent to-transparent flex flex-col justify-end p-4 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
             <div className="w-full py-3 bg-rose-500 text-white font-sans font-semibold uppercase tracking-widest text-xs rounded-lg flex items-center justify-center gap-2 shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                <ShoppingBag size={14} />
                View on Amazon
             </div>
          </div>
        </div>

        {/* Product Info - Flex Grow ensures equal height distribution */}
        <div className="flex flex-col flex-grow p-4">
          <div className="flex justify-between items-start gap-2">
             <h3 className="text-white font-serif text-lg leading-tight line-clamp-2 group-hover:text-rose-gold transition-colors">
               {product.title}
             </h3>
             <button className="text-white/50 hover:text-rose-500 transition-colors shrink-0" onClick={(e) => { e.preventDefault(); /* Add wish list logic here */ }}>
               <Heart size={20} />
             </button>
          </div>
          
          <div className="flex items-center gap-2 mt-2">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} fill={i < Math.round(product.rating) ? "currentColor" : "none"} className={i < Math.round(product.rating) ? "" : "text-gray-600"} />
              ))}
            </div>
            <span className="text-xs text-gray-400">({product.reviews})</span>
          </div>

          <p className="mt-3 text-sm text-gray-300 font-sans font-light leading-relaxed line-clamp-3 mb-4">
            {description}
          </p>

          {/* Price Section - Pushed to bottom */}
          <div className="mt-auto pt-3 border-t border-white/5 flex items-center gap-3">
             <span className="text-rose-gold font-display font-bold text-xl">${product.price.toFixed(2)}</span>
             <span className="text-gray-600 text-xs line-through decoration-rose-500/50">${(product.price * 1.2).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </a>
  );
};