'use client';

import Link from 'next/link';

export default function Footer({ dict, locale }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-stone-200 bg-[#f3efe8] py-16 text-black">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-8">
          
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <Link
              href={`/${locale}`}
              className="font-serif text-3xl font-bold tracking-[0.2em] uppercase text-black"
            >
              DEZARTI
            </Link>
            <p className="text-xs leading-relaxed text-stone-500 max-w-xs">
              {dict.hero.description}
            </p>
          </div>

          {/* Directory Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-semibold tracking-widest text-stone-400 uppercase select-none">
              {dict.nav.collections}
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-stone-600">
              <li>
                <Link href={`/${locale}/collection`} className="hover:text-black transition-colors">
                  {dict.catalog.all}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/collection?cat=men`} className="hover:text-black transition-colors">
                  {dict.nav.mens}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/collection?cat=women`} className="hover:text-black transition-colors">
                  {dict.nav.womens}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/collection?cat=unisex`} className="hover:text-black transition-colors">
                  {dict.nav.unisex}
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-semibold tracking-widest text-stone-400 uppercase select-none">
              {dict.nav.home}
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-stone-600">
              <li>
                <Link href={`/${locale}/best-sellers`} className="hover:text-black transition-colors">
                  {dict.nav.bestSellers}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/ambient`} className="hover:text-black transition-colors">
                  {dict.nav.acFragrances}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="hover:text-black transition-colors">
                  {dict.nav.aboutUs}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-black transition-colors">
                  {dict.nav.contactUs}
                </Link>
              </li>
            </ul>
          </div>

          {/* Boutique Details */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-semibold tracking-widest text-stone-400 uppercase select-none">
              {dict.contact.details}
            </h4>
            <p className="text-xs leading-relaxed text-stone-600">
              {dict.contact.address}
            </p>
            <p className="text-xs text-stone-600">
              {dict.contact.phone}
            </p>
            <p className="text-xs text-stone-600">
              {dict.contact.workingHours}
            </p>
          </div>

        </div>

        {/* Sub-footer */}
        <div className="mt-16 flex flex-col gap-4 border-t border-stone-200/80 pt-8 text-center text-[10px] tracking-widest text-stone-400 uppercase md:flex-row md:justify-between md:text-left">
          <p>© {currentYear} DEZARTI PERFUMS. ALL RIGHTS RESERVED.</p>
          <div className="flex justify-center gap-6 md:justify-start">
            <a href="#" className="hover:text-black transition-colors">INSTAGRAM</a>
            <a href="#" className="hover:text-black transition-colors">FACEBOOK</a>
            <a href="#" className="hover:text-black transition-colors">PINTEREST</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
