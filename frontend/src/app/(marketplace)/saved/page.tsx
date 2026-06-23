import PropertyCard from "@/components/PropertyCard";
import { Sparkles, BellRing, Heart } from "lucide-react"; // <-- 1. Import Lucide icons

export default function SavedPage() {
  // A mix of Buy and Rent properties to simulate a user's saved list
  const savedProperties = [
    {
      id: "1",
      imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
      price: "$12,500,000",
      address: "1234 Trousdale Estates, Beverly Hills, CA",
      beds: 5,
      baths: 7,
      sqft: "8,500",
      aiTags: ["Panoramic Views", "Smart Home"],
      featured: true
    },
    {
      id: "r3",
      imageUrl: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop",
      price: "$45,000 / mo",
      address: "882 Billionaire Row, Beverly Hills, CA",
      beds: 6,
      baths: 8,
      sqft: "9,500",
      aiTags: ["Private Staff Quarters", "Infinity Pool"]
    },
    {
      id: "2",
      imageUrl: "https://images.unsplash.com/photo-1600607687931-cebf0746e48e?q=80&w=800&auto=format&fit=crop",
      price: "$8,950,000",
      address: "889 Benedict Canyon Dr, Beverly Hills, CA",
      beds: 6,
      baths: 5.5,
      sqft: "7,200",
      aiTags: ["Quiet Neighborhood", "Historic Charm"]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-inter">
      {/* Header Spacer for absolute Navbar */}
      <div className="h-[72px] w-full bg-white shrink-0 border-b border-outline-variant/30 flex items-center px-6 z-40">
      </div>

      <main className="flex-1 max-w-container-max mx-auto w-full px-margin-mobile md:px-margin-desktop py-12">
        
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-on-surface tracking-tight mb-2">Saved Properties</h1>
          <p className="text-on-surface-variant font-medium">Your curated collection of premium real estate.</p>
        </div>

        {/* AI Portfolio Insights Banner */}
        <div className="bg-surface-bright border border-outline-variant/40 rounded-2xl p-6 shadow-sm mb-12 flex flex-col md:flex-row gap-6 items-start relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
          
          <div className="w-12 h-12 rounded-full bg-primary-container text-primary flex items-center justify-center shrink-0 shadow-inner relative z-10">
            {/* 2. Replaced auto_awesome */}
            <Sparkles className="w-6 h-6" />
          </div>
          
          <div className="relative z-10 flex-1">
            <h3 className="text-lg font-bold text-on-surface mb-2">Portfolio Insights</h3>
            <p className="text-on-surface-variant leading-relaxed text-sm md:text-base">
              Based on your saved properties, you have a strong preference for <strong>contemporary architecture</strong> in the <strong>Beverly Hills</strong> area. Your average saved purchase price is <strong>$10.7M</strong>. I am currently monitoring off-market databases for matching properties and will notify you when one becomes available.
            </p>
          </div>

          <div className="relative z-10 shrink-0 self-start md:self-center">
            <button className="bg-primary text-white text-sm font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity shadow-sm flex items-center gap-2">
              {/* 3. Replaced notifications_active */}
              <BellRing className="w-[18px] h-[18px]" />
              Alert Me
            </button>
          </div>
        </div>

        {/* Filters / Tabs */}
        <div className="flex items-center gap-2 border-b border-outline-variant/30 mb-8 pb-4">
          <button className="px-4 py-2 bg-on-surface text-background rounded-full text-sm font-semibold transition-colors">
            All ({savedProperties.length})
          </button>
          <button className="px-4 py-2 text-on-surface-variant hover:bg-surface-variant/50 rounded-full text-sm font-semibold transition-colors">
            Buy (2)
          </button>
          <button className="px-4 py-2 text-on-surface-variant hover:bg-surface-variant/50 rounded-full text-sm font-semibold transition-colors">
            Rent (1)
          </button>
        </div>

        {/* Grid Layout for Cards */}
        {savedProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {savedProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="py-24 flex flex-col items-center justify-center text-center bg-surface-bright rounded-2xl border border-outline-variant/30 border-dashed">
            {/* 4. Replaced favorite_border */}
            <Heart className="w-16 h-16 text-outline-variant mb-4" strokeWidth={1.5} />
            <h3 className="text-xl font-bold text-on-surface mb-2">No saved properties yet</h3>
            <p className="text-on-surface-variant max-w-md">Browse our collection of luxury homes and click the heart icon to save your favorites here.</p>
          </div>
        )}

      </main>
    </div>
  );
}