import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gamepad2, Shield, Award, Users, ChevronDown, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
  onGamesClick: () => void;
}

export default function Hero({ onBookClick, onGamesClick }: HeroProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate mouse coordinates relative to center of screen for parallax ratio
      const x = (e.clientX - window.innerWidth / 2) / 30;
      const y = (e.clientY - window.innerHeight / 2) / 30;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-950 pt-20"
    >
      {/* 1. CYBER-GRID BACKGROUND WITH GRADIENTS */}
      <div className="absolute inset-0 cyber-grid opacity-60 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-neutral-950/80 pointer-events-none" />
      
      {/* 2. NEON LIGHT EMITTING DIODES / AMBIENT GLOW VECTORS */}
      <div className="absolute top-1/4 left-1/4 w-[25rem] h-[25rem] rounded-full bg-accent/10 blur-[120px] pointer-events-none transition-colors duration-500" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] rounded-full bg-accent/5 blur-[140px] pointer-events-none transition-colors duration-500" />
      
      {/* 3. SUBTLE SCANLINE OVERLAY */}
      <div className="absolute inset-0 scanline pointer-events-none opacity-40" />

      {/* Hero Outer Wrapper */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 pt-8 pb-16">
        
        {/* LEFT COLUMN: HERO SUMMARY CONTENT */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Badge indicator */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900/90 border border-white/5 shadow-[0_0_15px_rgba(var(--accent-color),0.1)] mb-6">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-accent" />
            <span className="font-mono text-[10px] uppercase font-bold tracking-[0.2em] text-neutral-300">
              PREMIUM PLAYSTATION & PC GAMING CAFE
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display font-black text-5xl sm:text-7xl xl:text-8xl tracking-tight text-white mb-6 uppercase leading-none">
            ENTER THE <br />
            <span 
              className="text-transparent bg-clip-text transition-colors duration-300 relative"
              style={{
                backgroundImage: 'linear-gradient(to right, #ffffff, var(--accent-hex))',
                textShadow: '0 0 30px rgba(var(--accent-color), 0.15)'
              }}
            >
              GAMING CAFE
            </span>
          </h1>

          {/* Subtitle description */}
          <p className="font-sans text-neutral-300 text-base sm:text-lg max-w-xl leading-relaxed mb-10">
            Play the latest games on super-fast <span className="text-white font-semibold">Sony PlayStation 5</span> consoles and high-performance <span className="text-accent font-semibold">Gaming PCs</span>. Enjoy ultra-smooth graphics with no lag, premium setups, and comfortable seating built for champions.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button
              id="hero-cta-book-ps5"
              onClick={onBookClick}
              className="group cursor-pointer px-8 py-4 bg-accent hover:bg-accent/85 text-white font-display text-xs font-bold tracking-widest uppercase rounded relative overflow-hidden transition-all duration-300 shadow-accent hover:shadow-accent-lg"
            >
              <span className="relative z-10">BOOK A PS5 PLAY SESSION</span>
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
            
            <button
              id="hero-cta-explore-games"
              onClick={onGamesClick}
              className="group cursor-pointer px-8 py-4 bg-transparent border border-white/10 hover:border-accent text-white font-display text-xs font-bold tracking-widest uppercase rounded relative transition-all duration-300 hover:bg-accent/5"
            >
              EXPLORE GAMES
            </button>
          </div>

          {/* Small stats summary row */}
          <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/5 w-full max-w-lg">
            <div>
              <div className="font-display text-2xl font-black text-white">4K Screen</div>
              <div className="font-mono text-[9px] text-neutral-500 tracking-wider mt-1">SUPER DRIFT & DRAFT</div>
            </div>
            <div>
              <div className="font-display text-2xl font-black text-white">PRO PCs</div>
              <div className="font-mono text-[9px] text-neutral-500 tracking-wider mt-1">120HZ BLIST GRAPHICS</div>
            </div>
            <div>
              <div className="font-display text-2xl font-black text-white">BEST PRICES</div>
              <div className="font-mono text-[9px] text-neutral-500 tracking-wider mt-1">HOURLY DISCOUNTS</div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE CYBER VISUAL CONTROL GRID */}
        <div 
          className="lg:col-span-5 relative flex items-center justify-center mt-8 lg:mt-0 select-none"
          style={{
            transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)`,
            transition: 'transform 0.2s ease-out'
          }}
        >
          {/* Glowing vector ring frame */}
          <div className="relative w-80 h-80 sm:w-[28rem] sm:h-[28rem] flex items-center justify-center">
            {/* Holographic Concentric Rings */}
            <div className="absolute inset-0 rounded-full border border-accent/20 animate-[spin_40s_linear_infinite]" />
            <div className="absolute inset-4 rounded-full border border-dashed border-white/5 animate-[spin_20s_linear_infinite_reverse]" />
            <div className="absolute inset-10 rounded-full border border-accent/10" />
            
            {/* Tech compass grid indicators */}
            <div className="absolute inset-[-10px] border border-accent/5 rounded-full flex justify-between items-center px-4 font-mono text-[8px] text-neutral-500">
              <span>LON: 73.0656° E</span>
              <span>LAT: 19.0356° N</span>
            </div>

            {/* MAIN HOLOGRAPHIC GAME CONTROLLER SVG VECTOR */}
            <div className="absolute z-10 drop-shadow-[0_0_50px_rgba(var(--accent-color),0.4)] transition-all duration-300 hover:scale-105 cursor-pointer">
              <svg 
                className="w-64 h-64 sm:w-80 sm:h-80 text-neutral-200" 
                viewBox="0 0 100 100" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Controller outer frame */}
                <path 
                  d="M17 38C17 28 28 20 50 20C72 20 83 28 83 38C83 48 78 72 71 80C65 87 56 84 50 81C44 84 35 87 29 80C22 72 17 48 17 38Z" 
                  stroke="currentColor" 
                  strokeWidth="0.8" 
                  fill="url(#controller-gradient)" 
                  fillOpacity="0.1"
                />
                
                {/* Main panel divider line */}
                <path d="M35 21C42 28 58 28 65 21" stroke="var(--accent-hex)" strokeWidth="1" strokeDasharray="2 1" />
                <path d="M50 21V28" stroke="var(--accent-hex)" strokeWidth="0.8" />

                {/* Left Grip Handle details */}
                <path d="M22 41C20 48 23 68 28 75" stroke="currentColor" strokeWidth="0.5" />
                {/* Right Grip Handle details */}
                <path d="M78 41C80 48 77 68 72 75" stroke="currentColor" strokeWidth="0.5" />

                {/* Left Joystick Area */}
                <circle cx="38" cy="55" r="9" stroke="var(--accent-hex)" strokeWidth="0.5" />
                <circle cx="38" cy="55" r="5" stroke="currentColor" strokeWidth="1" fill="rgba(0,0,0,0.4)" />
                <circle cx="38" cy="55" r="1.5" fill="var(--accent-hex)" />

                {/* Right Joystick Area */}
                <circle cx="62" cy="55" r="9" stroke="var(--accent-hex)" strokeWidth="0.5" />
                <circle cx="62" cy="55" r="5" stroke="currentColor" strokeWidth="1" fill="rgba(0,0,0,0.4)" />
                <circle cx="62" cy="55" r="1.5" fill="var(--accent-hex)" />

                {/* Left Cross Pad (D-Pad) */}
                <path d="M25 38H33M29 34V42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />

                {/* Right Action Buttons */}
                <circle cx="67" cy="38" r="1.5" fill="var(--accent-hex)" />
                <circle cx="73" cy="38" r="1.5" fill="currentColor" />
                <circle cx="70" cy="35" r="1.5" fill="currentColor" />
                <circle cx="70" cy="41" r="1.5" fill="currentColor" />
                
                {/* Center Touch Pad */}
                <rect x="42" y="30" width="16" height="12" rx="1.5" stroke="currentColor" strokeWidth="0.8" fill="rgba(var(--accent-color),0.05)" />
                
                {/* Home Indicator LED */}
                <polygon points="48,46 52,46 50,49" fill="var(--accent-hex)" className="animate-pulse" />

                {/* Dynamic visual light ray */}
                <line x1="50" y1="2" x2="50" y2="100" stroke="var(--accent-hex)" strokeWidth="0.2" strokeDasharray="5 5" opacity="0.4" />
                
                <defs>
                  <linearGradient id="controller-gradient" x1="50" y1="20" x2="50" y2="85" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="var(--accent-hex)" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#171717" stopOpacity="0.9" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* FLOATING HOLOGRAPHIC CHIPS IN SPACE */}
            <div className="absolute top-10 left-5 px-3 py-1.5 rounded bg-neutral-900/90 border border-white/5 flex items-center gap-1.5 shadow-lg shadow-black/80 animate-[bounce_5s_infinite_ease-out_delay-1s]">
              <Gamepad2 className="w-3.5 h-3.5 text-accent" />
              <span className="font-mono text-[9px] text-white tracking-widest uppercase">PS5 CONSOLES</span>
            </div>
            
            <div className="absolute bottom-16 right-0 px-3 py-1.5 rounded bg-neutral-900/90 border border-white/5 flex items-center gap-1.5 shadow-lg shadow-black/80 animate-[bounce_6s_infinite_ease-out_delay-3s]">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-mono text-[9px] text-emerald-400 tracking-widest uppercase">PRO PC STATIONS</span>
            </div>

            <div className="hidden sm:flex absolute bottom-4 left-6 px-3 py-1.5 rounded bg-neutral-900/90 border border-white/5 items-center gap-1.5 shadow-lg shadow-black/80 animate-[bounce_4s_infinite_ease-out_delay-2.5s]">
              <Users className="w-3.5 h-3.5 text-indigo-400" />
              <span className="font-mono text-[9px] text-white tracking-widest uppercase">PLAY WITH FRIENDS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Down arrow link indicator */}
      <div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 cursor-pointer opacity-70 hover:opacity-100 transition duration-300"
        onClick={onGamesClick}
      >
        <span className="font-mono text-[9px] tracking-[0.3em] text-neutral-500 uppercase">EXPLORE REALM</span>
        <ChevronDown className="w-4 h-4 text-accent animate-bounce" />
      </div>
    </section>
  );
}
