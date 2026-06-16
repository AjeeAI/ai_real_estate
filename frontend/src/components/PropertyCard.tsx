import Image from 'next/image';

interface PropertyProps {
  id: string;
  imageUrl: string;
  price: string;
  address: string;
  beds: number;
  baths: number;
  sqft: string;
  aiTags: string[];
  featured?: boolean;
}

export default function PropertyCard({ id, imageUrl, price, address, beds, baths, sqft, aiTags, featured }: PropertyProps) {
  return (
    <div className="group block w-full rounded-2xl overflow-hidden bg-surface-lowest border border-outline-variant/30 hover:shadow-[0px_12px_32px_rgba(0,0,0,0.08)] transition-all duration-300 cursor-pointer flex flex-col">
      
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden shrink-0">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url('${imageUrl}')` }}
        ></div>
        
        {/* Top Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {featured && (
            <span className="bg-white text-on-surface px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
              Featured Listing
            </span>
          )}
        </div>
        
        {/* Favorite Button */}
        <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-on-surface hover:bg-white hover:text-error transition-colors shadow-sm">
          <span className="material-symbols-outlined text-[20px]">favorite_border</span>
        </button>
      </div>

      {/* Content Container */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-on-surface mb-2 tracking-tight">{price}</h3>
        <p className="text-sm text-on-surface-variant mb-4 line-clamp-2">{address}</p>
        
        {/* Specs Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          <div className="flex items-center gap-1 border border-outline-variant/50 rounded-full px-3 py-1 text-xs font-medium text-on-surface-variant">
            <span className="material-symbols-outlined text-[16px]">bed</span> {beds} Bed
          </div>
          <div className="flex items-center gap-1 border border-outline-variant/50 rounded-full px-3 py-1 text-xs font-medium text-on-surface-variant">
            <span className="material-symbols-outlined text-[16px]">shower</span> {baths} Bath
          </div>
          <div className="flex items-center gap-1 border border-outline-variant/50 rounded-full px-3 py-1 text-xs font-medium text-on-surface-variant">
            <span className="material-symbols-outlined text-[16px]">square_foot</span> {sqft} sqft
          </div>
        </div>

        {/* AI Tags - Pushed to bottom */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {aiTags.map(tag => (
            <span key={tag} className="bg-primary-fixed text-on-primary-fixed-variant px-3 py-1 rounded-sm text-xs font-medium flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}