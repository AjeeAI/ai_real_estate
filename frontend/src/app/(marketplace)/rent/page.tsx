'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import PropertyCard from "@/components/PropertyCard";
import { Search, SlidersHorizontal, Bot, MessageSquare, PawPrint, Armchair, Settings, Plus, Minus, Loader2 } from "lucide-react";
import { useEffect, useRef } from 'react';

// 1. Import native mapbox-gl instead of the wrapper
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

export default function RentPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q') || "";

  // React refs to hold the map container div and the actual Mapbox instance
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  const { 
    data: properties = [], 
    isLoading, 
    isError 
  } = useQuery({
    queryKey: ['rent_properties', query],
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

  // Initialize and populate the native Mapbox map
  useEffect(() => {
    // Only initialize the map once
    if (!map.current && mapContainer.current) {
      mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "";
      
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/light-v11',
        center: [-118.4004, 34.0736], // Beverly Hills Longitude, Latitude
        zoom: 12.5
      });
    }

    // Add markers once the properties data has loaded
    if (map.current && !isLoading && properties.length > 0) {
      // Clear existing markers (a simple way is to remove elements with the custom class)
      const existingMarkers = document.querySelectorAll('.custom-map-marker');
      existingMarkers.forEach(marker => marker.remove());

      properties.forEach((property: any, index: number) => {
        // Mock coordinates clustered around Beverly Hills
        const mockLng = -118.4004 + (index * 0.008 * (index % 2 === 0 ? 1 : -1));
        const mockLat = 34.0736 + (index * 0.005 * (index % 3 === 0 ? 1 : -1));

        // Create the custom price pin HTML element
        const el = document.createElement('div');
        el.className = 'custom-map-marker bg-white text-on-surface font-bold px-3 py-1.5 rounded-full shadow-md text-sm cursor-pointer hover:scale-110 hover:bg-primary hover:text-white transition-all border border-outline-variant/30';
        el.textContent = property.price.split(' ')[0];

        // Attach the pin to the map
        new mapboxgl.Marker(el)
          .setLngLat([mockLng, mockLat])
          .addTo(map.current!);
      });
    }
  }, [isLoading, properties]);

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const val = e.currentTarget.value;
      router.push(`/rent${val.trim() ? `?q=${encodeURIComponent(val)}` : ''}`);
    }
  };

  const pageTitle = query ? `Rentals matching "${query}"` : "Luxury Rentals";
  const agentMessage = query 
    ? `I'm scanning our available leases for "${query}". Should I filter for properties that are pet friendly?`
    : `Welcome to the rental market! Are you looking for a long-term lease, or something fully furnished for a short-term stay?`;

  return (
    <div className="h-screen flex flex-col bg-background font-inter">
      <div className="h-[72px] w-full shrink-0 relative z-40 border-b border-outline-variant/30">
         <div className="absolute left-[200px] lg:left-[240px] top-1/2 transform -translate-y-1/2 hidden md:flex items-center bg-surface-container rounded-full px-4 py-2 w-64 lg:w-80">
            <Search className="text-on-surface-variant mr-2 w-[18px] h-[18px]" />
            <input 
              type="text" 
              defaultValue={query}
              onKeyDown={handleSearch}
              placeholder="Beverly Hills Rentals..."
              className="bg-transparent border-none focus:ring-0 text-sm text-on-surface w-full outline-none placeholder:text-on-surface-variant" 
            />
         </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        
        {/* LEFT SIDE: Scrollable Property Grid */}
        <div className="w-full lg:w-[55%] h-full overflow-y-auto p-6 md:p-8 bg-surface-bright">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-2">{pageTitle}</h1>
              <p className="text-sm text-on-surface-variant font-medium">
                {isLoading ? "Curating available leases..." : `${properties.length} Elite Leases Found`}
              </p>
            </div>
            
            <button className="flex items-center gap-2 border border-outline-variant px-4 py-2 rounded-full text-sm font-semibold text-on-surface hover:bg-surface-variant transition-colors bg-white shadow-sm">
              <SlidersHorizontal className="w-[16px] h-[16px]" />
              Filters
            </button>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 text-on-surface-variant">
               <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
               <p>Curating premium rentals...</p>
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
                  No rental properties found.
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT SIDE: LIVE MAPBOX INTEGRATION */}
        <div className="hidden lg:block w-[45%] bg-surface-dim relative border-l border-outline-variant/30">
          
          {/* Native Mapbox Container Div */}
          <div ref={mapContainer} style={{ width: '100%', height: '100%' }} />

          {/* Embedded Map AI Widget (Stays floating above the map!) */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-[380px] bg-surface-bright rounded-2xl shadow-[0px_20px_40px_rgba(0,0,0,0.15)] border border-outline-variant/30 flex flex-col overflow-hidden font-inter z-10">
            <div className="px-5 py-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center shadow-sm">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-primary text-lg leading-none">AI Leasing Agent</h3>
                <span className="text-xs text-on-surface-variant font-medium">Rental Concierge</span>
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
              
              <div className="bg-surface-container-lowest p-3 rounded-full w-16 flex justify-center gap-1 shadow-sm mb-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
              </div>
            </div>

            <div className="p-4 bg-white flex flex-col gap-3 border-t border-outline-variant/20">
               <div className="flex justify-between items-center px-1">
                 {[
                 { Icon: MessageSquare, label: 'Chat', active: true },
                 { Icon: PawPrint, label: 'Pet Policies', active: false },
                 { Icon: Armchair, label: 'Furnished', active: false },
                 { Icon: Settings, label: 'Settings', active: false },
                 ].map(tab => (
                 <button key={tab.label} className={`flex flex-col items-center justify-center w-16 py-1.5 rounded-lg transition-colors ${tab.active ? 'bg-primary text-white shadow-sm' : 'text-outline hover:text-on-surface hover:bg-surface-container'}`}>
                     <tab.Icon className="w-[18px] h-[18px]" strokeWidth={tab.active ? 2.5 : 2} />
                     <span className="text-[10px] font-medium mt-1">{tab.label}</span>
                 </button>
                 ))}
               </div>
               <button className="w-full py-2.5 rounded-full border border-outline-variant text-sm font-semibold text-primary hover:bg-surface-variant transition-colors">
                 Apply AI Filters
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}