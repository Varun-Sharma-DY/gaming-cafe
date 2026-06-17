import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Gamepad, Award, Shield, CheckCircle2, ShoppingCart, UserPlus } from 'lucide-react';
import { TIME_SLOTS } from '../data';
import { TimeSlot } from '../types';

interface BookingProps {
  onConfirmBooking?: (bookingDetails: {
    date: string;
    slot: string;
    controllers: number;
    duration: number;
    type: 'Standard PS5' | 'VR PS5 Experience';
    totalPrice: number;
  }) => void;
}

export default function Booking({ onConfirmBooking }: BookingProps) {
  // Current local date anchor: 2026-05-25
  const startDate = new Date(2026, 4, 25); // May 25, 2026
  
  // Generate the next 5 days
  const days = Array.from({ length: 5 }, (_, i) => {
    const d = new Date(startDate);
    d.setDate(startDate.getDate() + i);
    return d;
  });

  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [selectedSlotId, setSelectedSlotId] = useState<string>('s1');
  const [controllers, setControllers] = useState(2);
  const [duration, setDuration] = useState(2); // hours
  const [gamingType, setGamingType] = useState<'Standard PS5' | 'VR PS5 Experience'>('Standard PS5');
  const [totalPrice, setTotalPrice] = useState(0);

  // Dynamic pricing algorithm
  useEffect(() => {
    const baseRate = gamingType === 'VR PS5 Experience' ? 250 : 150;
    // Add premium rate for more controllers if standard mode
    const controllerMarkup = (gamingType === 'Standard PS5' && controllers > 2) 
      ? (controllers - 2) * 40 
      : 0;
    
    setTotalPrice((baseRate + controllerMarkup) * duration);
  }, [gamingType, controllers, duration]);

  // Handle slot booking
  const handleSlotClick = (slot: TimeSlot) => {
    if (!slot.isBooked) {
      setSelectedSlotId(slot.id);
    }
  };

  const getDayFormatted = (date: Date) => {
    return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
  };

  const getWeekdayFormatted = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  const currentSelectedDateText = days[selectedDayIndex].toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const currentSelectedTimeText = TIME_SLOTS.find(s => s.id === selectedSlotId)?.time || 'None selected';

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmBooking({
      date: currentSelectedDateText,
      slot: currentSelectedTimeText,
      controllers: gamingType === 'VR PS5 Experience' ? 2 : controllers,
      duration,
      type: gamingType,
      totalPrice
    });
  };

  return (
    <section
      id="booking-section"
      className="relative py-24 bg-neutral-950"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-white/5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
            <span className="font-mono text-[9px] text-accent tracking-[0.2em] font-bold">ONLINE BOOKING</span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
            BOOK YOUR PLAYSTATION 5
          </h2>
          <p className="font-sans text-neutral-400 max-w-lg mx-auto text-sm mt-3">
            Book your gaming slot in advance to avoid waiting. Locate us at our premium gaming lounge in your city.
          </p>
        </div>

        {/* BOOKING FLOW CONTENT CONTROLLER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: STEP ENGINES (8 COLS) */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            
            {/* STEP 1: SELECT GAMING STATION TYPE */}
            <div className="cyber-glass p-6 rounded-lg border border-white/5 relative overflow-hidden" id="step-gaming-type">
              <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6">
                <div className="p-1 px-2.5 rounded bg-accent/20 border border-accent/40 font-mono text-xs text-accent">01</div>
                <h3 className="font-display font-bold text-white tracking-wider uppercase text-sm">CHOOSE YOUR PLAY MODE</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Standard Card */}
                <button
                  id="type-standard-ps5"
                  type="button"
                  onClick={() => setGamingType('Standard PS5')}
                  className={`flex flex-col text-left p-5 rounded border cursor-pointer transition-all duration-300 relative overflow-hidden ${
                    gamingType === 'Standard PS5'
                      ? 'border-accent bg-accent/5 shadow-accent-inset'
                      : 'border-white/5 bg-neutral-950 hover:bg-neutral-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-display font-bold text-base text-white">STANDARD PS5</span>
                    <Gamepad className={`w-5 h-5 ${gamingType === 'Standard PS5' ? 'text-accent' : 'text-neutral-500'}`} />
                  </div>
                  <span className="font-sans text-xs text-neutral-400 leading-relaxed mb-4">
                    Classic controller play on comfortable chairs. Enjoy solo games, boxing matches, or co-op matches with friends.
                  </span>
                  <div className="mt-auto pt-2 border-t border-white/5 flex justify-between items-center w-full">
                    <span className="font-mono text-[10px] text-neutral-500 uppercase">Hourly Price</span>
                    <span className="font-display font-black text-white text-lg">₹150 / hr</span>
                  </div>
                </button>

                {/* VR Headset Card */}
                <button
                  id="type-vr-ps5"
                  type="button"
                  onClick={() => setGamingType('VR PS5 Experience')}
                  className={`flex flex-col text-left p-5 rounded border cursor-pointer transition-all duration-300 relative overflow-hidden ${
                    gamingType === 'VR PS5 Experience'
                      ? 'border-accent bg-accent/5 shadow-accent-inset'
                      : 'border-white/5 bg-neutral-950 hover:bg-neutral-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-display font-bold text-base text-white">PLAYSTATION VR2</span>
                    <Award className={`w-5 h-5 ${gamingType === 'VR PS5 Experience' ? 'text-accent' : 'text-neutral-500'}`} />
                  </div>
                  <span className="font-sans text-xs text-neutral-400 leading-relaxed mb-4">
                    Next-level Virtual Reality game headsets. Immerse yourself in amazing 3D worlds, with realistic 360-degree sound.
                  </span>
                  <div className="mt-auto pt-2 border-t border-white/5 flex justify-between items-center w-full">
                    <span className="font-mono text-[10px] text-neutral-500 uppercase">Hourly Price</span>
                    <span className="font-display font-black text-white text-lg">₹250 / hr</span>
                  </div>
                </button>
              </div>
            </div>

            {/* STEP 2: SELECT CALENDAR DATE (5 DAYS HORIZONTAL) */}
            <div className="cyber-glass p-6 rounded-lg border border-white/5" id="step-calendar-date">
              <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6">
                <div className="p-1 px-2.5 rounded bg-accent/20 border border-accent/40 font-mono text-xs text-accent">02</div>
                <h3 className="font-display font-bold text-white tracking-wider uppercase text-sm">CHOOSE DATE</h3>
              </div>

              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                {days.map((day, idx) => (
                  <button
                    id={`day-select-${idx}`}
                    key={idx}
                    type="button"
                    onClick={() => setSelectedDayIndex(idx)}
                    className={`flex-1 py-3 px-4 rounded border flex flex-col items-center justify-center cursor-pointer transition-all duration-300 min-w-[70px] ${
                      selectedDayIndex === idx
                        ? 'border-accent bg-accent/10 shadow-accent text-white'
                        : 'border-white/5 bg-neutral-950 text-neutral-400 hover:text-white hover:border-white/10'
                    }`}
                  >
                    <span className="font-mono text-[10px] uppercase font-semibold tracking-wider mb-1">
                      {getWeekdayFormatted(day)}
                    </span>
                    <span className="font-display font-black text-lg">
                      {getDayFormatted(day).split(' ')[0]}
                    </span>
                    <span className="font-mono text-[9px] text-neutral-500 uppercase">
                      {getDayFormatted(day).split(' ')[1]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* STEP 3: HIGH-TECH SELECT TIME SLOT (GLOWING CARDS) */}
            <div className="cyber-glass p-6 rounded-lg border border-white/5" id="step-time-slots">
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-1 px-2.5 rounded bg-accent/20 border border-accent/40 font-mono text-xs text-accent">03</div>
                  <h3 className="font-display font-bold text-white tracking-wider uppercase text-sm">SELECT TIME SLOT</h3>
                </div>
                <div className="flex gap-4 font-mono text-[10px]">
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 block" /> AVAILABLE
                  </span>
                  <span className="flex items-center gap-1.5 text-rose-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 block animate-pulse" /> BOOKED
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {TIME_SLOTS.map((slot) => (
                  <button
                    id={`slot-btn-${slot.id}`}
                    key={slot.id}
                    type="button"
                    disabled={slot.isBooked}
                    onClick={() => handleSlotClick(slot)}
                    className={`p-3 text-center rounded border font-mono text-xs transition-all duration-300 ${
                      slot.isBooked
                        ? 'bg-rose-950/20 border-rose-900/40 text-rose-500 cursor-not-allowed opacity-50 relative'
                        : selectedSlotId === slot.id
                        ? 'bg-accent/15 border-accent text-white shadow-accent ring-1 ring-accent'
                        : 'bg-neutral-950 border-emerald-950/30 text-emerald-400 hover:border-accent hover:text-white cursor-pointer'
                    }`}
                  >
                    {slot.time.split(' - ')[0]}
                    {slot.isBooked && (
                      <span className="absolute -top-1 -right-1 flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* STEP 4: SELECTION CONTROLS FOR MULTIPLIER (CONTROLLERS & DURATION) */}
            <div className="cyber-glass p-6 rounded-lg border border-white/5" id="step-multipliers">
              <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6">
                <div className="p-1 px-2.5 rounded bg-accent/20 border border-accent/40 font-mono text-xs text-accent">04</div>
                <h3 className="font-display font-bold text-white tracking-wider uppercase text-sm">CHOOSE CONTROLLERS & HOURS</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Controllers Config */}
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="font-sans font-medium text-xs text-neutral-300 uppercase tracking-wider">Number of Controllers:</span>
                    <span className="font-mono text-xs font-bold text-white bg-neutral-900 px-2 py-1 rounded border border-white/10">
                      {gamingType === 'VR PS5 Experience' ? '2 Controllers' : `${controllers} Controller${controllers > 1 ? 's' : ''}`}
                    </span>
                  </div>
                  
                  {gamingType === 'VR PS5 Experience' ? (
                    <div className="p-4 rounded border border-accent/25 bg-accent/5 text-[11px] font-sans text-neutral-400 leading-normal">
                      PS VR2 setups come with two VR Motion controllers. Perfect for high-speed action and virtual reality.
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      {[1, 2, 4].map(num => (
                        <button
                          id={`controller-picker-${num}`}
                          key={num}
                          type="button"
                          onClick={() => setControllers(num)}
                          className={`flex-1 py-3 text-center font-display font-bold text-xs border rounded cursor-pointer transition ${
                            controllers === num
                              ? 'border-accent bg-accent/10 text-white'
                              : 'bg-neutral-950 border-white/5 text-neutral-400 hover:text-white'
                          }`}
                        >
                          {num === 1 ? 'Single Player (1)' : num === 2 ? 'Player 2 Mode (2)' : 'Squad Play (4)'}
                        </button>
                      ))}
                    </div>
                  )}
                  {gamingType === 'Standard PS5' && controllers === 4 && (
                    <span className="font-mono text-[9px] text-amber-500 uppercase tracking-widest mt-1">
                      * Squad play adds +₹80/hour total. Great for FIFA 26 co-ops!
                    </span>
                  )}
                </div>

                {/* Duration Picker slider */}
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="font-sans font-medium text-xs text-neutral-300 uppercase tracking-wider">Select Duration:</span>
                    <span className="font-mono text-xs font-bold text-accent bg-neutral-900 px-2 py-1 rounded border border-white/10">
                      {duration} hour{duration > 1 ? 's' : ''} lock
                    </span>
                  </div>

                  {/* Horizontal slider */}
                  <div className="flex items-center gap-4">
                    <input
                      id="duration-slider"
                      type="range"
                      min="1"
                      max="10"
                      value={duration}
                      onChange={(e) => setDuration(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-accent"
                    />
                  </div>
                  
                  <div className="flex justify-between font-mono text-[9px] text-neutral-600">
                    <span>1 HR (Quick play)</span>
                    <span>5 HRS (Full tourney)</span>
                    <span>10 HRS (Max package)</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT: DYNAMIC BOOKING SUMMARY CARD (4 COLS) */}
          <div className="lg:col-span-4 sticky top-24" id="booking-summary-panel">
            <div className="cyber-glass cyber-glass-glow p-6 rounded-lg text-left relative overflow-hidden">
              {/* Neon border strip */}
              <div 
                className="absolute top-0 inset-x-0 h-[3px] transition-colors duration-300" 
                style={{ backgroundColor: 'var(--accent-hex)' }}
              />

              <h3 className="font-display font-black text-xl text-white tracking-widest uppercase mb-6 flex items-center justify-between">
                <span>BOOKING SUMMARY</span>
                <Clock className="w-5 h-5 text-accent animate-pulse" />
              </h3>

              <div className="flex flex-col gap-4 border-b border-white/5 pb-6 mb-6">
                
                {/* SYSTEM ITEM */}
                <div className="flex justify-between items-start">
                  <span className="font-sans text-xs text-neutral-500 uppercase">Play Mode:</span>
                  <div className="text-right">
                    <span className="font-display font-extrabold text-xs text-white block uppercase">{gamingType}</span>
                    <span className="font-mono text-[10px] text-neutral-400 block mt-0.5">
                      {gamingType === 'VR PS5 Experience' ? '₹250/hr Base' : '₹150/hr Base'}
                    </span>
                  </div>
                </div>

                {/* DATE ITEM */}
                <div className="flex justify-between items-start">
                  <span className="font-sans text-xs text-neutral-500 uppercase">Selected Date:</span>
                  <div className="text-right">
                    <span className="font-display font-medium text-xs text-white block">{currentSelectedDateText.split(',')[0]}</span>
                    <span className="font-mono text-[10px] text-neutral-400 block mt-0.5">{currentSelectedDateText.split(',')[1]}</span>
                  </div>
                </div>

                {/* SLOT ITEM */}
                <div className="flex justify-between items-start">
                  <span className="font-sans text-xs text-neutral-500 uppercase">Selected Time:</span>
                  <div className="text-right">
                    <span className="font-mono text-xs font-bold text-emerald-400 block">{currentSelectedTimeText}</span>
                    <span className="font-mono text-[9px] text-neutral-500 block">Sony PS5 Console Slot</span>
                  </div>
                </div>

                {/* ALLOCATION ITEM */}
                <div className="flex justify-between items-center">
                  <span className="font-sans text-xs text-neutral-500 uppercase">Controllers:</span>
                  <span className="font-mono text-xs text-white">
                    {gamingType === 'VR PS5 Experience' ? '2 VR Controllers' : `${controllers} Haptic Gamepad${controllers > 1 ? 's' : ''}`}
                  </span>
                </div>

                {/* DURATION ITEM */}
                <div className="flex justify-between items-center">
                  <span className="font-sans text-xs text-neutral-500 uppercase">Duration:</span>
                  <span className="font-mono text-xs text-white p-1 px-2 rounded bg-neutral-900 border border-white/5 font-bold">
                    {duration} Hr{duration > 1 ? 's' : ''} Pack
                  </span>
                </div>
              </div>

              {/* TOTAL CALCULATION PRICE DISPLAY */}
              <div className="flex justify-between items-center mb-8">
                <div>
                  <span className="font-sans text-xs text-neutral-500 uppercase block">Total Price:</span>
                  <span className="font-mono text-[9px] text-[#22c55e] uppercase tracking-wider block">GST INCLUDED • DEMO</span>
                </div>
                <div className="text-right">
                  <span className="font-display font-black text-3.5xl text-accent transition-all duration-300">
                    ₹{totalPrice}
                  </span>
                </div>
              </div>

              {/* WHATSAPP MSG PREVIEW BOX */}
              <div className="mb-6 p-4 rounded border border-emerald-500/20 bg-emerald-500/5 relative overflow-hidden">
                <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-400 block mb-1.5 font-bold">PRE-FILLED MSG PREVIEW:</span>
                <p className="font-sans text-xs text-neutral-300 italic leading-relaxed">
                  "Hey, I would like to book a {gamingType === 'VR PS5 Experience' ? 'VR PS5' : 'PS5'} session on {days[selectedDayIndex].toLocaleDateString('en-US', { weekday: 'long' })} at {currentSelectedTimeText.split(' - ')[0]}."
                </p>
              </div>

              {/* WHATSAPP BOOKING ACTION */}
              <a
                id="summary-cta-whatsapp"
                href={`https://wa.me/910000000000?text=${encodeURIComponent(
                  `Hey, I would like to book a ${gamingType === 'VR PS5 Experience' ? 'VR PS5' : 'PS5'} session on ${days[selectedDayIndex].toLocaleDateString('en-US', { weekday: 'long' })} at ${currentSelectedTimeText.split(' - ')[0]}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center block cursor-pointer py-4 bg-[#22c55e] hover:bg-[#1db053] border border-[#22c55e] hover:border-[#1db053] text-white font-display text-xs font-black tracking-widest rounded relative overflow-hidden transition-all duration-300 shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:scale-[1.01]"
              >
                BOOK ON WHATSAPP
              </a>

              {/* Micro security assurance badge */}
              <div className="flex items-center gap-2 justify-center mt-4">
                <Shield className="w-3.5 h-3.5 text-neutral-500" />
                <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest">
                  No Hidden Charges • Instant Booking
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
