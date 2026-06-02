'use client';

import Link from 'next/link';
import { MessageSquare, ArrowUpRight } from 'lucide-react';

export default function PerfumeCard({ perfume, locale, dict }) {
  const isAr = locale === 'ar';
  
  // Custom WhatsApp message for specific perfume
  const phoneNumber = "97145550192";
  const pName = perfume.name[locale];
  const pSize = perfume.size;
  
  const inquiryMessage = isAr 
    ? `مرحباً دوزارتي، أود الاستفسار عن عطر '${pName}' (${pSize === '100 ml' ? '100 مل' : '500 مل'}).`
    : `Hello Dezarti, I would like to inquire about the fragrance '${pName}' (${pSize}).`;

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(inquiryMessage)}`;

  return (
    <div className="group flex flex-col justify-between border border-stone-200/80 bg-white p-4 transition-all duration-300 hover:shadow-lg rounded-sm hover:-translate-y-1">
      <div>
        {/* Image Container with Zoom effect */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-100 mb-5">
          <Link href={`/${locale}/perfume/${perfume.id}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={perfume.image}
              alt={pName}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </Link>
          {perfume.isBestSeller && (
            <span className="absolute top-3 left-3 bg-black text-[#f3efe8] text-[9px] font-semibold tracking-widest px-2.5 py-1 uppercase rounded-xs">
              {dict.nav.bestSellers}
            </span>
          )}
        </div>

        {/* Perfume Metadata */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <p className="text-[10px] font-semibold tracking-widest text-stone-400 uppercase">
            {perfume.collection === 'ambient' ? dict.catalog.ambient : dict.catalog[perfume.collection] || perfume.collection}
          </p>
          <p className="text-[10px] font-semibold tracking-wide text-stone-700 uppercase">
            {perfume.concentration[locale]}
          </p>
        </div>

        <h3 className="font-serif text-lg font-medium tracking-wide text-black mb-1">
          <Link href={`/${locale}/perfume/${perfume.id}`} className="hover:opacity-85">
            {pName}
          </Link>
        </h3>
        
        <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed mb-4">
          {perfume.description[locale]}
        </p>
      </div>

      <div>
        {/* Price & Size */}
        <div className="flex items-center justify-between border-t border-stone-100 py-3 text-xs mb-4">
          <span className="font-light text-stone-500">
            {dict.catalog.size}: {isAr && pSize === '100 ml' ? '100 مل' : isAr && pSize === '500 ml' ? '500 مل' : pSize}
          </span>
          <span className="font-semibold text-black">
            {perfume.price[locale]}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 text-center">
          <Link
            href={`/${locale}/perfume/${perfume.id}`}
            className="flex items-center justify-center gap-1.5 border border-stone-800 bg-transparent py-2.5 text-[10px] font-semibold tracking-widest text-black uppercase hover:bg-stone-50 transition-colors rounded-sm"
          >
            {dict.catalog.viewDetails}
            <ArrowUpRight className="h-3 w-3" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 bg-black py-2.5 text-[10px] font-semibold tracking-widest text-[#f3efe8] uppercase hover:bg-stone-800 transition-colors rounded-sm"
          >
            <MessageSquare className="h-3 w-3" />
            {isAr ? 'واتساب' : 'WhatsApp'}
          </a>
        </div>
      </div>
    </div>
  );
}
