import Link from 'next/link';
import Image from 'next/image'; // <-- 1. Import Next.js Image
import { Bot } from 'lucide-react'; 

export default function CuratedCollections() {
  return (
    <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      <h2 className="text-3xl font-semibold text-on-surface mb-12 text-center tracking-tight">
        Curated Collections
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
        
        {/* Large Feature (Spans 2 columns) */}
        <Link href="/collections/architectural-wonders" className="md:col-span-2 relative rounded-[16px] overflow-hidden group cursor-pointer shadow-sm hover:shadow-[0px_12px_32px_rgba(0,0,0,0.08)] transition-shadow">
          {/* 2. Replaced inline style with optimized Image component */}
          <Image 
            src="https://res.cloudinary.com/dzt3imk5w/image/upload/f_auto,q_auto/v1781294544/ChatGPT_Image_Jun_12_2026_08_55_39_PM_ayuqvy.png"
            alt="Architectural Wonders"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <div className="bg-surface-bright text-on-surface px-3 py-1 rounded-full inline-block mb-2 text-xs font-semibold">
              New Arrival
            </div>
            <h3 className="text-2xl font-semibold text-white">Architectural Wonders</h3>
          </div>
        </Link>

        {/* Small Feature 1 */}
        <Link href="/collections/urban-retreats" className="relative rounded-[16px] overflow-hidden group cursor-pointer shadow-sm hover:shadow-[0px_12px_32px_rgba(0,0,0,0.08)] transition-shadow">
          <Image 
            src="https://res.cloudinary.com/dzt3imk5w/image/upload/f_auto,q_auto/v1781294821/ChatGPT_Image_Jun_12_2026_09_06_41_PM_wmr61b.png"
            alt="Urban Retreats"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <h3 className="text-2xl font-semibold text-white">Urban Retreats</h3>
          </div>
        </Link>

        {/* Small Feature 2 */}
        <Link href="/collections/coastal-estates" className="relative rounded-[16px] overflow-hidden group cursor-pointer shadow-sm hover:shadow-[0px_12px_32px_rgba(0,0,0,0.08)] transition-shadow">
          <Image 
            src="https://res.cloudinary.com/dzt3imk5w/image/upload/f_auto,q_auto/v1781295104/ChatGPT_Image_Jun_12_2026_09_11_17_PM_zurobq.png"
            alt="Coastal Estates"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <h3 className="text-2xl font-semibold text-white">Coastal Estates</h3>
          </div>
        </Link>

        {/* Promo Feature (Spans 2 columns) */}
        <div className="md:col-span-2 relative rounded-[16px] overflow-hidden group cursor-pointer shadow-sm hover:shadow-[0px_12px_32px_rgba(0,0,0,0.08)] transition-shadow bg-surface-container flex items-center justify-center p-8">
          <div className="text-center max-w-lg flex flex-col items-center">
            <Bot className="text-primary w-10 h-10 mb-4" strokeWidth={1.5} />
            <h3 className="text-2xl font-semibold text-on-surface mb-2">Let AI Find It For You</h3>
            <p className="text-base text-on-surface-variant mb-6 leading-relaxed">
              Our elite digital concierge analyzes thousands of data points to find properties that perfectly match your lifestyle.
            </p>
            <button className="border border-outline text-on-surface px-6 py-2 rounded-full text-sm font-semibold hover:bg-surface-variant transition-colors">
              Start Discovery
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}