'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const HERO_STYLISH_GLASSES = [
  {
    src: '/products/wiki-tortoise.jpg',
    alt: 'Amber Tortoise Acetate Frame',
    label: 'Acetate Rx',
    href: '/eyeglasses',
  },
  {
    src: '/products/dj-classic-sun.webp',
    alt: 'Gold Polarized Aviator Sunglasses',
    label: 'Polarized Sun',
    href: '/sunglasses',
    elevated: true,
  },
  {
    src: '/products/fl-eyewear.jpg',
    alt: 'Double-Bridge Gold Titanium Frame',
    label: 'Titanium Edit',
    href: '/shop',
  },
];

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
    subtitle: 'Upload your Rx online & get precision eyewear shipped across India & worldwide.',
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
  const heroGlasses =
    Array.isArray(websiteConfig?.heroGlassCards) && websiteConfig.heroGlassCards.length > 0
      ? websiteConfig.heroGlassCards
      : HERO_STYLISH_GLASSES;
  const primaryCta = websiteConfig?.heroPrimaryCta || 'Shop Now';
  const primaryHref = websiteConfig?.heroPrimaryHref || '/shop';
  const secondaryCta = websiteConfig?.heroSecondaryCta || 'Eyewear Vlog';
  const secondaryHref = websiteConfig?.heroSecondaryHref || '/vlog';
  const wearersLabel = websiteConfig?.heroWearersLabel || 'Verified Wearers';
  const wearersCount = websiteConfig?.heroWearersCount || '+12k';

  const heroVideo = websiteConfig?.heroVideo || {};
  const isVideoMode =
    websiteConfig?.heroMediaMode === 'video' && Boolean(heroVideo?.videoUrl?.trim());
  const videoRef = useRef(null);
  const [videoMuted, setVideoMuted] = useState(heroVideo?.muted !== false);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setVideoMuted(heroVideo?.muted !== false);
  }, [heroVideo?.muted]);

  useEffect(() => {
    if (isPaused || isVideoMode) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, isVideoMode, slides.length]);

  const activeSlideItem = slides[activeSlide] || slides[0];
  const current = isVideoMode
    ? {
        badge: heroVideo.badge || 'Atelier Film 2026',
        title1: heroVideo.title1 || 'Precision Optics',
        title2: heroVideo.title2 || '& Pure Clarity',
        subtitle:
          heroVideo.subtitle ||
          'Japanese titanium & cured Italian acetate crafted in motion.',
      }
    : activeSlideItem;
  const handlePrev = () => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const handleNext = () => setActiveSlide((prev) => (prev + 1) % slides.length);
  const toggleVideoMute = () => {
    const nextMuted = !videoMuted;
    setVideoMuted(nextMuted);
    if (videoRef.current) videoRef.current.muted = nextMuted;
  };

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
        <div className="relative aspect-[4/3] min-h-[250px] w-full overflow-hidden sm:aspect-[16/10] md:aspect-auto md:h-[620px] lg:h-[calc(100vh-112px)] lg:min-h-[580px] lg:max-h-[860px]">
          {/* Responsive Watermark: Deep Forest Green on mobile's bright wall, Cream+Coral on desktop's dark scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 z-20 select-none overflow-hidden md:top-7 md:left-6 lg:top-10 lg:left-10"
          >
            <span className="bg-gradient-to-r from-[#2D493B]/70 via-[#2D493B]/55 to-[#E55A2B]/75 bg-clip-text font-display text-[36px] leading-[0.85] font-bold tracking-tight text-transparent sm:text-[56px] md:from-[#F3EADB]/60 md:via-[#F3EADB]/40 md:to-[#FF7F50]/65 md:text-[11vw] lg:text-[9.5rem]">
              EYZORA
            </span>
          </div>

          {isVideoMode ? (
            <div className="absolute inset-0">
              <video
                ref={videoRef}
                src={heroVideo.videoUrl}
                poster={heroVideo.posterUrl || activeSlideItem?.src}
                autoPlay
                playsInline
                muted={videoMuted}
                loop={heroVideo.loop !== false}
                preload="auto"
                className="h-full w-full object-cover object-center contrast-[1.04] saturate-[1.05]"
              />
              <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[48%] bg-gradient-to-r from-[#16261E]/95 via-[#16261E]/75 to-transparent md:block" />
            </div>
          ) : (
            slides.map((slide, idx) => (
              <div
                key={`${slide.src}-${idx}`}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  idx === activeSlide ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <img
                  src={slide.src}
                  alt={slide.alt || slide.title1}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`h-full w-full object-cover ${slide.imgPosition || 'object-top'} contrast-[1.05] saturate-[1.06]`}
                />
                {/* Deep Forest Green Scrim on Desktop Left Half Only (Right half 100% sharp) */}
                <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[48%] bg-gradient-to-r from-[#16261E]/95 via-[#16261E]/75 to-transparent md:block" />
              </div>
            ))
          )}

          {/* Slide Dots & Controls (Poster Mode) OR Mute Toggle (Video Mode) */}
          {isVideoMode ? (
            <div className="absolute right-3 bottom-3 z-30 md:top-6 md:right-6 md:bottom-auto">
              <button
                type="button"
                onClick={toggleVideoMute}
                aria-label={videoMuted ? 'Unmute hero video' : 'Mute hero video'}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#385747] bg-[#16261E]/90 px-3 py-1.5 text-[11px] font-bold text-[#F3EADB] shadow-md backdrop-blur-sm transition hover:border-[#FF7F50]"
              >
                {videoMuted ? <VolumeX size={14} className="text-[#FF7F50]" /> : <Volume2 size={14} className="text-[#E8C468]" />}
                <span>{videoMuted ? 'Muted' : 'Sound On'}</span>
              </button>
            </div>
          ) : (
            <>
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
            </>
          )}

          {/* Desktop Foreground Layout */}
          <div className="relative z-20 mx-auto hidden h-full max-w-7xl flex-col justify-end px-6 pb-7 md:flex lg:px-10 lg:pb-9">
            <div className="grid items-end gap-6 lg:grid-cols-12">
              <div className="pb-2 lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B] px-3.5 py-1 text-[11px] font-bold tracking-wider text-white shadow-md shadow-[#E55A2B]/35 uppercase">
                  <Sparkles size={12} />{' '}
                  {isVideoMode
                    ? current.badge
                    : activeSlide === 0 && websiteConfig?.heroTagline
                      ? websiteConfig.heroTagline
                      : current.badge}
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
                    href={primaryHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-7 py-3.5 text-xs font-bold text-white shadow-lg shadow-[#E55A2B]/35 transition hover:-translate-y-0.5 hover:bg-[#FF7F50]"
                  >
                    {primaryCta} <ArrowRight size={15} />
                  </Link>
                  <Link
                    href={secondaryHref}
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
                      <span className="text-[#D8CEBC]">{wearersLabel}</span>
                      <strong className="text-[#F3EADB]">{wearersCount}</strong>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 items-stretch gap-3.5">
                  {heroGlasses.map((glass, gIdx) => (
                    <Link
                      key={`${glass.label}-${gIdx}`}
                      href={glass.href || '/shop'}
                      className={`group relative h-[142px] overflow-hidden rounded-2xl border bg-white shadow-2xl transition duration-300 ${
                        glass.elevated
                          ? '-translate-y-2 border-[#D4AF37]/80 hover:-translate-y-3 hover:border-[#FF7F50]'
                          : 'border-[#D4AF37]/50 hover:-translate-y-1 hover:border-[#FF7F50]'
                      }`}
                    >
                      <img
                        src={glass.src}
                        alt={glass.alt}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#121F18]/90 via-[#16261E]/45 to-transparent" />
                      <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-1.5">
                        <span className="truncate font-luxury text-[10px] font-bold tracking-wider text-[#F3EADB] uppercase">
                          {glass.label}
                        </span>
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E55A2B] text-white shadow-xs transition group-hover:bg-[#FF7F50]">
                          <ArrowUpRight size={12} />
                        </span>
                      </div>
                    </Link>
                  ))}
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
                <span className="text-[10px] font-bold text-[#F3EADB]">{wearersCount} Fits</span>
              </div>
            </div>

            <h1 className="font-display text-[28px] leading-[1.06] font-bold tracking-tight text-[#F3EADB]">
              {current.title1} <span className="text-[#FF7F50]">{current.title2}</span>
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-[#D8CEBC]">{current.subtitle}</p>

            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <Link
                href={primaryHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#E55A2B] py-2.5 text-xs font-bold text-white shadow-md shadow-[#E55A2B]/30"
              >
                {primaryCta} <ArrowRight size={13} />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center rounded-full border border-[#F3EADB]/40 bg-[#16261E] py-2.5 text-xs font-bold text-[#F3EADB]"
              >
                {secondaryCta}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {heroGlasses.map((glass, gIdx) => (
              <Link
                key={`mobile-${glass.label}-${gIdx}`}
                href={glass.href || '/shop'}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#D4AF37]/50 bg-white shadow-md"
              >
                <img
                  src={glass.src}
                  alt={glass.alt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#121F18]/92 to-transparent" />
                <span className="absolute inset-x-1.5 bottom-1.5 truncate text-center font-luxury text-[9.5px] font-bold tracking-wider text-[#F3EADB] uppercase">
                  {glass.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
