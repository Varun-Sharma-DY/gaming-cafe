import React, { useState, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Play, Gamepad } from 'lucide-react';
import { GAMES } from '../data';
import { Game } from '../types';

export default function Games() {
  const [selectedGenre, setSelectedGenre] = useState<string>('ALL');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Derive available genres
  const genres = ['ALL', 'ACTION-ADVENTURE', 'RACING', 'MULTIPLAYER', 'FIGHTING'];

  const filteredGames = selectedGenre === 'ALL' 
    ? GAMES 
    : GAMES.filter(g => {
        if (selectedGenre === 'ACTION-ADVENTURE') return g.genre.toLowerCase().includes('action') || g.genre.toLowerCase().includes('stealth');
        if (selectedGenre === 'RACING') return g.genre.toLowerCase().includes('racing');
        if (selectedGenre === 'MULTIPLAYER') return g.genre.toLowerCase().includes('multi') || g.genre.toLowerCase().includes('online') || g.genre.toLowerCase().includes('fortnite');
        if (selectedGenre === 'FIGHTING') return g.genre.toLowerCase().includes('fighting') || g.genre.toLowerCase().includes('arcade');
        return true;
      });

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth * 0.75 
        : scrollLeft + clientWidth * 0.75;
      
      scrollRef.current.scrollTo({
        left: scrollTo,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="games-section"
      className="relative py-24 bg-neutral-950/95"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[2px] w-6 bg-accent" />
              <span className="font-mono text-xs text-accent uppercase tracking-widest font-bold">GAME CATALOGUE</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight uppercase">
              PREMIUM TITLES <br />
              <span className="font-mono text-lg text-neutral-400 font-light block tracking-normal mt-1">AVAILABLE ON PLAYSTATION 5 & PRO GAMING PCs</span>
            </h2>
          </div>

          {/* Scrolling Assist Triggers */}
          <div className="hidden md:flex items-center gap-3 mt-6 md:mt-0">
            <button
              id="games-scroll-prev"
              onClick={() => scroll('left')}
              className="p-3 bg-neutral-900 hover:bg-neutral-800 text-white rounded border border-white/5 hover:border-accent transition duration-300 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              id="games-scroll-next"
              onClick={() => scroll('right')}
              className="p-3 bg-neutral-900 hover:bg-neutral-800 text-white rounded border border-white/5 hover:border-accent transition duration-300 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* GENRE FILTERS TABS */}
        <div className="flex overflow-x-auto gap-2.5 pb-6 mb-8 scrollbar-none" id="genres-tag-bar">
          {genres.map(genre => (
            <button
              id={`genre-tab-${genre.toLowerCase()}`}
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-5 py-2.5 font-display text-[11px] font-bold tracking-widest rounded whitespace-nowrap transition-all duration-300 cursor-pointer border ${
                selectedGenre === genre
                  ? 'bg-accent/15 border-accent text-white shadow-accent'
                  : 'bg-neutral-950/60 border-white/5 text-neutral-400 hover:text-white hover:border-white/10'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* GAMES CAROUSEL CONTROLLER */}
        <div
          id="games-scroll-container"
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-thin scroll-smooth"
          style={{ scrollbarWidth: 'thin' }}
        >
          {filteredGames.map((game) => (
            <div
              id={`game-card-${game.id}`}
              key={game.id}
              className="min-w-[280px] sm:min-w-[340px] max-w-[380px] flex-shrink-0 snap-start group relative rounded-lg overflow-hidden cyber-glass border border-white/5 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:border-accent/50 hover:shadow-[0_12px_35px_rgba(var(--accent-color),0.25)]"
            >
              {/* IMAGE HOVER SHINE GRADIENTS */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={game.image}
                  alt={game.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 saturate-[0.85] group-hover:saturate-100"
                />
                
                {/* Shine animation overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/0 via-white/10 to-accent/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent opacity-80" />

                {/* Available Console Badge */}
                <div className="absolute top-4 left-4 p-1.5 px-3 rounded bg-neutral-950/80 border border-white/10 backdrop-blur-sm self-start">
                  <span className="font-mono text-[9px] uppercase font-bold tracking-widest text-[#5c6aff]">
                    AVAILABLE ON PS5
                  </span>
                </div>

                {/* Star Rating Overlay */}
                <div className="absolute top-4 right-4 p-1 px-2 rounded-md bg-neutral-900/90 border border-white/10 backdrop-blur-sm flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-mono text-xs font-semibold text-white">{game.rating}</span>
                </div>

                {/* FAKE DYNAMIC GAME TYPOGRAPHY LOGO */}
                <div className="absolute inset-x-0 bottom-4 px-6 flex flex-col justify-end">
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    <span className="px-2 py-0.5 rounded bg-accent/20 border border-accent/30 text-[9px] uppercase tracking-widest font-mono text-accent">
                      {game.genre.split(' / ')[0]}
                    </span>
                  </div>
                  
                  <span 
                    className="font-display font-black text-2xl tracking-tight text-white uppercase line-clamp-2 block transition-colors duration-300 group-hover:text-accent drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                    style={{ textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}
                  >
                    {game.title}
                  </span>
                  
                  <span className="font-mono text-[9px] text-neutral-400 tracking-wider mt-1 flex items-center gap-1">
                    <Gamepad className="w-3 h-3 text-neutral-500" />
                    {game.playersCount}
                  </span>
                </div>
              </div>

              {/* ACTION GLOW AND ACCENT HINT */}
              <div className="h-[3px] bg-neutral-800 group-hover:bg-accent transition-colors duration-300" />
            </div>
          ))}
        </div>

        {/* Swipe Assist Hint for mobile screens */}
        <div className="flex md:hidden justify-center items-center gap-2 text-neutral-500 mt-2">
          <ChevronLeft className="w-4 h-4 animate-pulse" />
          <span className="font-mono text-[9px] tracking-wider uppercase">Swipe to browse games</span>
          <ChevronRight className="w-4 h-4 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
