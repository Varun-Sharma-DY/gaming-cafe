import React from 'react';
import { Cpu, Eye, Gamepad2, Monitor, Armchair, Headphones, Check, Sparkles } from 'lucide-react';
import { HARDWARE_SPECS } from '../data';

export default function HardwareSpecs() {
  const getSpecIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-accent" />;
      case 'Eye':
        return <Eye className="w-5 h-5 text-emerald-400" />;
      case 'Gamepad2':
        return <Gamepad2 className="w-5 h-5 text-indigo-400" />;
      case 'Monitor':
        return <Monitor className="w-5 h-5 text-amber-500" />;
      case 'Armchair':
        return <Armchair className="w-5 h-5 text-sky-400" />;
      case 'Headphones':
        return <Headphones className="w-5 h-5 text-rose-500" />;
      default:
        return <Cpu className="w-5 h-5 text-accent" />;
    }
  };

  return (
    <section
      id="hardware-specs-section"
      className="relative py-24 bg-neutral-950"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[2px] w-6 bg-accent" />
              <span className="font-mono text-xs text-accent uppercase tracking-widest font-bold">CAFE HARDWARE</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight uppercase">
              OUR GAMING SETUP
            </h2>
          </div>
          <p className="font-sans text-neutral-400 max-w-sm mt-4 md:mt-0 text-xs sm:text-sm text-left md:text-right">
            Every PS5 station at our Gaming Cafe is equipped with high-end monitors, headsets, and soft seats for the best experience.
          </p>
        </div>

        {/* INVENTORY CARD GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HARDWARE_SPECS.map((spec) => (
            <div
              id={`spec-card-${spec.id}`}
              key={spec.id}
              className="group rounded-xl p-6.5 cyber-glass relative overflow-hidden transition-all duration-300 hover:scale-[1.02] border border-white/5 hover:border-accent"
              style={{
                boxShadow: 'inset 0 0 15px rgba(255, 255, 255, 0.01)'
              }}
            >
              {/* Corner tech indicators */}
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-white/5 group-hover:border-accent transition-all duration-300" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-white/5 group-hover:border-accent transition-all duration-300" />

              {/* Icon & Title Row */}
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded bg-neutral-900 border border-white/10 group-hover:border-accent/40 transition duration-300">
                  {getSpecIcon(spec.icon)}
                </div>
                <div className="text-left">
                  <h3 className="font-display font-black text-sm text-white uppercase tracking-wider group-hover:text-accent transition duration-200">
                    {spec.name}
                  </h3>
                  {/* Glowing small highlight badge */}
                  <span className="font-mono text-[9px] text-[#22c55e] uppercase tracking-widest font-bold block mt-0.5">
                    {spec.highlight}
                  </span>
                </div>
              </div>

              {/* Description Body */}
              <p className="font-sans text-xs text-neutral-400 leading-relaxed text-left">
                {spec.details}
              </p>
            </div>
          ))}
        </div>

        {/* Small live benchmark overlay panel */}
        <div className="mt-12 p-6.5 rounded-xl border border-white/5 cyber-glass text-left">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            <div className="flex items-start gap-3.5">
              <div className="p-1 px-1.5 rounded bg-[#22c55e]/15 border border-[#22c55e]/30 text-[#22c55e] font-mono text-xs">OK</div>
              <div>
                <span className="font-display font-bold text-xs text-white uppercase block">INTERNET SPEED</span>
                <span className="font-mono text-[10px] text-neutral-400 block mt-0.5">High Speed 1 Gbps Fiber internet</span>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-1 px-1.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 font-mono text-xs">120</div>
              <div>
                <span className="font-display font-bold text-xs text-white uppercase block">SCREEN SMOOTHNESS</span>
                <span className="font-mono text-[10px] text-neutral-400 block mt-0.5">Smooth 120Hz refresh screen</span>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-1 px-1.5 rounded bg-accent/15 border border-accent/30 text-accent font-mono text-xs">3D</div>
              <div>
                <span className="font-display font-bold text-xs text-white uppercase block">3D IMMERSIVE SOUND</span>
                <span className="font-mono text-[10px] text-neutral-400 block mt-0.5">3D Surround sound headsets</span>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-1 px-1.5 rounded bg-purple-500/15 border border-purple-500/30 text-purple-400 font-mono text-xs">VR2</div>
              <div>
                <span className="font-display font-bold text-xs text-white uppercase block">EYE TRACKING TECH</span>
                <span className="font-mono text-[10px] text-neutral-400 block mt-0.5">Interactive VR eye tracking</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
