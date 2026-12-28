'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ShieldCheck, ChevronLeft, ChevronRight, Sparkles, Star } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const HERO_SLIDES = [
  {
    src: '/home-images/ifr6lmn12zvjzccoydbk.webp',
    alt: 'Eyzora International Men Atelier Eyewear',
    badge: 'New 2026 Atelier Drop',
    title1: 'Precision Optics',
    title2: '& Pure Clarity',
    subtitle: 'Japanese titanium & cured Italian acetate crafted for effortless everyday vision.',
    imgPosition: 'object-[64%_top] md:object-top',
  },
  {
    src: '/home-images/zwkzsk1cuhkroejq7eev.webp',
    alt: 'Eyzora International Women Eyewear Collection',
    badge: 'Featherlight Titanium',
    title1: 'Sculpted Frames',
    title2: '& Timeless Fit',
    subtitle: 'Custom single-vision, blue-cut, and polarized lenses verified by optometrists.',
    imgPosition: 'object-[64%_top] md:object-top',
  },
  {
    src: '/home-images/xikdzjjmq10pv8clcqju.webp',
    alt: 'Eyzora International Polarized Sunglasses',
    badge: 'Polarized UV400 Edition',
    title1: 'Zero-Glare Sun',
    title2: '& Pure Luxury',
    subtitle: 'High-contrast glare protection available in plano and custom prescription power.',
    imgPosition: 'object-[74%_top] md:object-top',
  },
  {
    src: '/home-images/ldu3ry8uqw4nrchxwjty.webp',
    alt: 'Eyzora International Blue-Cut & Prescription Glasses',
    badge: 'Optician Verified Rx',
    title1: 'Clinical Care',
    title2: '& Digital Comfort',
    subtitle: 'Upload your Rx online or book a complimentary 3D eye exam across India.',
    imgPosition: 'object-[64%_top] md:object-top',
  },
];

const AVATAR_INITIALS = [
  { initials: 'RM', bg: 'bg-[#2D493B] text-[#F3EADB]' },
  { initials: 'SK', bg: 'bg-[#E55A2B] text-white' },
  { initials: 'KA', bg: 'bg-[#2D493B] text-[#F3EADB]' },
  { initials: 'IB', bg: 'bg-[#FF7F50] text-white' },
];

