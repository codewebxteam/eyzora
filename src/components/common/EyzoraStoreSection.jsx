'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  ArrowRight,
  Glasses,
  Sparkles,
  Store,
  PlayCircle,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import SectionRefTag from '../home/SectionRefTag';

const STORE_GALLERY = [
  {
    id: 'store-exterior',
    src: '/home-images/store/store-1-exterior.jpg',
    tag: 'Exterior View · Flagship',
    title: 'Eyzora Flagship Storefront',
    caption: 'Illuminated emerald & brushed-gold Eyzora facade welcoming visitors off the street.',
  },
  {
    id: 'store-interior',
    src: '/home-images/store/store-2-interior.jpg',
    tag: 'Interior View · Gallery',
    title: 'Golden-Lit Eyewear Walls',
    caption: 'Architectural backlit display walls showcasing 140+ titanium and acetate silhouettes.',
  },
  {
    id: 'store-branding',
    src: '/home-images/store/store-3-branding.jpg',
    tag: 'Signature Branding · Craft',
    title: 'The Eyzora Velvet Showcase',
    caption: 'Hand-selected optical trays presented beneath the iconic brushed-gold Eyzora emblem.',
  },
  {
    id: 'store-shopping',
    src: '/home-images/store/store-4-shopping.jpg',
    tag: 'In-Store Shopping',
    title: 'Personal Frame Selection',
    caption: 'Try frames comfortably at floor-to-ceiling mirrors with dedicated optician styling.',
  },
  {
    id: 'store-lounge',
    src: '/home-images/store/store-5-lounge.jpg',
    tag: 'Boutique Lounge',
    title: 'Fitting & Frame Lounge',
    caption: 'Precision nose-pad tuning, lens consultation, and signature leather-case packaging.',
  },
];

const STORE_HIGHLIGHTS = [
  { num: '01', title: '140+ Live Frames', text: 'Try acetate, titanium & sun drops' },
  { num: '02', title: 'Branded Experience', text: 'Custom fitting & hinge tuning' },
  { num: '03', title: 'India & Global', text: 'In-store pickup & worldwide ship' },
];

