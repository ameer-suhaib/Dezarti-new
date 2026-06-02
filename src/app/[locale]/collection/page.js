import Link from 'next/link';
import PerfumeCard from '../../../components/PerfumeCard';
import { perfumes } from '../../../data/perfumes';
import { getDictionary } from '../../../lib/get-dictionary';

export default async function CollectionPage({ params, searchParams }) {
  const { locale } = await params;
  const resolvedSearchParams = await searchParams;
  const dict = await getDictionary(locale);
  const activeCategory = resolvedSearchParams?.cat || 'all';

  // Filter perfumes based on active category
  const filteredPerfumes = activeCategory === 'all'
    ? perfumes.filter(p => p.collection !== 'ambient') // Keep ambient fragrances in their dedicated section by default
    : perfumes.filter(p => p.collection === activeCategory);

  const categories = [
    { id: 'all', label: dict.catalog.all, href: `/${locale}/collection` },
    { id: 'men', label: dict.nav.mens, href: `/${locale}/collection?cat=men` },
    { id: 'women', label: dict.nav.womens, href: `/${locale}/collection?cat=women` },
    { id: 'unisex', label: dict.nav.unisex, href: `/${locale}/collection?cat=unisex` }
  ];

  return (
    <div className="w-full bg-[#f3efe8] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-stone-400 mb-2">
            {dict.catalog.subtitle}
          </p>
          <h1 className="font-serif text-4xl font-light tracking-[0.1em] md:text-5xl uppercase text-black">
            {dict.catalog.title}
          </h1>
          <div className="w-16 h-[1px] bg-black mx-auto mt-6" />
        </div>

        {/* Filter Navigation Bar */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 mb-16 border-b border-stone-200 pb-6 text-xs font-semibold tracking-widest uppercase">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <Link
                key={cat.id}
                href={cat.href}
                className={`transition-colors duration-300 py-1.5 ${
                  isActive 
                    ? 'text-black border-b border-black font-bold' 
                    : 'text-stone-500 hover:text-black'
                }`}
              >
                {cat.label}
              </Link>
            );
          })}
        </div>

        {/* Products Grid */}
        {filteredPerfumes.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 md:gap-10 lg:gap-12">
            {filteredPerfumes.map((perfume) => (
              <PerfumeCard
                key={perfume.id}
                perfume={perfume}
                locale={locale}
                dict={dict}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-stone-300 rounded-sm bg-white/50">
            <p className="text-sm text-stone-500 tracking-wider">
              {dict.catalog.noProducts}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
