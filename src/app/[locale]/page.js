import Link from 'next/link';
import BrandCarousel from '../../components/BrandCarousel';
import PerfumeCard from '../../components/PerfumeCard';
import { perfumes } from '../../data/perfumes';
import { getDictionary } from '../../lib/get-dictionary';
import { ArrowRight } from 'lucide-react';

export default async function HomePage({ params }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const isAr = locale === 'ar';

  // Get best sellers to showcase
  const bestSellers = perfumes.filter(p => p.isBestSeller).slice(0, 4);

  return (
    <div className="w-full bg-[#f3efe8]">
      {/* Hero Carousel */}
      <BrandCarousel dict={dict} locale={locale} />

      {/* Editorial Narrative Section */}
      <section className="py-24 md:py-32 border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-stone-400 mb-3">
            {dict.narrative.title}
          </p>
          <h2 className="font-serif text-3xl font-light tracking-[0.1em] md:text-5xl uppercase text-black mb-8">
            {dict.narrative.heading}
          </h2>
          
          <div className="w-20 h-[1px] bg-black mx-auto mb-10" />

          <div className="space-y-6 text-sm text-stone-600 leading-relaxed max-w-2xl mx-auto font-light">
            <p>{dict.narrative.paragraph1}</p>
            <p>{dict.narrative.paragraph2}</p>
          </div>

          <div className="mt-12">
            <Link
              href={`/${locale}/about`}
              className="inline-flex items-center gap-2 border-b border-black pb-1.5 text-xs font-semibold tracking-widest text-black uppercase hover:opacity-75 transition-opacity"
            >
              {dict.narrative.discover}
              <ArrowRight className={`h-3 w-3 ${isAr ? 'rotate-180' : ''}`} />
            </Link>
          </div>
        </div>
      </section>

      {/* Best Sellers Showcase */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-xs font-semibold tracking-[0.4em] uppercase text-stone-400 mb-2">
                {dict.hero.subtitle}
              </p>
              <h2 className="font-serif text-3xl font-light tracking-[0.15em] md:text-4xl uppercase text-black">
                {dict.nav.bestSellers}
              </h2>
            </div>
            
            <Link
              href={`/${locale}/collection`}
              className="inline-flex items-center gap-2 border-b border-stone-400 pb-1 text-xs font-semibold tracking-widest text-stone-600 uppercase hover:text-black hover:border-black transition-all"
            >
              {isAr ? 'عرض المجموعة كاملة' : 'View Entire Collection'}
              <ArrowRight className={`h-3 w-3 ${isAr ? 'rotate-180' : ''}`} />
            </Link>
          </div>

          {/* Grid of Best Sellers */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((perfume) => (
              <PerfumeCard 
                key={perfume.id} 
                perfume={perfume} 
                locale={locale} 
                dict={dict} 
              />
            ))}
          </div>

        </div>
      </section>

      {/* Ambient Fragrance Editorial Segment */}
      <section className="relative py-32 bg-stone-900 text-[#f3efe8] overflow-hidden">
        {/* Decorative Background Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        
        <div className="relative mx-auto max-w-4xl px-6 text-center z-10">
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-stone-400 mb-3">
            {dict.nav.acFragrances}
          </p>
          <h2 className="font-serif text-3xl font-light tracking-[0.1em] md:text-5xl uppercase mb-8">
            {dict.ambient.title}
          </h2>
          <p className="text-sm font-light leading-relaxed text-stone-300 max-w-xl mx-auto mb-12">
            {dict.ambient.description}
          </p>
          <Link
            href={`/${locale}/ambient`}
            className="inline-block border border-[#f3efe8] px-10 py-4 text-xs font-semibold tracking-widest text-[#f3efe8] uppercase hover:bg-[#f3efe8] hover:text-black transition-all duration-300"
          >
            {dict.ambient.cta}
          </Link>
        </div>
      </section>
    </div>
  );
}