export default function HeroSection() {
  const { websiteConfig } = useStore();
  const slides =
    Array.isArray(websiteConfig?.heroSlides) && websiteConfig.heroSlides.length > 0
      ? websiteConfig.heroSlides
      : HERO_SLIDES;
  const primaryCta = websiteConfig?.heroPrimaryCta || 'Shop Now';
  const secondaryCta = websiteConfig?.heroSecondaryCta || 'Book Eye Exam';

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const current = slides[activeSlide] || slides[0];
  const handlePrev = () => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const handleNext = () => setActiveSlide((prev) => (prev + 1) % slides.length);

  return (
    <section
      id="hero"
      data-section="Hero Banner"
      aria-label="Hero Banner"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full scroll-mt-24 overflow-hidden bg-[#16261E]"
    >
      {/* True Edge-to-Edge Full-Bleed Hero (No Outer Card Frame) */}
      <div className="relative w-full">
        <div className="relative aspect-[16/10] min-h-[235px] w-full overflow-hidden md:aspect-auto md:h-[620px] lg:h-[calc(100vh-112px)] lg:min-h-[580px] lg:max-h-[860px]">
          {/* Responsive Watermark: Deep Forest Green on mobile's bright wall, Cream+Coral on desktop's dark scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 z-20 select-none overflow-hidden md:top-7 md:left-6 lg:top-10 lg:left-10"
          >
            <span className="bg-gradient-to-r from-[#2D493B]/70 via-[#2D493B]/55 to-[#E55A2B]/75 bg-clip-text font-display text-[36px] leading-[0.85] font-bold tracking-tight text-transparent sm:text-[56px] md:from-[#F3EADB]/60 md:via-[#F3EADB]/40 md:to-[#FF7F50]/65 md:text-[11vw] lg:text-[9.5rem]">
              EYZORA
            </span>
          </div>

          {slides.map((slide, idx) => (
            <div
              key={`${slide.src}-${idx}`}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                idx === activeSlide ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt || slide.title1}
                className={`h-full w-full object-cover ${slide.imgPosition || 'object-top'} contrast-[1.05] saturate-[1.06]`}
              />
              {/* Deep Forest Green Scrim on Desktop Left Half Only (Right half 100% sharp) */}
              <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[48%] bg-gradient-to-r from-[#16261E]/95 via-[#16261E]/75 to-transparent md:block" />
            </div>
          ))}

          {/* Mobile Dots + Arrows */}
          <div className="absolute bottom-3 left-3 z-30 flex items-center gap-1.5 rounded-full border border-[#385747] bg-[#16261E]/90 px-2.5 py-1.5 shadow-md md:hidden">
            {slides.map((slide, idx) => (
              <button
                key={`${slide.src}-dot-${idx}`}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeSlide ? 'w-5 bg-[#FF7F50]' : 'w-1.5 bg-[#F3EADB]/35'
                }`}
              />
            ))}
          </div>

          <div className="absolute right-3 bottom-3 z-30 flex items-center gap-1.5 md:top-6 md:right-6 md:bottom-auto">
            <div className="mr-1 hidden items-center gap-1.5 rounded-full border border-[#385747] bg-[#16261E]/90 px-3 py-1.5 shadow-sm backdrop-blur-sm md:flex">
              {slides.map((slide, idx) => (
                <button
                  key={`${slide.src}-dd-${idx}`}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeSlide ? 'w-6 bg-[#FF7F50]' : 'w-2 bg-[#F3EADB]/30 hover:bg-[#F3EADB]/60'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#385747] bg-[#16261E]/90 text-[#F3EADB] shadow-md transition hover:bg-[#2D493B] md:h-9 md:w-9"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#385747] bg-[#16261E]/90 text-[#F3EADB] shadow-md transition hover:bg-[#FF7F50] hover:border-[#FF7F50] hover:text-white md:h-9 md:w-9"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Desktop Foreground Layout */}
          <div className="relative z-20 mx-auto hidden h-full max-w-7xl flex-col justify-end px-6 pb-7 md:flex lg:px-10 lg:pb-9">
            <div className="grid items-end gap-6 lg:grid-cols-12">
              <div className="pb-2 lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B] px-3.5 py-1 text-[11px] font-bold tracking-wider text-white shadow-md shadow-[#E55A2B]/35 uppercase">
                  <Sparkles size={12} /> {activeSlide === 0 && websiteConfig?.heroTagline ? websiteConfig.heroTagline : current.badge}
                </span>

                <h1 className="mt-3 font-display text-4xl leading-[1.02] font-bold tracking-tight text-[#F3EADB] lg:text-6xl">
                  {current.title1}
                  <span className="block text-[#FF7F50]">{current.title2}</span>
                </h1>

                <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#D8CEBC]">
                  {current.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-7 py-3.5 text-xs font-bold text-white shadow-lg shadow-[#E55A2B]/35 transition hover:-translate-y-0.5 hover:bg-[#FF7F50]"
                  >
                    {primaryCta} <ArrowRight size={15} />
                  </Link>
                  <Link
                    href="/eye-exam"
                    className="inline-flex items-center rounded-full border border-[#F3EADB]/45 bg-[#16261E]/85 px-6 py-3.5 text-xs font-bold text-[#F3EADB] backdrop-blur-sm transition hover:border-[#F3EADB] hover:bg-[#2D493B]"
                  >
                    {secondaryCta}
                  </Link>
                </div>
              </div>

              {/* Right Social Proof Pill + 3 Dark Forest & Burnt Coral Bento Cards */}
              <div className="space-y-3 lg:col-span-7">
                <div className="flex justify-end">
                  <div className="inline-flex items-center gap-3 rounded-full border border-[#3B5A49] bg-[#16261E]/95 px-3.5 py-1.5 shadow-xl backdrop-blur-md">
                    <div className="flex -space-x-2">
                      {AVATAR_INITIALS.map((av) => (
                        <span
                          key={av.initials}
                          className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#16261E] text-[10px] font-bold ${av.bg}`}
                        >
                          {av.initials}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5 pr-1 text-xs">
                      <Star size={12} className="fill-[#FF7F50] text-[#FF7F50]" />
                      <span className="text-[#D8CEBC]">Verified Wearers</span>
                      <strong className="text-[#F3EADB]">+12k</strong>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 items-stretch gap-3.5">
                  <Link
                    href="/eyeglasses"
                    className="group flex min-h-[142px] flex-col justify-between rounded-2xl border border-[#3B5A49] bg-[#16261E]/92 p-4 text-[#F3EADB] shadow-xl backdrop-blur-md transition hover:-translate-y-1 hover:border-[#FF7F50]/60"
                  >
                    <div className="flex items-start justify-between">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E55A2B] px-2.5 py-0.5 text-[10px] font-bold text-white">
                        <ShieldCheck size={11} /> Rx Ready
                      </span>
                      <ArrowUpRight size={16} className="text-[#FF7F50] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="mt-5 text-xs leading-snug font-semibold text-[#F3EADB]">
                      Optician-verified Rx &amp; free 1.60 thin lenses.
                    </p>
                  </Link>

                  <Link
                    href="/blue-cut"
                    className="group flex min-h-[142px] -translate-y-2 flex-col justify-between rounded-2xl border border-[#FF7F50]/50 bg-[#2D493B]/95 p-4 text-[#F3EADB] shadow-2xl backdrop-blur-md transition hover:-translate-y-3 hover:border-[#FF7F50]"
                  >
                    <div className="flex items-start justify-between">
                      <span className="h-10 w-10 rounded-full bg-gradient-to-br from-[#FF7F50] via-[#E55A2B] to-[#C24016] shadow-lg shadow-[#E55A2B]/50 ring-4 ring-[#FF7F50]/20" />
                      <ArrowUpRight size={16} className="text-[#FF7F50]" />
                    </div>
                    <div className="mt-3">
                      <p className="text-xs font-bold text-[#F3EADB]">Blue-Cut &amp; UV400</p>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#D8CEBC]">
                        Filters 420nm digital strain &amp; glare cleanly.
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/checkout"
                    className="group flex min-h-[142px] flex-col justify-between rounded-2xl border border-[#3B5A49] bg-[#16261E]/92 p-4 text-[#F3EADB] shadow-xl backdrop-blur-md transition hover:-translate-y-1 hover:border-[#FF7F50]/60"
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-display text-4xl leading-none font-bold text-[#FF7F50]">20%</span>
                      <ArrowUpRight size={16} className="text-[#FF7F50] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="mt-4 text-[11px] leading-snug text-[#D8CEBC]">
                      Off with <strong className="text-[#F3EADB]">EYZORA20</strong> &amp; Cash on Delivery across India.
                    </p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Full-Width Mobile Content Below Edge-to-Edge Photo */}
        <div className="space-y-4 bg-[#16261E] px-4 py-5 md:hidden">
          <div>
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E55A2B] px-2.5 py-0.5 text-[10px] font-bold text-white uppercase">
                <Sparkles size={10} /> {current.badge}
              </span>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#385747] bg-[#16261E] px-2.5 py-0.5">
                <Star size={11} className="fill-[#FF7F50] text-[#FF7F50]" />
                <span className="text-[10px] font-bold text-[#F3EADB]">+12k Fits</span>
              </div>
            </div>

            <h1 className="font-display text-[28px] leading-[1.06] font-bold tracking-tight text-[#F3EADB]">
              {current.title1} <span className="text-[#FF7F50]">{current.title2}</span>
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-[#D8CEBC]">{current.subtitle}</p>

            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#E55A2B] py-2.5 text-xs font-bold text-white shadow-md shadow-[#E55A2B]/30"
              >
                {primaryCta} <ArrowRight size={13} />
              </Link>
              <Link
                href="/eye-exam"
                className="inline-flex items-center justify-center rounded-full border border-[#F3EADB]/40 bg-[#16261E] py-2.5 text-xs font-bold text-[#F3EADB]"
              >
                {secondaryCta}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <Link
              href="/eyeglasses"
              className="flex min-h-[116px] flex-col justify-between rounded-2xl border border-[#385747] bg-[#16261E] p-3.5 text-[#F3EADB] shadow-md"
            >
              <div className="flex items-start justify-between">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E55A2B] px-2 py-0.5 text-[9px] font-bold text-white">
                  <ShieldCheck size={10} /> Rx Ready
                </span>
                <ArrowUpRight size={14} className="text-[#FF7F50]" />
              </div>
              <p className="text-[11px] leading-snug font-semibold">
                Optician-verified Rx &amp; free 1.60 thin lenses.
              </p>
            </Link>

            <Link
              href="/blue-cut"
              className="flex min-h-[116px] flex-col justify-between rounded-2xl border border-[#FF7F50]/45 bg-[#2D493B] p-3.5 text-[#F3EADB] shadow-md"
            >
              <div className="flex items-start justify-between">
                <span className="h-7 w-7 rounded-full bg-gradient-to-br from-[#FF7F50] to-[#C24016] shadow-md shadow-[#E55A2B]/40" />
                <ArrowUpRight size={14} className="text-[#FF7F50]" />
              </div>
              <div>
                <p className="text-[11px] font-bold">Blue-Cut &amp; UV400</p>
                <p className="mt-0.5 text-[10px] leading-tight text-[#D8CEBC]">420nm digital strain shield</p>
              </div>
            </Link>

            <Link
              href="/checkout"
              className="col-span-2 flex items-center justify-between rounded-2xl border border-[#385747] bg-[#16261E] px-4 py-3 text-[#F3EADB] shadow-md"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-display text-2xl font-bold text-[#FF7F50]">20%</span>
                <span className="text-[11px] text-[#D8CEBC]">
                  Off with <strong className="text-[#F3EADB]">EYZORA20</strong> · Cash on Delivery
                </span>
              </div>
              <ArrowUpRight size={15} className="shrink-0 text-[#FF7F50]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
