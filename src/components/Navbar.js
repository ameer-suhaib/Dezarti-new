'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar({ dict, locale }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const pathname = usePathname();

  // Close menus when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
  }, [pathname]);

  // Disable scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home },
    {
      label: dict.nav.collections,
      isDropdown: true,
      items: [
        { href: `/${locale}/collection`, label: dict.catalog.all },
        { href: `/${locale}/collection?cat=men`, label: dict.nav.mens },
        { href: `/${locale}/collection?cat=women`, label: dict.nav.womens },
        { href: `/${locale}/collection?cat=unisex`, label: dict.nav.unisex },
      ]
    },
    { href: `/${locale}/best-sellers`, label: dict.nav.bestSellers },
    { href: `/${locale}/ambient`, label: dict.nav.acFragrances },
    { href: `/${locale}/about`, label: dict.nav.aboutUs },
    { href: `/${locale}/contact`, label: dict.nav.contactUs },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200/60 bg-[#f3efe8]/90 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo - Elegant Serif Typography */}
          <div className="flex-1 lg:flex-none">
            <Link 
              href={`/${locale}`} 
              className="font-serif text-2xl font-bold tracking-[0.2em] text-black hover:opacity-80 transition-opacity"
            >
              DEZARTI
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex lg:gap-8 xl:gap-10">
            {navLinks.map((link, idx) => {
              if (link.isDropdown) {
                return (
                  <div 
                    key={idx} 
                    className="relative group py-2"
                    onMouseEnter={() => setIsDropdownOpen(true)}
                    onMouseLeave={() => setIsDropdownOpen(false)}
                  >
                    <button className="flex items-center gap-1 text-xs font-semibold tracking-widest text-stone-700 hover:text-black uppercase transition-colors focus:outline-none">
                      {link.label}
                      <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />
                    </button>
                    {/* Dropdown Menu with Glassmorphism */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-56 border border-stone-200 bg-white shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col py-2 rounded-sm">
                      {link.items.map((subItem, sIdx) => (
                        <Link
                          key={sIdx}
                          href={subItem.href}
                          className="px-6 py-2.5 text-xs tracking-wider text-stone-600 hover:bg-stone-50 hover:text-black transition-colors"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              const isActive = pathname === link.href;
              return (
                <Link
                  key={idx}
                  href={link.href}
                  className={`py-2 text-xs font-semibold tracking-widest uppercase transition-colors ${
                    isActive 
                      ? 'text-black border-b border-black' 
                      : 'text-stone-700 hover:text-black'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Utilities (Language Switcher) */}
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <LanguageSwitcher />
          </div>

          {/* Mobile Actions: Language switch + Hamburger */}
          <div className="flex items-center gap-6 lg:hidden">
            <LanguageSwitcher />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-stone-800 hover:text-black focus:outline-none"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 stroke-[1.5]" />
              ) : (
                <Menu className="h-6 w-6 stroke-[1.5]" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-x-0 top-20 z-40 h-[calc(100vh-5rem)] w-full bg-white transition-all duration-500 ease-in-out lg:hidden ${
          isMobileMenuOpen 
            ? 'translate-x-0 opacity-100' 
            : 'translate-x-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex h-full flex-col justify-between px-8 py-12">
          <nav className="flex flex-col gap-6 text-center">
            {navLinks.map((link, idx) => {
              if (link.isDropdown) {
                return (
                  <div key={idx} className="flex flex-col gap-3">
                    <span className="text-sm font-semibold tracking-widest text-stone-400 uppercase select-none">
                      {link.label}
                    </span>
                    <div className="flex flex-col gap-3.5 bg-stone-50 py-3 rounded-md">
                      {link.items.map((subItem, sIdx) => (
                        <Link
                          key={sIdx}
                          href={subItem.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="text-xs font-medium tracking-widest text-stone-600 hover:text-black uppercase"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              const isActive = pathname === link.href;
              return (
                <Link
                  key={idx}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-base font-semibold tracking-widest uppercase transition-colors ${
                    isActive ? 'text-black font-bold' : 'text-stone-700 hover:text-black'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Footer brand marker */}
          <div className="text-center">
            <p className="font-serif text-lg font-bold tracking-[0.2em] text-black">
              DEZARTI
            </p>
            <p className="mt-1 text-[10px] tracking-widest text-stone-400 uppercase">
              {dict.nav.tagline}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
