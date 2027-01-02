'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import SectionRefTag from './SectionRefTag';

const FILMSTRIP_POSTERS = [
  { src: '/home-images/posters/ed-reading.jpg', title: 'Reading Focus', href: '/eyeglasses' },
  { src: '/home-images/posters/ed-magazine.jpg', title: 'Editorial Tortoise', href: '/shop?category=eyeglasses' },
  { src: '/home-images/posters/ed-asphalt.jpg', title: 'Minimal Wire', href: '/shop?shape=Round' },
  { src: '/home-images/posters/ed-reflection-sun.jpg', title: 'Coastal Mirror', href: '/sunglasses' },
  { src: '/home-images/posters/ed-posing-sun.jpg', title: 'Skyline Shades', href: '/sunglasses' },
  { src: '/home-images/posters/ed-woman-sun.jpg', title: 'Summer Horizon', href: '/sunglasses' },
  { src: '/home-images/posters/ed-vanguard.jpg', title: 'Browline Classic', href: '/shop?gender=men' },
  { src: '/home-images/posters/ed-woman-smile.jpg', title: 'Monochrome Rx', href: '/eyeglasses' },
];

export default function EyewearFilmstripCarousel() {
  const { websiteConfig } = useStore();
  const baseList =
    Array.isArray(websiteConfig?.filmstripPosters) && websiteConfig.filmstripPosters.length > 0
      ? websiteConfig.filmstripPosters
      : FILMSTRIP_POSTERS;
  const loop = [...baseList, ...baseList];

  return (
    <section
      id="editorial-filmstrip"
      data-section="Visual Filmstrip"
      aria-label="Continuous Optical Poster Filmstrip"
      className="relative scroll-mt-28 overflow-hidden border-y border-[#D4AF37]/30 bg-[#121F18] py-10 sm:scroll-mt-36 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="12" label="Visual Filmstrip" />
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="font-sans text-2xl font-semibold tracking-tight text-[#F3EADB] sm:text-4xl">
            {websiteConfig?.filmstripTitle || 'Optical'}{' '}
            <span className="font-serif italic text-[#E8C468]">
              {websiteConfig?.filmstripAccent || 'Filmstrip'}
            </span>
          </h2>
          <Link
            href="/shop"
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#D4AF37]/50 bg-[#1F352A] px-4 py-2 text-xs font-bold text-[#E8C468] transition hover:bg-[#E55A2B] hover:text-white"
          >
            All Looks <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      {/* Smooth Continuous Poster Reel */}
      <div className="relative w-full overflow-hidden">
        <div className="animate-eyzora-marquee gap-3 px-2 sm:gap-4">
          {loop.map((item, idx) => (
            <Link
              key={`${item.title}-${idx}`}
              href={item.href || '/shop'}
              className="group relative block h-[195px] w-[250px] shrink-0 overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#16261E] shadow-xl sm:h-[250px] sm:w-[340px]"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D1712]/90 via-[#16261E]/35 to-transparent" />
              <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2 sm:inset-x-3.5 sm:bottom-3">
                <span className="truncate font-display text-base font-semibold text-[#F3EADB] sm:text-xl">
                  {item.title}
                </span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E55A2B] text-white transition group-hover:bg-[#FF7F50]">
                  <ArrowUpRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
