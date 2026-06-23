import { Heart, BedDouble, Bath, Ruler, Sparkles } from 'lucide-react';

// Assuming this is your interface based on your seed data
interface PropertyCardProps {
  id: string;
  imageUrl: string;
  price: string;
  address: string;
  beds: number;
  baths: number;
  sqft: string;
  aiTags?: string[];
  featured?: boolean;
}

export default function PropertyCard({
  imageUrl,
  price,
  address,
  beds,
  baths,
  sqft,
  aiTags = [],
  featured = false,
}: PropertyCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 transition-transform hover:shadow-md group">
      
      {/* Image Container */}
      <div className="relative h-64 w-full">
        {/* Placeholder for actual next/image or img tag */}
        <img 
          src={imageUrl} 
          alt={address} 
          className="w-full h-full object-cover"
        />
        
        {/* Featured Badge */}
        {featured && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary">
            Featured Listing
          </div>
        )}

        {/* Favorite Button (Replaced favorite_border) */}
        <button className="absolute top-4 right-4 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors">
          <Heart className="w-4 h-4" />
        </button>
      </div>

      {/* Content Container */}
      <div className="p-5">
        <h3 className="text-2xl font-bold text-on-surface mb-1">{price}</h3>
        <p className="text-sm text-on-surface-variant mb-4 truncate">{address}</p>

        {/* Stats Row (Replaced bed, shower, square_foot) */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <div className="flex items-center gap-1.5 text-sm text-on-surface border border-outline-variant/50 px-2.5 py-1 rounded-full">
            <BedDouble className="w-4 h-4 text-on-surface-variant" />
            <span className="font-medium">{beds} <span className="text-on-surface-variant font-normal">Bed</span></span>
          </div>
          
          <div className="flex items-center gap-1.5 text-sm text-on-surface border border-outline-variant/50 px-2.5 py-1 rounded-full">
            <Bath className="w-4 h-4 text-on-surface-variant" />
            <span className="font-medium">{baths} <span className="text-on-surface-variant font-normal">Bath</span></span>
          </div>
          
          <div className="flex items-center gap-1.5 text-sm text-on-surface border border-outline-variant/50 px-2.5 py-1 rounded-full">
            <Ruler className="w-4 h-4 text-on-surface-variant" />
            <span className="font-medium">{sqft} <span className="text-on-surface-variant font-normal">sqft</span></span>
          </div>
        </div>

        {/* AI Tags Row (Replaced auto_awesome) */}
        {aiTags && aiTags.length > 0 && (
          <div className="flex items-center gap-4 mt-2">
            {aiTags.map((tag, idx) => (
              <div key={idx} className="flex items-center gap-1 text-xs font-semibold text-primary">
                <Sparkles className="w-3.5 h-3.5" />
                {tag}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}