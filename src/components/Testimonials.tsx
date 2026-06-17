import React, { useState, useEffect } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx(prev => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIdx(prev => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIdx(prev => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials-section"
      className="relative py-24 bg-neutral-950/98"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-neutral-900 border border-white/5 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[9px] text-accent tracking-[0.2em] font-bold">GUILD FEEDBACK</span>
          </div>
          <h2 className="font-display font-black text-3.5xl sm:text-5xl text-white uppercase tracking-tight">
            COMMUNITY REVIEWS
          </h2>
        </div>

        {/* ACTIVE TESTIMONIAL CARD CARD */}
        <div className="relative">
          {/* Neon quote backdrops */}
          <Quote className="absolute -top-6 -left-6 md:-left-12 w-20 h-20 text-accent opacity-10 pointer-events-none transform -scale-x-100" />
          
          <div 
            id={`testimonial-slide-${TESTIMONIALS[activeIdx].id}`}
            className="rounded-2xl cyber-glass p-8 sm:p-12 border border-white/5 relative overflow-hidden shadow-2xl shadow-black/80 flex flex-col md:flex-row items-center gap-8 min-h-[300px] transition-all duration-500 ease-in-out"
          >
            {/* Glowing circle ambient overlay */}
            <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

            {/* Gamer Avatar Column */}
            <div className="flex-shrink-0 relative">
              <div className="w-24 h-24 rounded-full p-[3px] bg-gradient-to-tr from-accent to-neutral-800 shadow-xl overflow-hidden relative group">
                <img
                  src={TESTIMONIALS[activeIdx].avatar}
                  alt={TESTIMONIALS[activeIdx].name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div className="absolute bottom-0 right-0 p-1 rounded-full bg-accent text-white shadow-lg">
                <Star className="w-3.5 h-3.5 fill-white text-white" />
              </div>
            </div>

            {/* Review content Column */}
            <div className="flex-1 text-left flex flex-col justify-center">
              {/* Star review scale */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(TESTIMONIALS[activeIdx].rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-neutral-600'
                    }`}
                  />
                ))}
              </div>

              {/* Text review quote */}
              <p className="font-sans text-neutral-200 text-base md:text-lg leading-relaxed italic mb-6">
                "{TESTIMONIALS[activeIdx].review}"
              </p>

              {/* Critic metadata */}
              <div>
                <span className="font-display font-black text-white text-base block tracking-wider uppercase">
                  {TESTIMONIALS[activeIdx].name}
                </span>
                <span className="font-mono text-[10px] text-accent tracking-widest block uppercase mt-0.5">
                  {TESTIMONIALS[activeIdx].tag}
                </span>
              </div>
            </div>
          </div>

          {/* Nav arrow controls */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              id="testimonial-prev-btn"
              onClick={handlePrev}
              className="p-2 sm:p-2.5 rounded bg-neutral-900 border border-white/5 hover:border-accent text-neutral-400 hover:text-white cursor-pointer transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-1.5">
              {TESTIMONIALS.map((_, i) => (
                <button
                  id={`testimonial-dot-${i}`}
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIdx === i ? 'w-6 bg-accent' : 'w-2 bg-neutral-800 hover:bg-neutral-700'
                  }`}
                />
              ))}
            </div>
            <button
              id="testimonial-next-btn"
              onClick={handleNext}
              className="p-2 sm:p-2.5 rounded bg-neutral-900 border border-white/5 hover:border-accent text-neutral-400 hover:text-white cursor-pointer transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
