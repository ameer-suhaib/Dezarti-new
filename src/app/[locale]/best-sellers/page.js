import PerfumeCard from '../../../components/PerfumeCard';
import { perfumes } from '../../../data/perfumes';
import { getDictionary } from '../../../lib/get-dictionary';

export default async function BestSellersPage({ params }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  
  // Filter by isBestSeller
  const bestSellers = perfumes.filter(p => p.isBestSeller);

  return (
    <div className="w-full bg-[#f3efe8] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-stone-400 mb-2">
            {dict.hero.subtitle}
          </p>
          <h1 className="font-serif text-4xl font-light tracking-[0.1em] md:text-5xl uppercase text-black">
            {dict.nav.bestSellers}
          </h1>
          <div className="w-16 h-[1px] bg-black mx-auto mt-6" />
        </div>

        {/* Best Sellers Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-10 lg:gap-12">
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
    </div>
  );
}
