'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import SectionRefTag from './SectionRefTag';

const ARCHETYPES = [
  {
    src: '/home-images/posters/ed-reading.jpg',
    tag: 'Study & Work',
    title: 'Precision Reading',
    href: '/eyeglasses',
  },
  {
    src: '/home-images/posters/ed-magazine.jpg',
    tag: 'Italian Acetate',
    title: 'Tortoise Classic',
    href: '/shop?material=Italian+Acetate',
  },
  {
    src: '/home-images/posters/ed-asphalt.jpg',
    tag: 'Urban Titanium',
    title: 'Zero-Rim Wire',
    href: '/shop?shape=Round',
  },
  {
    src: '/home-images/posters/ed-vanguard.jpg',
    tag: 'Men Atelier',
    title: 'Vanguard Club',
    href: '/shop?gender=men',
  },
  {
    src: '/home-images/posters/ed-posing-sun.jpg',
    tag: 'Travel UV400',
    title: 'Skyline Shade',
    href: '/sunglasses',
  },
  {
    src: '/home-images/posters/ed-woman-smile.jpg',
    tag: 'Everyday Fit',
    title: 'Signature Frame',
    href: '/shop',
  },
];

export default function VisualStyleFinderGrid() {
  const { websiteConfig } = useStore();
  const cards =
    Array.isArray(websiteConfig?.archetypeCards) && websiteConfig.archetypeCards.length > 0
      ? websiteConfig.archetypeCards
      : ARCHETYPES;

  return (
    <section
      id="frame-archetypes"
      data-section="Style Archetypes"
      aria-label="Visual Frame Style Archetypes"
      className="relative scroll-mt-28 border-y border-[#D4AF37]/40 bg-[#F3EADB] py-10 sm:scroll-mt-36 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="16" label="Style Archetypes" theme="light" />

        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="font-sans text-2xl font-semibold tracking-tight text-[#16261E] sm:text-4xl">
            {websiteConfig?.archetypesTitle || 'Curated'}{' '}
            <span className="font-serif italic text-[#2D493B]">
              {websiteConfig?.archetypesAccent || 'Visual Edits'}
            </span>
          </h2>
          <Link
            href="/shop"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#16261E] px-4 py-2 text-xs font-bold text-[#F3EADB] transition hover:bg-[#E55A2B] hover:text-white"
          >
            Browse Catalog <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:gap-5">
          {cards.map((item, idx) => (
            <Link
              key={`${item.title}-${idx}`}
              href={item.href || '/shop'}
              className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#16261E] shadow-md transition duration-300 hover:-translate-y-1 hover:border-[#E55A2B] hover:shadow-xl sm:aspect-[16/10] sm:rounded-3xl"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1712]/90 via-[#16261E]/25 to-transparent" />

              <span className="absolute top-2 left-2 rounded-full border border-[#D4AF37]/55 bg-[#16261E]/85 px-2 py-0.5 font-luxury text-[8.5px] font-bold tracking-wider text-[#E8C468] uppercase backdrop-blur-xs sm:top-2.5 sm:left-2.5 sm:px-2.5 sm:text-[9px]">
                {item.tag}
              </span>

              <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-1.5 sm:inset-x-3 sm:bottom-3 sm:gap-2">
                <span className="truncate font-display text-sm font-semibold text-[#F3EADB] sm:text-xl">
                  {item.title}
                </span>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E55A2B] text-white transition group-hover:bg-[#FF7F50] sm:h-7 sm:w-7">
                  <ArrowUpRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