export default function EyzoraStoreSection({ showSectionTag = true }) {
  const { websiteConfig } = useStore();
  const [activeIdx, setActiveIdx] = useState(0);

  const gallery =
    Array.isArray(websiteConfig?.storeGallery) && websiteConfig.storeGallery.length > 0
      ? websiteConfig.storeGallery
      : STORE_GALLERY;

  const total = gallery.length;
  const safeIdx = activeIdx % total;
  const current = gallery[safeIdx] || gallery[0];

  const handlePrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIdx((prev) => (prev + 1) % total);

  const storeEyebrow = websiteConfig?.storeEyebrow || 'Visit Our Flagship Boutique';
  const storeTitle = websiteConfig?.storeTitle || 'Experience the';
  const storeAccent = websiteConfig?.storeAccent || 'Eyzora Store';
  const storeSubtitle =
    websiteConfig?.storeSubtitle ||
    'Step inside our branded emerald-and-gold eyewear store — browse titanium frames, test styles in person, or shop online globally.';
  const storeNotice =
    websiteConfig?.storeNotice || 'Flagship Studio: Rudrapur, Deoria, Uttar Pradesh';
  const storeHoursText =
    websiteConfig?.storeHoursText || 'Mon–Sun: 10 AM – 8 PM · Online frames ship across India & worldwide';
  const storeLocationBadge = websiteConfig?.storeLocationBadge || 'Eyzora Flagship Store';
  const storeCtaPrimaryLabel = websiteConfig?.storeCtaPrimaryLabel || 'Browse Store Collection';
  const storeCtaSecondaryLabel = websiteConfig?.storeCtaSecondaryLabel || 'Watch Store & Style Vlog';
  const highlights =
    Array.isArray(websiteConfig?.storeHighlights) && websiteConfig.storeHighlights.length > 0
      ? websiteConfig.storeHighlights
      : STORE_HIGHLIGHTS;

  return (
    <section
      id="eyzora-store"
      data-section="Eyzora Store"
      aria-label="Eyzora Flagship Optical Store"
      className="relative scroll-mt-28 overflow-hidden bg-[#16261E] py-12 sm:scroll-mt-36 sm:py-16"
    >
      <div className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-[#D4AF37]/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showSectionTag && <SectionRefTag num="18" label="Eyzora Store" sectionId="eyzora-store" />}

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Interactive 5-Photo Branded Store Slider (Arrows + Thumbnails) */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/55 bg-[#121F18] shadow-2xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={current.src}
                  alt={current.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-all duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1712]/90 via-transparent to-[#0D1712]/25" />

                {/* Top Tag & Slide Counter */}
                <div className="absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/55 bg-[#16261E]/90 px-3 py-1 font-luxury text-[9.5px] font-bold tracking-wider text-[#E8C468] uppercase shadow-md backdrop-blur-sm sm:text-[10px]">
                    <Store size={12} className="text-[#FF7F50]" /> {current.tag}
                  </span>

                  <span className="rounded-full border border-[#D4AF37]/45 bg-[#16261E]/85 px-2.5 py-1 font-mono text-[10px] font-bold text-[#F3EADB] backdrop-blur-sm">
                    0{safeIdx + 1} / 0{total}
                  </span>
                </div>

                {/* Highlighted Left / Right Arrow Buttons */}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous store photo"
                  className="absolute top-1/2 left-2.5 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFF3D1]/80 bg-[#16261E]/90 text-[#E8C468] shadow-lg backdrop-blur-sm transition hover:scale-105 hover:border-[#E55A2B] hover:bg-[#E55A2B] hover:text-white sm:left-3.5 sm:h-11 sm:w-11"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next store photo"
                  className="absolute top-1/2 right-2.5 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFF3D1] bg-gradient-to-br from-[#FAF6EE] to-[#D4AF37] text-[#16261E] shadow-lg transition hover:scale-105 hover:from-[#E55A2B] hover:to-[#FF7F50] hover:text-white sm:right-3.5 sm:h-11 sm:w-11"
                >
                  <ChevronRight size={18} />
                </button>

                {/* Bottom Caption */}
                <div className="pointer-events-none absolute inset-x-4 bottom-3.5 z-20 sm:inset-x-5 sm:bottom-4">
                  <h3 className="font-display text-lg font-semibold text-[#F3EADB] sm:text-2xl">
                    {current.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-[11px] text-[#D8CEBC] sm:text-xs">
                    {current.caption}
                  </p>
                </div>
              </div>
            </div>

            {/* 5 Clickable Store Thumbnail Strip */}
            <div className="mt-3 grid grid-cols-5 gap-2 sm:gap-2.5">
              {gallery.map((item, idx) => {
                const selected = idx === safeIdx;
                return (
                  <button
                    key={item.id || idx}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`View ${item.title}`}
                    className={`group relative aspect-[4/3] overflow-hidden rounded-xl border transition duration-200 ${
                      selected
                        ? 'border-[#E55A2B] ring-2 ring-[#E55A2B]/85 shadow-md'
                        : 'border-[#355545] opacity-70 hover:border-[#D4AF37] hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Branded Store Details + Actions */}
          <div className="lg:col-span-6">
            <div className="mb-2 flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#D4AF37]" />
              <p className="font-luxury text-[11px] font-bold tracking-[0.26em] text-[#E8C468] uppercase">
                {storeEyebrow}
              </p>
            </div>

            <h2 className="font-luxury text-3xl font-semibold tracking-wide text-[#F3EADB] sm:text-4xl">
              {storeTitle}{' '}
              <span className="font-display italic font-semibold text-gold-gradient text-4xl sm:text-[2.85rem]">
                {storeAccent}
              </span>
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-[#CFC4B2] sm:text-base">
              {storeSubtitle}
            </p>

            {/* Highlighted Store Location Card */}
            <div className="mt-5 rounded-2xl border-2 border-[#E55A2B]/85 bg-gradient-to-r from-[#2D201A] via-[#242D23] to-[#1F352A] p-4 shadow-[0_12px_28px_rgba(229,90,43,0.18)]">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E55A2B] text-white shadow-md">
                  <MapPin size={17} />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F3EADB] px-2.5 py-0.5 font-luxury text-[10px] font-bold tracking-wider text-[#16261E] uppercase">
                    <Sparkles size={10} className="text-[#E55A2B]" /> {storeLocationBadge}
                  </span>
                  <p className="mt-1.5 text-sm font-extrabold text-[#FFD79A] sm:text-base">
                    {storeNotice}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-[#CFC4B2]">
                    <Clock size={12} className="text-[#FF7F50]" /> {storeHoursText}
                  </p>
                </div>
              </div>
            </div>

            {/* 3 Store Experience Highlights */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {highlights.map((step, idx) => (
                <div
                  key={step.num || idx}
                  className="flex items-center gap-3 rounded-2xl border border-[#355545] bg-[#1F352A] p-3.5 sm:flex-col sm:items-start sm:gap-1.5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#16261E] font-luxury text-[11px] font-bold text-[#E8C468]">
                    {step.num || `0${idx + 1}`}
                  </span>
                  <div>
                    <h3 className="text-xs font-bold text-[#F3EADB] sm:text-sm">{step.title}</h3>
                    <p className="text-[11px] text-[#CFC4B2]">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E55A2B] px-7 py-3.5 text-xs font-bold text-white shadow-lg shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50] sm:text-sm"
              >
                <Glasses size={15} /> {storeCtaPrimaryLabel} <ArrowRight size={15} />
              </Link>
              <Link
                href="/vlog"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#1F352A] px-6 py-3.5 text-xs font-bold text-[#E8C468] transition hover:border-[#D4AF37] hover:bg-[#2D493B] sm:text-sm"
              >
                <PlayCircle size={15} /> {storeCtaSecondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
