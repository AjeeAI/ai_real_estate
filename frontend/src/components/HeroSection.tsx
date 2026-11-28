'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation'; 
import Image from 'next/image'; // <-- 1. Import the Next.js Image component
import { Sparkles, Search } from 'lucide-react'; 

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter(); 

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    router.push(`/buy?q=${encodeURIComponent(searchQuery)}`);
  };

  const suggestionChips = [
    "Modern Glasshouse",
    "Oceanfront Villa",
    "Penthouse with Pool"
  ];

  return (
    // Removed the inline style background and added overflow-hidden
    <section className="relative w-full h-[870px] min-h-[600px] flex items-center justify-center overflow-hidden">
      
      {/* --- NEW: Optimized Background Container --- */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://res.cloudinary.com/dzt3imk5w/image/upload/f_auto,q_auto/v1781295334/ChatGPT_Image_Jun_12_2026_09_15_12_PM_l5nd95.png"
          alt="Luxury Real Estate Background"
          fill
          priority // <-- Forces immediate load for Hero sections
          className="object-cover object-center"
        />
        {/* Your dark overlay sitting right on top of the image */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="relative z-10 w-full max-w-3xl px-margin-mobile md:px-0 text-center flex flex-col items-center mt-16">
        
        <h1 className="text-4xl md:text-5xl font-bold text-on-tertiary mb-8 drop-shadow-2xl tracking-tight">
          Discover Your Next Masterpiece
        </h1>
        
        <form 
          onSubmit={handleSearch}
          className="w-full glass-panel rounded-full p-2 flex items-center shadow-[0px_12px_32px_rgba(0,0,0,0.08)] transform transition-transform hover:scale-[1.01] bg-white/20"
        >
          <div className="flex-shrink-0 pl-4 flex items-center justify-center">
            <Sparkles className="text-primary w-8 h-8 animate-pulse-glow" />
          </div>
          
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-grow bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-on-surface-variant/80 px-4 h-14 outline-none text-lg font-medium"
            placeholder="Describe your dream home..." 
          />
          
          <button 
            type="submit"
            className="bg-primary text-on-primary rounded-full px-8 py-3 text-sm font-semibold hover:bg-on-primary-fixed-variant transition-colors flex items-center gap-2 h-14 shadow-md"
          >
            <Search className="w-5 h-5" strokeWidth={2.5} />
            <span className="hidden md:inline">Search</span>
          </button>
        </form>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {suggestionChips.map((chip) => (
            <button
              key={chip}
              onClick={() => {
                setSearchQuery(chip);
                router.push(`/buy?q=${encodeURIComponent(chip)}`);
              }}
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