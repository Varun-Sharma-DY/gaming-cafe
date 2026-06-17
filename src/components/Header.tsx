import React, { useState, useEffect } from 'react';
import { Menu, X, Gamepad2, Volume2, Shield } from 'lucide-react';
import { ThemeType } from '../types';

interface HeaderProps {
  theme: ThemeType;
  setTheme: (t: ThemeType) => void;
  onBookClick: () => void;
  onGamesClick: () => void;
  onSpecsClick: () => void;
  onpricingClick: () => void;
  onContactClick: () => void;
}

export function SoundWave() {
  const [bars, setBars] = useState<number[]>([10, 20, 8, 25, 15, 12, 22, 10, 18, 8]);

  useEffect(() => {
    const timer = setInterval(() => {
      setBars(prev => prev.map(() => Math.floor(Math.random() * 24) + 6));
    }, 150);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-end gap-[3px] h-6 px-2.5 py-1 bg-neutral-900/60 rounded-full border border-white/5" title="Acoustic Waveform Active">
      {bars.map((height, i) => (
        <span
          key={i}
          className="w-[2px] rounded-full transition-all duration-150"
          style={{
            height: `${height}px`,
            backgroundColor: 'var(--accent-hex)',
            boxShadow: '0 0 8px var(--accent-hex)'
          }}
        />
      ))}
    </div>
  );
}

export default function Header({
  theme,
  setTheme,
  onBookClick,
  onGamesClick,
  onSpecsClick,
  onpricingClick,
  onContactClick
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'GAMES', onClick: () => { onGamesClick(); setIsOpen(false); } },
    { label: 'SPECS', onClick: () => { onSpecsClick(); setIsOpen(false); } },
    { label: 'MEMBERSHIP', onClick: () => { onpricingClick(); setIsOpen(false); } },
    { label: 'BOOKING', onClick: () => { onBookClick(); setIsOpen(false); } },
    { label: 'CONTACT', onClick: () => { onContactClick(); setIsOpen(false); } }
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-neutral-950/80 backdrop-blur-md border-b border-white/10 py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* LOGO */}
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="relative p-1.5 rounded bg-neutral-900 border border-white/10 group-hover:border-accent transition duration-300">
            <Gamepad2 className="w-6 h-6 text-accent transition duration-300 group-hover:scale-110" />
            <div className="absolute inset-0 bg-accent/20 blur-sm rounded -z-10 opacity-0 group-hover:opacity-100 transition duration-300" />
          </div>
          <div>
            <span className="font-display font-black text-xl tracking-wider text-white">
              GAMING<span className="text-accent"> CAFE</span>
            </span>
            <span className="hidden sm:inline-block font-mono text-[9px] tracking-[0.2em] text-neutral-400 block ml-0.5">
              PREMIUM TEMPLATE
            </span>
          </div>
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              id={`nav-item-${item.label.toLowerCase()}`}
              key={item.label}
              onClick={item.onClick}
              className="font-display font-semibold text-xs tracking-widest text-neutral-300 hover:text-white hover:text-accent transition-colors duration-200 cursor-pointer relative py-1 group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* CONTROLS */}
        <div className="hidden md:flex items-center gap-6">
          {/* Sound Wave Indicator */}
          <SoundWave />

          {/* Theme Toggler */}
          <div className="flex items-center gap-1.5 bg-neutral-900/80 p-1.5 rounded-full border border-white/5">
            <span className="font-mono text-[9px] tracking-wider text-neutral-500 uppercase px-2">Accent:</span>
            {(['red', 'green', 'blue'] as ThemeType[]).map((t) => (
              <button
                id={`theme-btn-${t}`}
                key={t}
                onClick={() => setTheme(t)}
                className={`w-5 h-5 rounded-full relative transition-all duration-300 ${
                  t === 'red' ? 'bg-red-500 hover:shadow-[0_0_10px_rgba(239,68,68,0.8)]' :
                  t === 'green' ? 'bg-green-500 hover:shadow-[0_0_10px_rgba(34,197,94,0.8)]' :
                  'bg-blue-500 hover:shadow-[0_0_10px_rgba(59,130,246,0.8)]'
                } ${
                  theme === t 
                    ? 'ring-2 ring-white ring-offset-2 ring-offset-neutral-950 scale-110 active-glow' 
                    : 'opacity-60 saturate-50 hover:opacity-100 hover:saturate-100 hover:scale-105'
                }`}
                title={`Switch to ${t.toUpperCase()} neon style`}
              />
            ))}
          </div>

          {/* Top CTA */}
          <button
            id="navbar-cta-book"
            onClick={onBookClick}
            className="px-4 py-2 bg-accent/15 hover:bg-accent border border-accent hover:border-accent text-white font-display text-xs font-bold tracking-widest rounded transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            style={{
              boxShadow: 'inset 0 0 10px rgba(var(--accent-color), 0.2)'
            }}
          >
            BOOK PS5
          </button>
        </div>

        {/* MOBILE CONTROLS HEADER */}
        <div className="flex md:hidden items-center gap-3">
          {/* Accent toggle button quick cycle pattern */}
          <div className="flex gap-1 bg-neutral-900 p-0.5 rounded-full border border-white/10">
            {(['red', 'green', 'blue'] as ThemeType[]).map((t) => (
              <button
                id={`mobile-theme-btn-${t}`}
                key={t}
                onClick={() => setTheme(t)}
                className={`w-4.5 h-4.5 rounded-full transition-all ${
                  t === 'red' ? 'bg-red-500' :
                  t === 'green' ? 'bg-green-500' :
                  'bg-blue-500'
                } ${theme === t ? 'ring-2 ring-white scale-110 shadow-lg' : 'opacity-40'}`}
              />
            ))}
          </div>

          {/* Hamburger button */}
          <button
            id="mobile-drawer-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 rounded-md bg-neutral-900 border border-white/10 text-white"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <div
        id="mobile-menu-drawer"
        className={`md:hidden fixed inset-0 top-[60px] bg-neutral-950/98 backdrop-blur-lg border-t border-white/10 z-40 transition-all duration-300 ${
          isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'
        }`}
      >
        <div className="p-6 flex flex-col gap-6">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <span className="font-mono text-xs tracking-wider text-neutral-400">CAFE STATUS: OPEN</span>
            <SoundWave />
          </div>

          <nav className="flex flex-col gap-5">
            {navItems.map((item) => (
              <button
                id={`mobile-nav-item-${item.label.toLowerCase()}`}
                key={item.label}
                onClick={item.onClick}
                className="w-full text-left py-2 border-b border-white/5 font-display font-bold text-sm tracking-widest text-neutral-200 hover:text-accent transition duration-200"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            id="mobile-nav-cta-book"
            onClick={() => {
              onBookClick();
              setIsOpen(false);
            }}
            className="w-full py-4.5 bg-accent hover:bg-accent/80 text-white font-display text-sm font-bold tracking-widest rounded shadow-accent"
          >
            BOOK PS5 SESSION
          </button>
          
          <div className="mt-auto border-t border-white/5 pt-4 text-center">
            <span className="font-mono text-[10px] text-neutral-500 tracking-wider uppercase">
              REUSABLE PREMIUM TEMPLATE
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
