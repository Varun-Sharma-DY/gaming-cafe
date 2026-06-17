import React from 'react';
import { Gamepad2, Heart, Shield, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className="relative bg-neutral-950 border-t border-white/5 py-12 md:py-16 overflow-hidden text-neutral-400 font-sans text-xs"
    >
      <div className="absolute bottom-[-150px] left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-accent/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* LOGO BRIEF */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2 cursor-pointer group mb-2" onClick={scrollToTop}>
            <Gamepad2 className="w-5 h-5 text-accent transition-transform duration-300 group-hover:scale-110" />
            <span className="font-display font-black text-base text-white tracking-widest uppercase">
              GAMING<span className="text-accent"> CAFE</span>
            </span>
          </div>
          <p className="font-mono text-[9px] tracking-widest text-neutral-500 uppercase">
            ESTABLISHED 2024 • PREMIUM TEMPLATE
          </p>
        </div>

        {/* COPY INFORMATION AND BRIEF ADRESS */}
        <div className="text-center">
          <p className="text-neutral-500 font-mono text-[9px] tracking-wider uppercase mb-1">
            GAMING CAFE — PROFESSIONAL TEMPLATE HUB
          </p>
          <p className="text-neutral-400">
            © {new Date().getFullYear()} Gaming Cafe. All rights reserved.
          </p>
        </div>

        {/* BACK TO TOP LINK TRIGGER */}
        <div className="flex items-center gap-6">
          <button
            id="back-to-top"
            onClick={scrollToTop}
            className="flex items-center gap-2 p-2 px-4 rounded bg-neutral-900 hover:bg-neutral-800 border border-white/5 hover:border-accent text-white font-display text-[10px] uppercase font-bold tracking-widest cursor-pointer transition"
          >
            <span>BACK TO SURFACE</span>
            <ArrowUp className="w-3.5 h-3.5 text-accent" />
          </button>
        </div>
      </div>
    </footer>
  );
}
