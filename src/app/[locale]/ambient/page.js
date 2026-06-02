import PerfumeCard from '../../../components/PerfumeCard';
import { perfumes } from '../../../data/perfumes';
import { getDictionary } from '../../../lib/get-dictionary';
import { MessageSquare, Settings, Compass, Sparkles } from 'lucide-react';

export default async function AmbientPage({ params }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const isAr = locale === 'ar';

  // Filter ambient oils
  const ambientPerfumes = perfumes.filter(p => p.collection === 'ambient');

  const systemInquiryUrl = `https://wa.me/97145550192?text=${encodeURIComponent(
    isAr 
      ? "مرحباً دوزارتي، أود الاستفسار عن أنظمة تعطير التكييف للمنازل والفلل وكيفية تركيبها..."
      : "Hello Dezarti, I am writing to inquire about your HVAC and ambient home diffuser system installation..."
  )}`;

  const features = [
    {
      icon: Settings,
      title: isAr ? "تكامل مع أنظمة التكييف" : "HVAC Direct Connect",
      desc: isAr 
        ? "تتصل أجهزتنا المتطورة مباشرة بنظام التكييف المركزي لضمان انتشار متساوٍ ومتواصل للعبير في كافة أرجاء الفيلا أو الشقة."
        : "Our state-of-the-art nebulization scent machines connect directly to your home's central HVAC network for even, global diffusion."
    },
    {
      icon: Compass,
      title: isAr ? "استشارة حسية خاصة" : "Bespoke Olfactory Curation",
      desc: isAr
        ? "يقوم خبراؤنا بزيارة موقعك لتصميم هوية عطرية فريدة تتطابق تماماً مع الديكور الداخلي والمساحة والمزاج العام لبيتك."
        : "Our home fragrance consultants design custom aromatic identities that align with your interior architecture, lighting, and fabrics."
    },
    {
      icon: Sparkles,
      title: isAr ? "زيوت عطرية علاجية نقية" : "Pure Therapeutic Oils",
      desc: isAr
        ? "جميع زيوتنا المعطرة خالية من الكحول ومستخلصة من مواد طبيعية آمنة تماماً للأطفال والحيوانات الأليفة، ومضادة للحساسية."
        : "100% alcohol-free pure essential diffuser blends formulated to meet global safety standards. Safe for children and pets."
    }
  ];

  return (
    <div className="w-full bg-[#f3efe8]">
      
      {/* Editorial Hero Header */}
      <section className="relative bg-stone-900 py-24 md:py-32 text-center text-[#f3efe8]">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        <div className="relative mx-auto max-w-4xl px-6 z-10">
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-stone-400 mb-2">
            {dict.nav.acFragrances}
          </p>
          <h1 className="font-serif text-4xl font-light tracking-[0.1em] md:text-5xl uppercase mb-6">
            {dict.ambient.title}
          </h1>
          <p className="text-sm font-light leading-relaxed text-stone-300 max-w-xl mx-auto mb-10">
            {dict.ambient.description}
          </p>
          <a
            href={systemInquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#f3efe8] px-8 py-3.5 text-xs font-semibold tracking-widest text-[#f3efe8] uppercase hover:bg-[#f3efe8] hover:text-black transition-all duration-300"
          >
            <MessageSquare className="h-4 w-4" />
            {dict.ambient.cta}
          </a>
        </div>
      </section>

      {/* Ambient Features Section */}
      <section className="py-24 bg-white border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          
          <div className="text-center mb-16">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-stone-400 mb-2">
              {isAr ? 'التكنولوجيا والخبرة' : 'THE TECHNOLOGY & EXPERTISE'}
            </p>
            <h2 className="font-serif text-3xl font-light tracking-wide text-black">
              {isAr ? 'عصر جديد لتعطير المساحات' : 'Atmospheric Olfactory Architecture'}
            </h2>
            <div className="w-12 h-[1px] bg-black mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
            {features.map((feat, idx) => {
              const IconComp = feat.icon;
              return (
                <div key={idx} className="flex flex-col items-center text-center p-6 bg-[#f3efe8]/30 border border-stone-100 rounded-sm">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-black text-[#f3efe8]">
                    <IconComp className="h-5 w-5 stroke-[1.5]" />
                  </div>
                  <h3 className="font-serif text-lg font-medium text-black mb-3">{feat.title}</h3>
                  <p className="text-xs leading-relaxed text-stone-500 font-light">{feat.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Ambient Catalog Grid */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          
          <div className="text-center mb-16">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-stone-400 mb-2">
              {isAr ? 'الزيوت المعطرة النقية' : 'DIFFUSER OIL SELECTIONS'}
            </p>
            <h2 className="font-serif text-3xl font-light tracking-wide text-black">
              {isAr ? 'مجموعة المعطرات الفاخرة' : 'The Home Ambient Collection'}
            </h2>
            <div className="w-12 h-[1px] bg-black mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-10 lg:gap-12">
            {ambientPerfumes.map((perfume) => (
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

    </div>
  );
}
