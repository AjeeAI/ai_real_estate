import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full py-12 bg-surface-container-lowest border-t border-outline-variant flex flex-col md:flex-row justify-between items-center px-margin-desktop max-w-container-max mx-auto mt-auto">
      <div className="text-xl font-semibold text-on-surface mb-6 md:mb-0">
        LuxeEstate AI
      </div>
      
      <nav className="flex flex-wrap justify-center gap-6 mb-6 md:mb-0">
        {['Privacy', 'Terms', 'Contact', 'About'].map((item) => (
          <Link 
            key={item} 
            href={`/${item.toLowerCase()}`} 
            className="text-xs font-medium text-secondary hover:text-primary transition-colors"
          >
            {item}
          </Link>
        ))}
      </nav>
      
      <div className="text-xs font-medium text-secondary">
        © {new Date().getFullYear()} LuxeEstate AI. All rights reserved.
      </div>
    </footer>
  );
}