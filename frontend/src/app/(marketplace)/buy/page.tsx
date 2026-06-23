'use client'; // <-- 1. This is now a Client Component

import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import PropertyCard from "@/components/PropertyCard";
import { Search, SlidersHorizontal, Bot, MessageSquare, Sparkles, Building2, Settings, Plus, Minus, Loader2 } from "lucide-react";

export default function BuyPage() {
  // 2. Safely grab URL parameters on the client
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || "";

  // 3. The magic of TanStack Query!
  const { 
    data: properties = [], 
    isLoading, 
    isError 
  } = useQuery({
    queryKey: ['properties', query], // Re-runs automatically whenever the `query` changes!
    queryFn: async () => {
      const endpoint = query ? 'http://127.0.0.1:8000/api/search' : 'http://127.0.0.1:8000/api/properties';
      const options = query 
        ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query }) }
        : { method: 'GET' };

      const res = await fetch(endpoint, options);
      if (!res.ok) throw new Error("Failed to fetch properties");
      
      const data = await res.json();
      
      return (data.results || []).map((p: any) => ({
        id: p.id,
        price: p.price,
        address: p.address,
        beds: p.beds,
        baths: p.baths,
        sqft: p.sqft,
        imageUrl: p.image_url,
        aiTags: p.ai_tags,
        featured: p.featured,
        isRental: p.is_rental
      }));
    }
  });

  const pageTitle = query ? `Properties matching "${query}"` : "Featured Properties";
  const agentMessage = query 
    ? `I noticed you're looking at ${query} properties. Should I filter for homes with private security gates?`
    : `Welcome to LuxeEstate. Are you looking for anything specific today? Try searching for "ocean view".`;

  return (
    <div className="h-screen flex flex-col bg-background font-inter">
      {/* Header Spacer */}
      <div className="h-[72px] w-full shrink-0 relative z-40 border-b border-outline-variant/30">
         <div className="absolute left-[200px] lg:left-[240px] top-1/2 transform -translate-y-1/2 hidden md:flex items-center bg-surface-container rounded-full px-4 py-2 w-64 lg:w-80">
            <Search className="text-on-surface-variant mr-2 w-[18px] h-[18px]" />
            <input 
              type="text" 
              defaultValue={query} 
              placeholder="Search properties..."
              className="bg-transparent border-none focus:ring-0 text-sm text-on-surface w-full outline-none" 
            />
         </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        
        {/* LEFT SIDE: Grid */}
        <div className="w-full lg:w-[55%] h-full overflow-y-auto p-6 md:p-8 bg-surface-bright">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-2">
                {pageTitle}
              </h1>
              <p className="text-sm text-on-surface-variant font-medium">
                {isLoading ? "Searching our database..." : `${properties.length} Elite Listings Found`}
              </p>
            </div>
            <button className="flex items-center gap-2 border border-outline-variant px-4 py-2 rounded-full text-sm font-semibold text-on-surface hover:bg-surface-variant transition-colors bg-white shadow-sm">
              <SlidersHorizontal className="w-[16px] h-[16px]" /> Filters
            </button>
          </div>

          {/* 4. Beautiful Loading State thanks to React Query */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 text-on-surface-variant">
               <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
               <p>Curating properties...</p>
            </div>
          ) : isError ? (
            <div className="py-12 text-center text-red-500 font-medium">
               Failed to connect to the backend server.
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 pb-24">
              {properties.map((property: any) => (
                <PropertyCard key={property.id} {...property} />
              ))}
              {properties.length === 0 && (
                <div className="col-span-full py-12 text-center text-on-surface-variant">
                  No properties found.
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT SIDE: Map */}
        <div className="hidden lg:block w-[45%] bg-surface-dim relative border-l border-outline-variant/30">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-80"
            style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')", backgroundColor: "#cdd0d2" }}
          ></div>

          {/* Only show pins if we are done loading */}
          {!isLoading && properties.map((property: any, index: number) => {
             const topPos = 20 + (index * 15) + '%';
             const leftPos = 20 + (index * 25) + '%';
             return (
              <div key={`map-${property.id}`} className="absolute bg-white text-on-surface font-bold px-3 py-1.5 rounded-full shadow-md text-sm cursor-pointer hover:scale-110 transition-transform" style={{ top: topPos, left: leftPos }}>
                {property.price.split(' ')[0]}
              </div>
             )
          })}

          {/* Embedded Map AI Widget */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-[380px] bg-surface-bright rounded-2xl shadow-[0px_20px_40px_rgba(0,0,0,0.15)] border border-outline-variant/30 flex flex-col overflow-hidden font-inter z-10">
            <div className="px-5 py-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-sm">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-primary text-lg leading-none">AI Agent</h3>
                <span className="text-xs text-on-surface-variant font-medium">Elite Concierge</span>
              </div>
            </div>

            <div className="px-5 pb-2 flex flex-col gap-4">
              <div className="bg-surface-container-lowest p-4 rounded-2xl text-sm text-on-surface leading-relaxed shadow-sm">
                {agentMessage}
              </div>
              {query && (
                <div className="bg-primary text-white p-4 rounded-2xl text-sm leading-relaxed self-end shadow-sm max-w-[85%]">
                  Yes, please.
                </div>
              )}
            </div>

            <div className="p-4 bg-white flex flex-col gap-3 border-t border-outline-variant/20">
               <div className="flex justify-between items-center px-1">
                 {[
                 { Icon: MessageSquare, label: 'Chat', active: true },
                 { Icon: Sparkles, label: 'Insights', active: false },
                 { Icon: Building2, label: 'Listings', active: false },
                 { Icon: Settings, label: 'Settings', active: false },
                 ].map(tab => (
                 <button key={tab.label} className={`flex flex-col items-center justify-center w-16 py-1.5 rounded-lg transition-colors ${tab.active ? 'bg-primary text-white shadow-sm' : 'text-outline hover:text-on-surface hover:bg-surface-container'}`}>
                     <tab.Icon className="w-[18px] h-[18px]" strokeWidth={tab.active ? 2.5 : 2} />
                     <span className="text-[10px] font-medium mt-1">{tab.label}</span>
                 </button>
                 ))}
               </div>
               <button className="w-full py-2.5 rounded-full border border-outline-variant text-sm font-semibold text-primary hover:bg-surface-variant transition-colors">
                 New Search
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}