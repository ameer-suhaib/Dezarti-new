'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const segments = pathname.split('/');
  const currentLocale = segments[1] || 'en';

  const getSwitchPath = (targetLocale) => {
    const newSegments = [...segments];
    newSegments[1] = targetLocale;
    return newSegments.join('/') || `/${targetLocale}`;
  };

  return (
    <div className="flex items-center gap-3 text-xs font-semibold tracking-widest uppercase">
      <Link
        href={getSwitchPath('en')}
        className={`hover:text-black transition-colors duration-300 py-1 ${
          currentLocale === 'en'
            ? 'text-black border-b border-black'
            : 'text-stone-400 hover:border-b hover:border-stone-400'
        }`}
      >
        EN
      </Link>
      <span className="text-stone-300 select-none">|</span>
      <Link
        href={getSwitchPath('ar')}
        className={`hover:text-black transition-colors duration-300 py-1 font-serif text-[11px] ${
          currentLocale === 'ar'
            ? 'text-black border-b border-black'
            : 'text-stone-400 hover:border-b hover:border-stone-400'
        }`}
      >
        العربية
      </Link>
    </div>
  );
}
