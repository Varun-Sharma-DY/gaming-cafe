import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Games from './components/Games';
import Booking from './components/Booking';
import Membership from './components/Membership';
import HardwareSpecs from './components/HardwareSpecs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import { ThemeType } from './types';

export default function App() {
  // Default to green theme for that authentic visual vibe!
  const [theme, setTheme] = useState<ThemeType>('green');

  // Set the theme class onto direct body element so variables apply uniformly
  useEffect(() => {
    const root = document.documentElement;
    root.className = ''; // reset
    root.classList.add(`theme-${theme}`);
  }, [theme]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuickMembershipAcquire = () => {
    // Scroll directly to the booking section for customizable slot reservation
    scrollToSection('booking-section');
  };

  return (
    <div 
      className={`min-h-screen bg-neutral-950 text-white font-sans overflow-x-hidden theme-${theme} relative selection:bg-accent/30 selection:text-white`}
    >
      {/* Dynamic Background Noise / Abstract Gimbals */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-neutral-950" />
        {/* Ambient Moving Orbs */}
        <div className="absolute top-[10%] left-[-10%] w-[45rem] h-[45rem] rounded-full bg-accent/2 blur-[150px] transition-all duration-1000" />
        <div className="absolute bottom-[20%] right-[-10%] w-[50rem] h-[50rem] rounded-full bg-accent/3 blur-[160px] transition-all duration-1000" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* HEADER / NAVIGATION */}
        <Header
          theme={theme}
          setTheme={setTheme}
          onBookClick={() => scrollToSection('booking-section')}
          onGamesClick={() => scrollToSection('games-section')}
          onSpecsClick={() => scrollToSection('hardware-specs-section')}
          onpricingClick={() => scrollToSection('membership-section')}
          onContactClick={() => scrollToSection('contact-section')}
        />

        {/* CORE VIEWS SECTIONS */}
        <main className="flex-grow">
          {/* HERO PREVIEW */}
          <Hero
            onBookClick={() => scrollToSection('booking-section')}
            onGamesClick={() => scrollToSection('games-section')}
          />

          {/* GAMES SHOWCASE */}
          <Games />

          {/* HARDWARE SPECS SHOWCASE */}
          <HardwareSpecs />

          {/* MEMBERSHIP PACKAGINGS */}
          <Membership onPlanSelect={handleQuickMembershipAcquire} />

          {/* BOOKING SYSTEMS WIDGET */}
          <Booking />

          {/* TESTIMONIALS LOG */}
          <Testimonials />

          {/* CONTACT &ブループリント MAP TARGET */}
          <Contact />
        </main>

        {/* FOOTER */}
        <Footer />

        {/* MOBILE FLOATING CTA TRiGGER */}
        <FloatingCTA onBookClick={() => scrollToSection('booking-section')} />
      </div>
    </div>
  );
}
