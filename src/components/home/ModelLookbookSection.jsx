'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sparkles, Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import SectionHeading from '../common/SectionHeading';
import SectionRefTag from './SectionRefTag';

const MODEL_LOOKS = [
  {
    id: 'm1',
    src: '/home-images/model-images/m1.png',
    title: 'Champagne Mirror Cat-Eye',
    category: 'sunglasses',
    tag: 'UV400 Sun',
    href: '/shop?category=sunglasses&shape=Cat-Eye',
    caption: 'Reflective gold-rimmed silhouette styled for sunlit city walks.',
  },
  {
    id: 'm2',
    src: '/home-images/model-images/m2.png',
    title: 'Tortoise Sculpted Acetate',
    category: 'eyeglasses',
    tag: 'Optical Rx',
    href: '/shop?category=eyeglasses&shape=Cat-Eye',
    caption: 'Cross-bridge tortoiseshell frame calibrated for all-day prescription clarity.',
  },
  {
    id: 'm3',
    src: '/home-images/model-images/m3.png',
    title: 'Emerald Atelier Square',
    category: 'sunglasses',
    tag: 'Statement Sun',
    href: '/shop?category=sunglasses&shape=Square',
    caption: 'Deep forest emerald statement acetate with gradient glare shield.',
  },
  {
    id: 'm4',
    src: '/home-images/model-images/m4.png',
    title: 'Havana Keyhole Round',
    category: 'eyeglasses',
    tag: 'Everyday Rx',
    href: '/shop?category=eyeglasses&shape=Round',
    caption: 'Featherlight tortoise keyhole bridge with German anti-glare coating.',
  },
  {
    id: 'm5',
    src: '/home-images/model-images/m5.png',
    title: 'Duo-Tone Retro Rectangle',
    category: 'sunglasses',
    tag: 'Color Pop',
    href: '/shop?category=sunglasses',
    caption: 'Bold sunlit coral & amber acetate rectangles with full UV400 lenses.',
  },
  {
    id: 'm6',
    src: '/home-images/model-images/m6.png',
    title: 'Obsidian Classic Round',
    category: 'eyeglasses',
    tag: 'Men Optical',
    href: '/shop?category=eyeglasses&gender=men',
    caption: 'Clean matte-black round spectacles paired with 1.60 thin index lenses.',
  },
  {
    id: 'm7',
    src: '/home-images/model-images/m7.png',
    title: 'Royal Gold Wireframe',
    category: 'eyeglasses',
    tag: 'Beta-Titanium',
    href: '/shop?category=eyeglasses&shape=Round',
    caption: '11g Japanese beta-titanium wire rim with precision nose-pad ergonomics.',
  },
  {
    id: 'm8',
    src: '/home-images/model-images/m8.png',
    title: 'Double-Bridge Navigator',
    category: 'eyeglasses',
    tag: 'Blue-Cut Ready',
    href: '/shop?category=blue-light',
    caption: 'Architectural double-bar navigator engineered for 420nm screen comfort.',
  },
];

const FILTERS = [
  { id: 'all', label: 'All Looks (8)' },
  { id: 'eyeglasses', label: 'Eyeglasses (4)' },
  { id: 'sunglasses', label: 'Sunglasses (4)' },
];

