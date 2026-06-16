'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  // State flags
  const isHome = pathname === '/';
  const isSearchPage = pathname === '/buy' || pathname === '/rent';
  const showSearch = isSearchPage;

  // Dynamic placeholders
  let searchPlaceholder = "Search properties...";
  if (pathname === '/rent') searchPlaceholder = "Beverly Hills Rentals...";
  if (pathname === '/buy') searchPlaceholder = "Beverly Hills, CA...";

  // Background shifts based on page
  const navBackgroundClass = isHome 
    ? 'bg-transparent absolute' 
    : 'bg-white border-b border-outline-variant/30 fixed';

  // Helper for active link styles (Text is always secondary/gray unless active)
  const getLinkClass = (path: string) => {
    const isActive = pathname === path;
    return `transition-colors py-1 font-medium ${
      isActive 
        ? 'text-primary border-b-2 border-primary' 
        : 'text-secondary hover:text-primary'
    }`;
  };

  // Reusable NavLinks component so we can render it in different positions
  const NavLinks = () => (
    <div className="hidden md:flex items-center gap-8 text-sm">
      <Link href="/buy" className={getLinkClass('/buy')}>Buy</Link>
      <Link href="/rent" className={getLinkClass('/rent')}>Rent</Link>
      <Link href="/saved" className={getLinkClass('/saved')}>Saved</Link>
    </div>
  );

  return (
    <nav className={`${navBackgroundClass} top-0 left-0 w-full h-[72px] z-50 flex items-center justify-center font-inter transition-all duration-300`}>
      <div className="w-full max-w-container-max px-margin-mobile md:px-margin-desktop flex items-center justify-between relative">
        
        {/* Left Group: Logo & Search Bar */}
        <div className="flex items-center gap-6 lg:gap-8 relative z-10">
          <Link href="/" className="text-2xl font-bold tracking-tight text-primary shrink-0">
            LuxeEstate AI
          </Link>

          {showSearch && (
            <div className="hidden md:flex items-center bg-surface-container rounded-full px-4 py-2 w-64 lg:w-80 transition-all border border-transparent focus-within:border-primary/30 focus-within:bg-white focus-within:shadow-sm">
              <span className="material-symbols-outlined text-on-surface-variant mr-2 text-[20px]">search</span>
              <input 
                type="text" 
                defaultValue={searchPlaceholder} 
                className="bg-transparent border-none focus:ring-0 text-sm text-on-surface w-full outline-none placeholder:text-on-surface-variant" 
              />
            </div>
          )}
        </div>

        {/* Center Group: Links (Only visible here when there is no search bar) */}
        {!showSearch && (
          <div className="absolute left-1/2 transform -translate-x-1/2 z-0 hidden md:block">
            <NavLinks />
          </div>
        )}

        {/* Right Group: Conditional Links & Profile Icon */}
        <div className="flex items-center gap-8 relative z-10">
          
          {/* If the search bar is taking up the left side, the links move here to the right */}
          {showSearch && <NavLinks />}
          
          <button className="w-10 h-10 flex items-center justify-center rounded-full transition-colors shrink-0 text-primary hover:bg-surface-variant/50">
            <span className="material-symbols-outlined text-[28px]">account_circle</span>
          </button>
        </div>

      </div>
    </nav>
  );
}