import React, { useState, useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../constants';
import { ANNOUNCEMENT_CONFIG, ManualAnnouncement } from '../config/announcementsConfig';

interface NewArrivalAnnouncementProps {
  onProductClick?: (product: Product) => void;
  onViewChange?: (view: string) => void;
}

interface ProcessedAnnouncement {
  id: string;
  message: string;
  imageUrl?: string;
  product?: Product;
  destinationUrl?: string;
  priority: number;
}

export const NewArrivalAnnouncement: React.FC<NewArrivalAnnouncementProps> = ({ onProductClick, onViewChange }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [announcements, setAnnouncements] = useState<ProcessedAnnouncement[]>([]);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    // Check if dismissed in this session
    const isDismissed = sessionStorage.getItem('glaanz_announcement_dismissed');
    if (isDismissed || !ANNOUNCEMENT_CONFIG.enabled) return;

    // Build the rotation list
    const list: ProcessedAnnouncement[] = [];

    // 1. Process Products (Auto System)
    const now = new Date().getTime();
    
    PRODUCTS.forEach((p) => {
      if (p.featuredLaunch) {
        list.push({
          id: `feat-${p.id}`,
          message: `✨ EXCLUSIVE LAUNCH • ${p.name} Is Now Live`,
          imageUrl: p.imageUrl,
          product: p,
          priority: 1
        });
      } else if (p.isNewArrival) {
        let prefix = 'NEW ARRIVAL';
        if (p.addedDate) {
          const addedTime = new Date(p.addedDate).getTime();
          const daysSinceAdded = (now - addedTime) / (1000 * 3600 * 24);
          if (daysSinceAdded <= ANNOUNCEMENT_CONFIG.justLaunchedDaysThreshold) {
            prefix = 'JUST LAUNCHED';
          } else if (daysSinceAdded > ANNOUNCEMENT_CONFIG.newArrivalDaysThreshold) {
            return; // Skip if older than threshold
          }
        }
        
        list.push({
          id: `new-${p.id}`,
          message: `✨ ${prefix} • ${p.name} Now Available`,
          imageUrl: p.imageUrl,
          product: p,
          priority: 2
        });
      }
    });

    // 2. Process Manual Config Announcements
    ANNOUNCEMENT_CONFIG.manualAnnouncements.forEach((m) => {
      // Check expiration
      if (m.expiresAt && new Date(m.expiresAt).getTime() < now) return;
      
      list.push({
        id: m.id,
        message: m.message,
        imageUrl: m.imageUrl,
        destinationUrl: m.destinationUrl,
        priority: m.priority
      });
    });

    // Sort by priority (lower number = higher priority)
    list.sort((a, b) => a.priority - b.priority);

    if (list.length > 0) {
      setAnnouncements(list);
      setIsVisible(true);
    }
  }, []);

  useEffect(() => {
    if (announcements.length <= 1) return;

    const interval = setInterval(() => {
      setFade(false); // start fade out
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % announcements.length);
        setFade(true); // fade back in
      }, 500); // 500ms fade transition
    }, ANNOUNCEMENT_CONFIG.rotationSpeedMs);

    return () => clearInterval(interval);
  }, [announcements.length]);

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsVisible(false);
    sessionStorage.setItem('glaanz_announcement_dismissed', 'true');
  };

  const handleClick = () => {
    const current = announcements[currentIndex];
    
    // Track click
    console.log(`[Analytics] Announcement Clicked: ${current.message}`);

    if (current.product && onProductClick) {
      onProductClick(current.product);
      if (onViewChange) onViewChange('Products');
    } else if (current.destinationUrl) {
      if (current.destinationUrl.startsWith('http')) {
        window.open(current.destinationUrl, '_blank');
      } else if (onViewChange) {
        onViewChange(current.destinationUrl); // Or handle internal routing
      }
    } else {
      // Default: smooth scroll to products
      if (onViewChange) onViewChange('Products');
      const el = document.getElementById('products-grid');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isVisible || announcements.length === 0) return null;

  const current = announcements[currentIndex];

  return (
    <div 
      className="w-full bg-gradient-to-r from-stone-950 via-stone-900 to-stone-950 text-stone-200 border-b border-amber-500/20 relative z-[60] cursor-pointer group flex items-center justify-center overflow-hidden h-9 sm:h-12"
      onClick={handleClick}
    >
      {/* Luxury shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-200/5 to-transparent -translate-x-full animate-[shimmer_3s_infinite_ease-in-out]"></div>

      {/* Glow on hover */}
      <div className="absolute inset-0 bg-amber-500/0 group-hover:bg-amber-500/10 transition-colors duration-300"></div>

      <div className="max-w-7xl mx-auto px-8 w-full flex items-center justify-center relative">
        <div className={`flex items-center gap-3 transition-opacity duration-500 ease-in-out ${fade ? 'opacity-100' : 'opacity-0'}`}>
          {current.imageUrl && (
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full overflow-hidden border border-amber-500/30 shrink-0">
              <img src={current.imageUrl} alt="preview" className="w-full h-full object-cover" />
            </div>
          )}
          
          <div className="flex-1 min-w-0 flex justify-center overflow-hidden">
            <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] whitespace-nowrap text-stone-200 group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(217,119,6,0.6)] transition-all duration-300">
              {/* For mobile, if text is very long, we can apply a marquee if needed, but flex-shrink helps or we just let it be. Let's keep it centered. */}
              {current.message} <span className="inline-block text-amber-500 ml-1">→</span>
            </span>
          </div>
        </div>
      </div>



      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};
