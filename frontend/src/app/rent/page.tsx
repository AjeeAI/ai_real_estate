import PropertyCard from "@/components/PropertyCard";

export default function RentPage() {
  const rentalProperties = [
    {
      id: "r1",
      imageUrl: "https://images.unsplash.com/photo-1600607687931-cebf0746e48e?q=80&w=800&auto=format&fit=crop",
      price: "$25,000 / mo",
      address: "1001 High Tower Rd, Beverly Hills, CA 90210",
      beds: 4,
      baths: 4.5,
      sqft: "4,200",
      aiTags: ["Fully Furnished", "Pet Friendly"],
      featured: true
    },
    {
      id: "r2",
      imageUrl: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=800&auto=format&fit=crop",
      price: "$14,500 / mo",
      address: "244 Canyon Drive, Beverly Hills, CA 90210",
      beds: 3,
      baths: 3,
      sqft: "3,100",
      aiTags: ["Short-Term Available", "Utilities Included"]
    },
    {
      id: "r3",
      imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
      price: "$45,000 / mo",
      address: "882 Billionaire Row, Beverly Hills, CA 90210",
      beds: 6,
      baths: 8,
      sqft: "9,500",
      aiTags: ["Private Staff Quarters", "Infinity Pool", "Gated"],
      featured: true
    },
    {
      id: "r4",
      imageUrl: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop",
      price: "$18,000 / mo",
      address: "303 Sunset Blvd, West Hollywood, CA 90069",
      beds: 3,
      baths: 3.5,
      sqft: "2,800",
      aiTags: ["Penthouse", "Concierge Building"]
    }
  ];

  return (
    <div className="h-screen flex flex-col bg-background font-inter">
      {/* Header Spacer for absolute Navbar */}
      {/* Header Spacer for absolute Navbar */}
      <div className="h-[72px] w-full shrink-0 relative z-40 border-b border-outline-variant/30">
         {/* Contextual Search Bar - Absolutely positioned safely between Logo and Nav Links */}
         <div className="absolute left-[200px] lg:left-[240px] top-1/2 transform -translate-y-1/2 hidden md:flex items-center bg-surface-container rounded-full px-4 py-2 w-64 lg:w-80">
            <span className="material-symbols-outlined text-on-surface-variant mr-2 text-lg">search</span>
            <input 
              type="text" 
              defaultValue="Beverly Hills Rentals..." 
              className="bg-transparent border-none focus:ring-0 text-sm text-on-surface w-full outline-none" 
            />
         </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        
        {/* LEFT SIDE: Scrollable Property Grid */}
        <div className="w-full lg:w-[55%] h-full overflow-y-auto p-6 md:p-8 bg-surface-bright">
          
          <div className="flex justify-between items-end mb-8">
            <div>
              <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-2">Luxury Rentals</h1>
              <p className="text-sm text-on-surface-variant font-medium">86 Elite Leases Found</p>
            </div>
            
            <button className="flex items-center gap-2 border border-outline-variant px-4 py-2 rounded-full text-sm font-semibold text-on-surface hover:bg-surface-variant transition-colors bg-white shadow-sm">
              <span className="material-symbols-outlined text-[18px]">tune</span>
              Filters
            </button>
          </div>

          {/* Grid Layout for Cards */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 pb-24">
            {rentalProperties.map(property => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>

        </div>

        {/* RIGHT SIDE: Fixed Interactive Map */}
        <div className="hidden lg:block w-[45%] bg-surface-dim relative border-l border-outline-variant/30">
          
          {/* Map Background Placeholder */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-80"
            style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')", backgroundColor: "#cdd0d2" }}
          ></div>

          {/* Map Pins (Rental Prices) */}
          <div className="absolute top-[40%] left-[25%] bg-primary text-white font-bold px-3 py-1.5 rounded-full shadow-md text-sm cursor-pointer hover:scale-110 transition-transform">
            $25k
          </div>
          <div className="absolute top-[25%] right-[35%] bg-white text-on-surface font-bold px-3 py-1.5 rounded-full shadow-md text-sm cursor-pointer hover:scale-110 transition-transform">
            $45k
          </div>
          <div className="absolute bottom-[35%] right-[20%] bg-white text-on-surface font-bold px-3 py-1.5 rounded-full shadow-md text-sm cursor-pointer hover:scale-110 transition-transform">
            $14.5k
          </div>

          {/* Embedded Map AI Widget (Rental Specific) */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-[380px] bg-surface-bright rounded-2xl shadow-[0px_20px_40px_rgba(0,0,0,0.15)] border border-outline-variant/30 flex flex-col overflow-hidden font-inter z-10">
            {/* Header */}
            <div className="px-5 py-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-xl">real_estate_agent</span>
              </div>
              <div>
                <h3 className="font-bold text-primary text-lg leading-none">AI Leasing Agent</h3>
                <span className="text-xs text-on-surface-variant font-medium">Rental Concierge</span>
              </div>
            </div>

            {/* Chat Content */}
            <div className="px-5 pb-2 flex flex-col gap-4">
              <div className="bg-surface-container-lowest p-4 rounded-2xl text-sm text-on-surface leading-relaxed shadow-sm">
                Welcome to the rental market! Are you looking for a long-term lease, or something fully furnished for a short-term stay?
              </div>
              <div className="bg-primary text-white p-4 rounded-2xl text-sm leading-relaxed self-end shadow-sm max-w-[85%]">
                I need a fully furnished place for 6 months. Must allow dogs.
              </div>
              
              {/* Typing indicator */}
              <div className="bg-surface-container-lowest p-3 rounded-full w-16 flex justify-center gap-1 shadow-sm mb-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="p-4 bg-white flex flex-col gap-3 border-t border-outline-variant/20">
               <div className="flex justify-between items-center px-1">
                  {[
                  { icon: 'chat', label: 'Chat', active: true },
                  { icon: 'pets', label: 'Pet Policies', active: false },
                  { icon: 'chair', label: 'Furnished', active: false },
                  { icon: 'settings', label: 'Settings', active: false },
                  ].map(tab => (
                  <button key={tab.label} className={`flex flex-col items-center justify-center w-16 py-1.5 rounded-lg transition-colors ${tab.active ? 'bg-primary text-white shadow-sm' : 'text-outline hover:text-on-surface hover:bg-surface-container'}`}>
                     <span className="material-symbols-outlined text-[20px]">{tab.icon}</span>
                     <span className="text-[10px] font-medium mt-1">{tab.label}</span>
                  </button>
                  ))}
               </div>
               <button className="w-full py-2.5 rounded-full border border-outline-variant text-sm font-semibold text-primary hover:bg-surface-variant transition-colors">
                  Apply AI Filters
               </button>
            </div>
          </div>

          {/* Map Controls */}
          <div className="absolute right-4 bottom-8 flex flex-col shadow-md rounded-lg overflow-hidden bg-white border border-outline-variant/30 z-0">
             <button className="w-10 h-10 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors border-b border-outline-variant/30">
                <span className="material-symbols-outlined">add</span>
             </button>
             <button className="w-10 h-10 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors">
                <span className="material-symbols-outlined">remove</span>
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}