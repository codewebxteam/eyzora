'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import SectionRefTag from './SectionRefTag';

const STORY_POSTERS = [
  {
    id: 'story-cateye',
    src: '/home-images/posters/poster-cateye-editorial.jpg',
    title: 'Golden Arch Cat-Eye',
    tag: 'Women Editorial',
    href: '/shop?shape=Cat-Eye',
  },
  {
    id: 'story-crystal',
    src: '/home-images/posters/poster-crystal-acetate.jpg',
    title: 'Champagne Crystal',
    tag: 'Acetate Drop',
    href: '/shop?category=eyeglasses',
  },
  {
    id: 'story-evening',
    src: '/home-images/posters/poster-mood-evening.jpg',
    title: 'Evening Octagon',
    tag: 'Royal Gold Wire',
    href: '/shop?shape=Geometric',
  },
  {
    id: 'story-hinge',
    src: '/home-images/posters/poster-craft-hinge.jpg',
    title: '5-Barrel Craft',
    tag: 'Japanese Detail',
    href: '/eyeglasses',
  },
  {
    id: 'story-round',
    src: '/home-images/posters/poster-trend-round.jpg',
    title: 'Rose Gold Round',
    tag: '11g Titanium',
    href: '/shop?shape=Round',
  },
  {
    id: 'story-work',
    src: '/home-images/posters/poster-work-screen.jpg',
    title: 'Studio Square',
    tag: 'Everyday Clarity',
    href: '/shop?shape=Square',
  },
];

export default function InteractiveLookStoryReel() {
  const { websiteConfig } = useStore();
  const posters =
    Array.isArray(websiteConfig?.storyPosters) && websiteConfig.storyPosters.length > 0
      ? websiteConfig.storyPosters
      : STORY_POSTERS;
  const [activeIdx, setActiveIdx] = useState(0);
  const safeIdx = activeIdx % posters.length;
  const active = posters[safeIdx] || posters[0];

  const prev = () => setActiveIdx((p) => (p - 1 + posters.length) % posters.length);
  const next = () => setActiveIdx((p) => (p + 1) % posters.length);

  return (
    <section
      id="visual-stories"
      data-section="Editorial Gallery"
      aria-label="Interactive Eyewear Visual Gallery"
      className="relative scroll-mt-28 border-y border-[#D4AF37]/30 bg-[#16261E] py-12 sm:scroll-mt-36 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="08" label="Editorial Gallery" />

        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Sparkles size={16} className="text-[#FF7F50]" />
            <h2 className="font-sans text-2xl font-semibold tracking-tight text-[#F3EADB] sm:text-3xl">
              {websiteConfig?.spotlightTitle || 'Visual'}{' '}
              <span className="font-serif italic text-[#E8C468]">
                {websiteConfig?.spotlightAccent || 'Spotlight'}
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous poster"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#1F352A] text-[#E8C468] transition hover:bg-[#E55A2B] hover:text-white"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next poster"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8C468] text-[#16261E] transition hover:bg-[#FF7F50] hover:text-white"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Main Interactive Poster Stage */}
          <Link
            href={active.href}
            className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-[#D4AF37]/55 bg-[#0F1B15] shadow-2xl sm:rounded-3xl lg:col-span-7 lg:aspect-auto lg:h-[440px]"
          >
            <img
              src={active.src}
              alt={active.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1712]/90 via-transparent to-[#0D1712]/15" />

            <span className="absolute top-3 left-3 rounded-full border border-[#D4AF37]/55 bg-[#16261E]/85 px-3 py-1 font-luxury text-[10px] font-bold tracking-wider text-[#E8C468] uppercase backdrop-blur-sm sm:top-4 sm:left-4">
              {active.tag}
            </span>

            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
              <h3 className="font-display text-2xl font-semibold text-[#F3EADB] sm:text-4xl">
                {active.title}
              </h3>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#E55A2B] px-3.5 py-2 text-[11px] font-bold text-white shadow-lg transition group-hover:bg-[#FF7F50] sm:px-4 sm:text-xs">
                Shop Look <ArrowUpRight size={14} />
              </span>
            </div>
          </Link>

          {/* Right: Interactive Click-to-Preview Poster Thumbnails */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:col-span-5 lg:grid-cols-2">
            {posters.map((poster, idx) => {
              const selected = idx === safeIdx;
              return (
                <button
                  key={poster.id || idx}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`group relative aspect-[4/3] overflow-hidden rounded-xl border text-left transition duration-300 sm:rounded-2xl ${
                    selected
                      ? 'border-[#E55A2B] ring-2 ring-[#E55A2B]/80 shadow-xl'
                      : 'border-[#355545] opacity-80 hover:border-[#D4AF37] hover:opacity-100'
                  }`}
                >
                  <img
                    src={poster.src}
                    alt={poster.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0D1712]/95 via-[#0D1712]/45 to-transparent" />
                  <span className="absolute inset-x-2 bottom-1.5 truncate text-[10px] font-bold text-[#F3EADB] sm:inset-x-2.5 sm:bottom-2 sm:text-[11px]">
                    {poster.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
