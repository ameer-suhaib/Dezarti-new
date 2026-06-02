'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function BrandCarousel({ dict, locale }) {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1600&q=80",
      title: dict.hero.title,
      subtitle: dict.hero.subtitle,
      desc: dict.hero.description,
      cta: dict.hero.cta,
      link: `/${locale}/collection`
    },
    {
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1600&q=80",
      title: locale === 'ar' ? "تركيز إكستريت" : "EXTRAIT DE PARFUM",
      subtitle: locale === 'ar' ? "نقاء وثبات لا يضاهى" : "THE HIGHEST CONCENTRATION",
      desc: locale === 'ar' 
        ? "عطورنا مصممة بتركيزات تصل إلى 30% من الزيوت العطرية النقية لضمان ثبات عالي يدوم لأيام."
        : "Crafted at 30% concentration using rare natural absolutes, guaranteeing a legendary scent trail.",
      cta: dict.hero.bestSellers,
      link: `/${locale}/best-sellers`
    },
    {
      image: "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=1600&q=80",
      title: locale === 'ar' ? "معطرات التكييف" : "AMBIENT SCENTING",
      subtitle: locale === 'ar' ? "الارتقاء بالمسكن الفاخر" : "HIGH-FASHION LIVING",
      desc: locale === 'ar'
        ? "مجموعتنا الحصرية لمعطرات التكييف والأماكن تعيد تعريف هوية منزلك الخاصة."
        : "Bring the signature ambiance of international luxury showrooms into your private residence.",
      cta: locale === 'ar' ? "اكتشف معطرات الجو" : "Explore Ambient",
      link: `/${locale}/ambient`
    }
  ];

  // Auto advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative h-[85vh] w-full overflow-hidden bg-black">
      
      {/* Slides */}
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out ${
            idx === activeSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Overlay Darkener */}
          <div className="absolute inset-0 bg-black/45 z-10" />
          
          {/* Background image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.image}
            alt={slide.title}
            className={`h-full w-full object-cover object-center transition-transform duration-[6000ms] ${
              idx === activeSlide ? 'scale-105' : 'scale-100'
            }`}
          />

          {/* Text Content Overlay */}
          <div className="absolute inset-0 z-20 flex items-center">
            <div className="mx-auto w-full max-w-7xl px-6 md:px-12 text-center md:text-start">
              <div className="max-w-2xl text-[#f3efe8]">
                <p className="animate-fade-in text-xs font-semibold tracking-[0.4em] uppercase text-stone-300 mb-3">
                  {slide.subtitle}
                </p>
                <h1 className="animate-fade-in font-serif text-5xl font-extralight tracking-[0.2em] md:text-7xl uppercase mb-6">
                  {slide.title}
                </h1>
                <p className="animate-fade-in text-xs md:text-sm font-light tracking-wide leading-relaxed text-stone-200 mb-10 max-w-md mx-auto md:mx-0">
                  {slide.desc}
                </p>
                <div className="animate-fade-in">
                  <Link
                    href={slide.link}
                    className="inline-block border border-[#f3efe8] bg-transparent px-8 py-3.5 text-xs font-semibold tracking-widest text-[#f3efe8] uppercase hover:bg-[#f3efe8] hover:text-black transition-all duration-300"
                  >
                    {slide.cta}
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      ))}

      {/* Pagination indicators */}
      <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveSlide(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === activeSlide ? 'w-8 bg-[#f3efe8]' : 'w-1.5 bg-stone-500 hover:bg-stone-300'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

    </div>
  );
}