export default function ModelLookbookSection() {
  const { websiteConfig } = useStore();
  const [filter, setFilter] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const sourceLooks =
    Array.isArray(websiteConfig?.lookbookItems) && websiteConfig.lookbookItems.length > 0
      ? websiteConfig.lookbookItems
      : MODEL_LOOKS;

  const visibleLooks = useMemo(() => {
    if (filter === 'all') return sourceLooks;
    return sourceLooks.filter((item) => item.category === filter);
  }, [filter, sourceLooks]);

  const activeLook = lightboxIdx !== null ? visibleLooks[lightboxIdx] || null : null;

  const prevLook = () => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx - 1 + visibleLooks.length) % visibleLooks.length);
  };

  const nextLook = () => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx + 1) % visibleLooks.length);
  };

  return (
    <section
      id="lookbook"
      data-section="Model Lookbook"
      aria-labelledby="model-lookbook-heading"
      className="relative scroll-mt-28 overflow-hidden border-y border-[#D4AF37]/40 bg-gradient-to-b from-[#FAF6EE] via-[#F3EADB] to-[#EAE0CC] py-14 sm:scroll-mt-36 sm:py-20"
    >
      <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#D4AF37]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="14" label="Model Lookbook" sectionId="lookbook" theme="light" />
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={websiteConfig?.lookbookEyebrow || 'Style Lookbook'}
            title={websiteConfig?.lookbookTitle || 'Seen in'}
            accentWord={websiteConfig?.lookbookAccent || 'Eyzora Frames'}
            subtitle={
              websiteConfig?.lookbookSubtitle ||
              'Real silhouettes worn across sunny boulevards, studios, and everyday life.'
            }
            theme="light"
          />

          {/* Filter Pills */}
          <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#16261E] p-1 shadow-md">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFilter(f.id);
                    setLightboxIdx(null);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    active ? 'bg-[#E8C468] text-[#16261E] font-bold' : 'text-[#F3EADB]/85 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 8-Model Staggered Editorial Grid */}
        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-5 md:grid-cols-4 md:pb-6">
          {visibleLooks.map((look, idx) => (
            <article
              key={look.id}
              className={`group relative overflow-hidden rounded-2xl border border-[#D4AF37]/55 bg-[#16261E] shadow-lg transition duration-300 hover:-translate-y-1.5 hover:border-[#E55A2B] hover:shadow-2xl sm:rounded-3xl ${
                idx % 2 === 1 ? 'md:translate-y-5' : ''
              }`}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <img
                  src={look.src}
                  alt={look.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1913] via-[#16261E]/25 to-transparent" />

                {/* Full Card Click Target to Shop Page */}
                <Link
                  href="/shop"
                  aria-label={`Shop ${look.title}`}
                  className="absolute inset-0 z-10"
                />

                {/* Top Tag + Quick Zoom Button */}
                <div className="pointer-events-none absolute inset-x-2 top-2 z-20 flex items-center justify-between gap-1 sm:inset-x-3.5 sm:top-3.5 sm:gap-1.5">
                  <span className="inline-flex max-w-[75%] items-center gap-1 truncate rounded-full border border-[#D4AF37]/55 bg-[#16261E]/85 px-2 py-0.5 font-luxury text-[8.5px] font-bold tracking-wider text-[#E8C468] uppercase backdrop-blur-sm sm:px-2.5 sm:text-[10px]">
                    <Sparkles size={9} className="shrink-0 text-[#FF7F50]" />
                    <span className="truncate">{look.tag}</span>
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setLightboxIdx(idx);
                    }}
                    aria-label={`Preview ${look.title}`}
                    className="pointer-events-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/40 bg-[#16261E]/80 text-[#F3EADB] backdrop-blur-sm transition hover:border-[#E55A2B] hover:bg-[#E55A2B] sm:h-8 sm:w-8"
                  >
                    <Eye size={13} />
                  </button>
                </div>

                {/* Bottom Caption + Shop Link Indicator */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-2.5 sm:p-4">
                  <h3 className="truncate font-display text-sm leading-tight font-semibold text-[#F3EADB] sm:text-xl">
                    {look.title}
                  </h3>
                  <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-[#FF7F50] transition group-hover:text-[#E8C468] sm:mt-2 sm:text-xs">
                    Shop This Look <ArrowUpRight size={12} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Closer Look */}
      {activeLook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="relative grid w-full max-w-2xl overflow-hidden rounded-3xl border border-[#D4AF37]/60 bg-[#1F352A] shadow-2xl sm:grid-cols-12">
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#355545] bg-[#16261E] text-[#F3EADB] hover:border-[#E55A2B]"
            >
              <X size={16} />
            </button>

            <div className="aspect-[3/4] w-full bg-[#16261E] sm:col-span-6">
              <img
                src={activeLook.src}
                alt={activeLook.title}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="flex flex-col justify-between p-6 text-[#F3EADB] sm:col-span-6">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E55A2B] px-3 py-0.5 text-[10px] font-bold text-white uppercase">
                  {activeLook.tag}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-gold-gradient">
                  {activeLook.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#CFC4B2] sm:text-sm">
                  {activeLook.caption}
                </p>
              </div>

              <div className="mt-6 space-y-3 border-t border-[#355545] pt-4">
                <Link
                  href="/shop"
                  onClick={() => setLightboxIdx(null)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E55A2B] py-3 text-xs font-bold text-white shadow-md hover:bg-[#FF7F50]"
                >
                  Explore All Frames in Shop <ArrowUpRight size={14} />
                </Link>

                <div className="flex items-center justify-between text-xs text-[#CFC4B2]">
                  <button
                    type="button"
                    onClick={prevLook}
                    className="inline-flex items-center gap-1 rounded-full border border-[#3B5C4B] px-3 py-1.5 hover:border-[#D4AF37] hover:text-white"
                  >
                    <ChevronLeft size={14} /> Prev
                  </button>
                  <span className="font-mono text-[11px] text-[#E8C468]">
                    0{(lightboxIdx ?? 0) + 1} / 0{visibleLooks.length}
                  </span>
                  <button
                    type="button"
                    onClick={nextLook}
                    className="inline-flex items-center gap-1 rounded-full border border-[#3B5C4B] px-3 py-1.5 hover:border-[#D4AF37] hover:text-white"
                  >
                    Next <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
