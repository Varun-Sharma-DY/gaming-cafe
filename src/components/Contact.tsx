import React from 'react';
import { Phone, Mail, MapPin, Compass } from 'lucide-react';

export default function Contact() {
  return (
    <section
      id="contact-section"
      className="relative py-24 bg-neutral-950"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col items-start text-left mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-[2px] w-6 bg-accent" />
            <span className="font-mono text-xs text-accent uppercase tracking-widest font-bold">CONTACT SECTOR</span>
          </div>
          <h2 className="font-display font-black text-3.5xl sm:text-5xl text-white uppercase tracking-tight">
            GET IN TOUCH WITH US
          </h2>
          <p className="font-sans text-neutral-400 max-w-lg mt-2 text-sm">
            Stop by our cafe to play or get in touch. We are always ready to host gaming squads and weekend sessions.
          </p>
        </div>

        {/* CONTAINER GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: INFO TILES (7 COLS) */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left justify-center">
            {/* Phone Node */}
            <a 
              href="tel:+910000000000" 
              className="group p-6 rounded-lg border border-white/5 bg-neutral-900/40 hover:border-accent hover:bg-neutral-900/60 transition duration-300 flex items-center gap-5 animate-pulse-subtle"
            >
              <div className="p-3 rounded bg-[#22c55e]/10 border border-[#22c55e]/20 text-[#22c55e] flex items-center justify-center transition group-hover:scale-110">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] text-neutral-500 uppercase font-semibold block">CALL US DIRECT</span>
                <span className="font-display font-bold text-base sm:text-lg text-white block mt-0.5">+91 00000 00000</span>
              </div>
            </a>

            {/* Email Node */}
            <a 
              href="mailto:gamingcafe@gmail.com" 
              className="group p-6 rounded-lg border border-white/5 bg-neutral-900/40 hover:border-accent hover:bg-neutral-900/60 transition duration-300 flex items-center gap-5"
            >
              <div className="p-3 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center transition group-hover:scale-110">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] text-neutral-500 uppercase font-semibold block">EMAIL ADDRESS</span>
                <span className="font-display font-bold text-base sm:text-lg text-white block mt-0.5">gamingcafe@gmail.com</span>
              </div>
            </a>

            {/* Address Node */}
            <div className="p-6 rounded-lg border border-white/5 bg-neutral-900/40 flex items-center gap-5">
              <div className="p-3 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] text-neutral-500 uppercase font-semibold block">OUR CAFE ADDRESS</span>
                <span className="font-display font-semibold text-sm text-white block mt-0.5 leading-relaxed">
                  123 Gaming Street, Your City, India
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: BLUEPRINT GEOMETRIC CYBER MAP FRAME (5 COLS) */}
          <div className="lg:col-span-5 flex flex-col items-stretch" id="teralink-map-frame-hud">
            <div className="cyber-glass p-1.5 rounded-lg border border-white/5 flex-grow flex flex-col relative overflow-hidden min-h-[380px]">
              
              {/* Retro HUD overlay details */}
              <div className="absolute top-4 left-4 z-20 flex flex-col gap-1 text-left">
                <span className="font-mono text-[10px] text-accent tracking-widest font-black uppercase">
                  📡 CAFE LOCATION
                </span>
                <span className="font-mono text-[8px] text-neutral-500">
                  123 Gaming Street, Your City, India
                </span>
              </div>

              {/* COORDINATE COMPASS OVERLAY */}
              <div className="absolute bottom-4 right-4 z-20 p-2 rounded bg-neutral-950/90 border border-white/10 text-right">
                <span className="font-mono text-[9px] text-white block font-semibold">XX.XXXX° N</span>
                <span className="font-mono text-[9px] text-white block font-semibold">YY.YYYY° E</span>
              </div>

              {/* VECTOR blueprint map canvas layout */}
              <div className="relative w-full flex-grow bg-[#050811] flex flex-col items-center justify-center border border-white/10 rounded overflow-hidden min-h-[250px]">
                <img
                  src="/src/assets/images/kharghar_neon_map_1779702793169.png"
                  alt="Gaming Cafe Location Map"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-80 filter saturate-50"
                />
                
                {/* Ping animation indicator over the map */}
                <div className="absolute top-[52%] left-[48%] z-30 group flex flex-col items-center pointer-events-none">
                  {/* Pulsing signal pin */}
                  <span className="relative flex h-5 w-5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-5 w-5 bg-accent border-2 border-white items-center justify-center shadow-lg">
                      <span className="w-2 h-2 bg-neutral-950 rounded-full" />
                    </span>
                  </span>
                </div>
              </div>

              {/* Teralink mapping attribution info */}
              <div className="p-3 bg-neutral-900 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-neutral-500">
                <span className="flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5 text-accent" /> GAMING CAFE
                </span>
                <span>OPEN EVERYDAY: 10 AM - 1 AM</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
