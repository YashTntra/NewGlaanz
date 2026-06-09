import React, { useMemo } from 'react';
import { Product } from '../types';
import { OCCASIONS_DATA } from '../constants';
import ProductCard from './ProductCard';
import { Sparkles, ArrowLeft } from 'lucide-react';

interface OccasionLandingViewProps {
  occasionId: string;
  products: Product[];
  onProductClick: (product: Product) => void;
  onViewChange: (view: string) => void;
}

const OccasionLandingView: React.FC<OccasionLandingViewProps> = ({ occasionId, products, onProductClick, onViewChange }) => {
  const occasion = useMemo(() => OCCASIONS_DATA.find(o => o.id === occasionId), [occasionId]);
  
  const occasionProducts = useMemo(() => {
    return products.filter(p => p.occasions?.map(o => o.toLowerCase().replace(' ', '-')).includes(occasionId));
  }, [products, occasionId]);

  if (!occasion) return null;

  return (
    <div className="min-h-screen bg-stone-950 flex flex-col">
      {/* Hero Banner */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={occasion.image} alt={occasion.title} className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-stone-950/40 to-stone-950"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
          <button 
            onClick={() => onViewChange('Products')}
            className="mb-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-stone-400 hover:text-amber-500 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Collections
          </button>
          
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.4em] text-amber-500">
              The {occasion.title} Edit
            </span>
            <Sparkles className="w-4 h-4 text-amber-500" />
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-2xl">
            {occasion.title}
          </h1>
          
          <p className="text-stone-300 text-lg sm:text-xl max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-md">
            {occasion.description} Discover our handpicked selection designed to elevate your special moments.
          </p>
        </div>
      </section>

      {/* Smart Recommendations block (if we have enough products) */}
      {occasionProducts.length > 0 && (
        <section className="py-16 bg-stone-900/30 border-b border-stone-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h3 className="text-center text-[10px] sm:text-xs font-black uppercase tracking-[0.3em] text-stone-400 mb-8">
              Trending {occasion.title} Collection
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {occasionProducts.slice(0, 4).map(product => (
                <ProductCard key={`trending-${product.id}`} product={product} onClick={() => onProductClick(product)} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Grid */}
      <section className="flex-grow py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-end mb-12 border-b border-stone-800/50 pb-6">
            <h2 className="text-3xl font-serif font-bold text-white">All {occasion.title} Pieces</h2>
            <span className="text-[10px] font-black uppercase tracking-widest text-stone-500">{occasionProducts.length} Results</span>
          </div>

          {occasionProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {occasionProducts.map(product => (
                <ProductCard key={product.id} product={product} onClick={() => onProductClick(product)} />
              ))}
            </div>
          ) : (
            <div className="py-32 text-center flex flex-col items-center">
              <Sparkles className="w-8 h-8 text-stone-700 mb-4" />
              <h3 className="text-xl font-serif text-stone-400 mb-2">New collection arriving soon</h3>
              <p className="text-stone-600 text-sm">We are currently curating the perfect pieces for {occasion.title}.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default OccasionLandingView;
