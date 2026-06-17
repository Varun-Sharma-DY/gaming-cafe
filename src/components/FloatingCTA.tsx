import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar } from 'lucide-react';

interface FloatingCTAProps {
  onBookClick: () => void;
}

export default function FloatingCTA({ onBookClick }: FloatingCTAProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past hero, hide if close to booking panel
      const bookingSection = document.getElementById('booking-section');
      const scrollTop = window.scrollY;
      
      let isNearBooking = false;
      if (bookingSection) {
        const rect = bookingSection.getBoundingClientRect();
        // If booking section is mostly visible in client viewport, hide CTA
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          isNearBooking = true;
        }
      }

      setVisible(scrollTop > 400 && !isNearBooking);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      id="mobile-floating-cta-wrapper"
      className="md:hidden fixed bottom-5 left-0 right-0 z-40 px-4 pointer-events-none flex justify-center"
    >
      <button
        id="mobile-sticky-cta"
        onClick={onBookClick}
        className="pointer-events-auto flex items-center gap-2.5 px-6 py-3.5 bg-accent hover:bg-accent/90 text-white font-display text-[11px] font-black tracking-widest uppercase rounded-full shadow-[0_8px_30px_rgba(var(--accent-color),0.4)] animate-pulse transition duration-300 active:scale-95"
      >
        <Calendar className="w-4 h-4 text-white" />
        <span>BOOK A PS5 NOW</span>
        <Sparkles className="w-3.5 h-3.5 text-white/80" />
      </button>
    </div>
  );
}
