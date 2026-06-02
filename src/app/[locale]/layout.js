import { Cormorant_Garamond, Amiri, Inter } from "next/font/google";
import "../globals.css";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WhatsappWidget from "../../components/WhatsappWidget";
import { getDictionary } from "../../lib/get-dictionary";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif-en",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"]
});

const amiri = Amiri({
  variable: "--font-serif-ar",
  subsets: ["arabic"],
  weight: ["400", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"]
});

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return {
    title: isAr ? "دوزارتي | عطور الهوت كوتور الفاخرة" : "Dezarti | Premium Luxury Perfumes",
    description: isAr 
      ? "تصفح مجموعة دوزارتي الحصرية من العطور الفاخرة ومعطرات التكييف الراقية المصممة للنخبة." 
      : "Explore Dezarti's exclusive collection of premium luxury perfumes and ambient AC fragrances.",
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <html 
      lang={locale} 
      dir={dir} 
      className={`${cormorant.variable} ${amiri.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f3efe8] text-black font-sans selection:bg-black selection:text-white">
        <Navbar dict={dict} locale={locale} />
        <main className="flex-grow flex flex-col">{children}</main>
        <WhatsappWidget dict={dict} locale={locale} />
        <Footer dict={dict} locale={locale} />
      </body>
    </html>
  );
}
export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}
