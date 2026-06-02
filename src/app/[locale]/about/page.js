import { getDictionary } from '../../../lib/get-dictionary';

export default async function AboutPage({ params }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const isAr = locale === 'ar';

  return (
    <div className="w-full bg-[#f3efe8] py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6 md:px-12">
        
        {/* Page Header */}
        <div className="text-center mb-20 md:mb-28">
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-stone-400 mb-2">
            {dict.about.subtitle}
          </p>
          <h1 className="font-serif text-5xl font-light tracking-[0.15em] uppercase text-black">
            {dict.about.title}
          </h1>
          <div className="w-16 h-[1px] bg-black mx-auto mt-6" />
        </div>

        {/* Editorial Section 1: The Vision */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16 items-center mb-24 md:mb-32">
          {/* Text */}
          <div className="md:col-span-6 flex flex-col justify-center order-2 md:order-1">
            <h2 className="font-serif text-2xl font-light tracking-wide text-black mb-6 uppercase pb-3 border-b border-stone-200">
              {dict.about.section1Title}
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed font-light mb-4">
              {dict.about.section1Text}
            </p>
            <p className="text-sm text-stone-600 leading-relaxed font-light">
              {isAr 
                ? "عطورنا تحكي قصصًا خفية—قصصًا عن المغامرات واللحظات الخالدة. نحن نسعى جاهدين لصنع روائح مميزة تبرز في الحاضر وتترسخ في المستقبل."
                : "Our fragrances tell untold stories—stories of journeys, captured moments, and timeless feelings. We strive to craft olfactive signatures that project in the present and echo in the future."}
            </p>
          </div>
          {/* Image */}
          <div className="md:col-span-6 order-1 md:order-2 bg-white p-3 border border-stone-200/50 rounded-sm">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80"
                alt="Olfactory exploration"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Editorial Section 2: The Craftsmanship */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16 items-center">
          {/* Image */}
          <div className="md:col-span-6 bg-white p-3 border border-stone-200/50 rounded-sm">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1615655406736-b37c4fabf923?auto=format&fit=crop&w=800&q=80"
                alt="Aromatic ingredient blend"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
          {/* Text */}
          <div className="md:col-span-6 flex flex-col justify-center">
            <h2 className="font-serif text-2xl font-light tracking-wide text-black mb-6 uppercase pb-3 border-b border-stone-200">
              {dict.about.section2Title}
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed font-light mb-4">
              {dict.about.section2Text}
            </p>
            <p className="text-sm text-stone-600 leading-relaxed font-light">
              {isAr
                ? "بالنسبة لنا، يكمن التميز في التفاصيل. من أغطية الزجاجات المصممة خصيصاً إلى عملية تعتيق الزيوت العطرية التي تمتد لشهور، نلتزم بتقديم الفخامة الحقيقية بأكمل معانيها."
                : "For the house, excellence lies in the minutiae. From the hand-finished caps to the months-long aging process of the oil extracts in our cellars, we make no compromises. This is liquid luxury, bottled."}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
