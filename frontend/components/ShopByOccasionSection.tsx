import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { OCCASIONS_DATA } from '../constants';

interface ShopByOccasionSectionProps {
  onOccasionSelect: (occasionId: string) => void;
}

const ShopByOccasionSection: React.FC<ShopByOccasionSectionProps> = ({ onOccasionSelect }) => {
  return (
    <section className="py-20 sm:py-32 bg-stone-950 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-stone-800/20 rounded-full blur-[150px] mix-blend-screen"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-16 sm:mb-24">
          <div className="flex items-center gap-3 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.4em] text-amber-500">
              Gifting & Moments
            </span>
            <Sparkles className="w-4 h-4 text-amber-500" />
          </div>
          
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150">
            Shop By <span className="italic text-stone-400">Occasion</span>
          </h2>
          
          <p className="text-stone-400 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            Curated collections for life's most precious celebrations. Find the perfect piece to mark your unforgettable moments.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {OCCASIONS_DATA.map((occasion, idx) => (
            <div 
              key={occasion.id}
              onClick={() => onOccasionSelect(occasion.id)}
              className="group relative h-[400px] sm:h-[450px] rounded-2xl overflow-hidden cursor-pointer shadow-2xl transition-all duration-700 hover:shadow-[0_0_40px_rgba(217,119,6,0.15)] animate-in fade-in slide-in-from-bottom-8"
              style={{ animationDelay: `${(idx + 2) * 150}ms`, animationFillMode: 'both' }}
            >
              {/* Image with zoom effect */}
              <div className="absolute inset-0 w-full h-full transition-transform duration-1000 group-hover:scale-110">
                <img 
                  src={occasion.image} 
                  alt={occasion.title} 
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Luxury Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent transition-opacity duration-500 group-hover:opacity-90"></div>
              
              {/* Gold border on hover */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-amber-500/20 rounded-2xl transition-colors duration-500 z-20"></div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-10 z-30 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-3">
                  {occasion.title}
                </h3>
                
                <p className="text-stone-300 text-sm sm:text-base font-medium mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {occasion.description}
                </p>
                
                <div className="flex items-center gap-2 text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                  <span className="relative">
                    Explore Collection
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-amber-500 group-hover:w-full transition-all duration-700 delay-300"></span>
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopByOccasionSection;
