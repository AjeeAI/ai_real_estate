'use client';

import { useState, FormEvent } from 'react';

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    // We will wire this to FastAPI later!
    console.log("Routing semantic search to backend:", searchQuery);
  };

  const suggestionChips = [
    "Modern Glasshouse",
    "Oceanfront Villa",
    "Penthouse with Pool"
  ];

  return (
    <section 
      className="relative w-full h-[870px] min-h-[600px] flex items-center justify-center bg-cover bg-center"
      // Using your custom Cloudinary image!
      style={{ backgroundImage: "url('https://res.cloudinary.com/dzt3imk5w/image/upload/v1781295334/ChatGPT_Image_Jun_12_2026_09_15_12_PM_l5nd95.png')" }} 
    >
      {/* 1. Base Dark Overlay (Slightly brightened to let your specific image shine) */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* 2. NEW: Protective Top Gradient for the Transparent Navbar */}
      

      <div className="relative z-10 w-full max-w-3xl px-margin-mobile md:px-0 text-center flex flex-col items-center mt-16">
        
        {/* 3. Upgraded drop-shadow to 2xl for the main text to pop off the background */}
        <h1 className="text-4xl md:text-5xl font-bold text-on-tertiary mb-8 drop-shadow-2xl tracking-tight">
          Discover Your Next Masterpiece
        </h1>
        
        {/* The Glassmorphic Semantic Search Bar */}
        <form 
          onSubmit={handleSearch}
          className="w-full glass-panel rounded-full p-2 flex items-center shadow-[0px_12px_32px_rgba(0,0,0,0.08)] transform transition-transform hover:scale-[1.01] bg-white/20"
        >
          <div className="flex-shrink-0 pl-4 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-3xl animate-pulse-glow">
              auto_awesome
            </span>
          </div>
          
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            // 4. Darkened the placeholder slightly for better contrast inside the glass
            className="flex-grow bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-on-surface-variant/80 px-4 h-14 outline-none text-lg font-medium"
            placeholder="Describe your dream home..." 
          />
          
          <button 
            type="submit"
            className="bg-primary text-on-primary rounded-full px-8 py-3 text-sm font-semibold hover:bg-on-primary-fixed-variant transition-colors flex items-center gap-2 h-14 shadow-md"
          >
            <span className="material-symbols-outlined text-xl">search</span>
            <span className="hidden md:inline">Search</span>
          </button>
        </form>

        {/* Suggestion Chips */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {suggestionChips.map((chip) => (
            <button
              key={chip}
              onClick={() => setSearchQuery(chip)}
              type="button"
              className="bg-surface-bright/90 text-on-surface px-4 py-2 rounded-full text-xs font-medium hover:bg-primary-container hover:text-on-primary-container transition-colors shadow-sm backdrop-blur-md border border-white/40"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}