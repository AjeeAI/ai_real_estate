'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, UserCircle, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const [user, setUser] = useState<any>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);
      setIsAuthLoading(false);
    };

    checkSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  // State flags
  const isHome = pathname === '/';
  const isSearchPage = pathname === '/buy' || pathname === '/rent';
  const showSearch = isSearchPage;
  
  // NEW: Detect if we are in the auth funnel
  const isAuthPage = pathname === '/login' || pathname === '/signup'; 

  let searchPlaceholder = "Search properties...";
  if (pathname === '/rent') searchPlaceholder = "Beverly Hills Rentals...";
  if (pathname === '/buy') searchPlaceholder = "Beverly Hills, CA...";

  const navBackgroundClass = isHome 
    ? 'bg-transparent absolute' 
    : 'bg-white border-b border-outline-variant/30 fixed';

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const query = e.currentTarget.value;
      if (query.trim()) {
        router.push(`/buy?q=${encodeURIComponent(query)}`);
      }
    }
  };

  const getLinkClass = (path: string) => {
    const isActive = pathname === path;
    return `transition-colors py-1 font-medium ${
      isActive 
        ? 'text-primary border-b-2 border-primary' 
        : 'text-secondary hover:text-primary'
    }`;
  };

  const NavLinks = () => (
    <div className="hidden md:flex items-center gap-8 text-sm">
      <Link href="/buy" className={getLinkClass('/buy')}>Buy</Link>
      <Link href="/rent" className={getLinkClass('/rent')}>Rent</Link>
      {user && <Link href="/saved" className={getLinkClass('/saved')}>Saved</Link>}
    </div>
  );

  // ----------------------------------------------------------------------
  // EARLY RETURN: Minimal Navbar for the Auth Funnel
  // ----------------------------------------------------------------------
  if (isAuthPage) {
    return (
      <nav className="absolute top-0 left-0 w-full h-[72px] z-50 flex items-center justify-center font-inter bg-transparent">
        <div className="w-full max-w-container-max px-margin-mobile md:px-margin-desktop flex items-center">
          <Link href="/" className="text-2xl font-bold tracking-tight text-primary">
            LuxeEstate AI
          </Link>
        </div>
      </nav>
    );
  }

  // ----------------------------------------------------------------------
  // STANDARD RETURN: Full Navbar for the rest of the app
  // ----------------------------------------------------------------------
  return (
    <nav className={`${navBackgroundClass} top-0 left-0 w-full h-[72px] z-50 flex items-center justify-center font-inter transition-all duration-300`}>
      <div className="w-full max-w-container-max px-margin-mobile md:px-margin-desktop flex items-center justify-between relative">
        
        <div className="flex items-center gap-6 lg:gap-8 relative z-10">
          <Link href="/" className="text-2xl font-bold tracking-tight text-primary shrink-0">
            LuxeEstate AI
          </Link>

          {showSearch && (
            <div className="hidden md:flex items-center bg-surface-container rounded-full px-4 py-2 w-64 lg:w-80 transition-all border border-transparent focus-within:border-primary/30 focus-within:bg-white focus-within:shadow-sm">
              <Search className="text-on-surface-variant mr-2 w-5 h-5 shrink-0" />
              <input 
                type="text" 
                placeholder={searchPlaceholder} 
                onKeyDown={handleSearch}
                className="bg-transparent border-none focus:ring-0 text-sm text-on-surface w-full outline-none placeholder:text-on-surface-variant" 
              />
            </div>
          )}
        </div>

        {!showSearch && (
          <div className="absolute left-1/2 transform -translate-x-1/2 z-0 hidden md:block">
            <NavLinks />
          </div>
        )}

        <div className="flex items-center gap-6 relative z-10">
          {showSearch && <NavLinks />}
          
          {!isAuthLoading && (
            user ? (
              <div className="flex items-center gap-4 border-l border-outline-variant/30 pl-6 ml-2">
                <button 
                  onClick={handleSignOut}
                  className="hidden md:flex items-center gap-2 text-sm font-semibold text-on-surface-variant hover:text-red-500 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
                <Link href="/dashboard" className="w-10 h-10 flex items-center justify-center rounded-full transition-colors shrink-0 text-primary hover:bg-primary-container">
                  <UserCircle className="w-7 h-7" strokeWidth={1.5} />
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link 
                  href="/login" 
                  className="hidden md:block text-sm font-semibold text-secondary hover:text-primary transition-colors"
                >
                  Sign In
                </Link>
                <Link 
                  href="/login" 
                  className="bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity shadow-sm"
                >
                  Get Started
                </Link>
              </div>
            )
          )}
        </div>

      </div>
    </nav>
  );
}