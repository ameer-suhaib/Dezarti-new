import Link from 'next/link';
import { notFound } from 'next/navigation';
import { perfumes } from '../../../../data/perfumes';
import { getDictionary } from '../../../../lib/get-dictionary';
import { MessageSquare, ArrowLeft } from 'lucide-react';

export default async function PerfumeDetailPage({ params }) {
  const { locale, id } = await params;
  const dict = await getDictionary(locale);
  const isAr = locale === 'ar';

  const perfume = perfumes.find(p => p.id === id);

  if (!perfume) {
    notFound();
  }

  const pName = perfume.name[locale];
  const pSize = perfume.size;

  // Custom WhatsApp message for this product
  const phoneNumber = "97145550192";
  const inquiryMessage = isAr 
    ? `مرحباً دوزارتي، أود الاستفسار عن عطر '${pName}' (${pSize === '100 ml' ? '100 مل' : '500 مل'}). هل هو متوفر في صالون العرض؟`
    : `Hello Dezarti, I would like to inquire about the fragrance '${pName}' (${pSize}). Is this currently available at the salon?`;

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(inquiryMessage)}`;

  return (
    <div className="w-full bg-[#f3efe8] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        
        {/* Back Link */}
        <div className="mb-10">
          <Link
            href={`/${locale}/collection`}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-stone-500 hover:text-black uppercase transition-colors"
          >
            <ArrowLeft className={`h-4.5 w-4.5 ${isAr ? 'rotate-180' : ''}`} />
            {isAr ? 'العودة للمجموعة' : 'Back to Collection'}
          </Link>
        </div>

        {/* Product Layout Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          
          {/* Column 1: Image Frame */}
          <div className="lg:col-span-6 bg-white p-4 border border-stone-200/60 rounded-sm">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={perfume.image}
                alt={pName}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Column 2: Details */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Category & Concentration */}
            <div className="flex items-center gap-4 mb-4">
              <span className="text-xs font-bold tracking-widest text-stone-400 uppercase">
                {perfume.collection === 'ambient' ? dict.catalog.ambient : dict.catalog[perfume.collection]}
              </span>
              <span className="text-stone-300">|</span>
              <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                {perfume.concentration[locale]}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-serif text-3xl font-light tracking-wide md:text-5xl text-black mb-6">
              {pName}
            </h1>

            {/* Price & Size Card */}
            <div className="flex items-center justify-between border-y border-stone-200/80 py-4 mb-8">
              <div>
                <p className="text-[10px] tracking-widest text-stone-400 uppercase mb-1">{dict.catalog.size}</p>
                <p className="text-sm font-semibold text-stone-800">
                  {isAr && pSize === '100 ml' ? '100 مل' : isAr && pSize === '500 ml' ? '500 مل' : pSize}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] tracking-widest text-stone-400 uppercase mb-1">{dict.catalog.price}</p>
                <p className="text-lg font-bold text-black">
                  {perfume.price[locale]}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-10">
              <h3 className="text-xs font-bold tracking-widest text-stone-400 uppercase mb-3">
                {isAr ? 'عن العطر' : 'The Fragrance'}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed font-light">
                {perfume.description[locale]}
              </p>
            </div>

            {/* Scent Pyramid (Notes) */}
            <div className="mb-10 bg-white p-6 border border-stone-200/40 rounded-sm">
              <h3 className="text-xs font-bold tracking-widest text-stone-400 uppercase mb-4 pb-2 border-b border-stone-100">
                {isAr ? 'الهرم العطري' : 'Olfactory Pyramid'}
              </h3>
              
              <div className="space-y-4 text-xs">
                {/* Top Notes */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 border-b border-stone-50 pb-3">
                  <span className="font-semibold text-stone-800 uppercase tracking-wider min-w-[120px]">
                    {dict.catalog.topNotes}
                  </span>
                  <span className="text-stone-500 font-light">
                    {perfume.notes.top[locale].join(' • ')}
                  </span>
                </div>
                {/* Heart Notes */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 border-b border-stone-50 pb-3">
                  <span className="font-semibold text-stone-800 uppercase tracking-wider min-w-[120px]">
                    {dict.catalog.heartNotes}
                  </span>
                  <span className="text-stone-500 font-light">
                    {perfume.notes.heart[locale].join(' • ')}
                  </span>
                </div>
                {/* Base Notes */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-1">
                  <span className="font-semibold text-stone-800 uppercase tracking-wider min-w-[120px]">
                    {dict.catalog.baseNotes}
                  </span>
                  <span className="text-stone-500 font-light">
                    {perfume.notes.base[locale].join(' • ')}
                  </span>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-3 bg-black py-4 text-center text-xs font-bold tracking-widest text-[#f3efe8] uppercase hover:bg-stone-800 transition-colors rounded-sm shadow-md"
            >
              <MessageSquare className="h-4 w-4" />
              {dict.catalog.inquire}
            </a>

          </div>
        </div>

      </div>
    </div>
  );
}
export async function generateStaticParams() {
  return perfumes.map((perfume) => ({
    id: perfume.id,
  }));
}
