'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import SectionRefTag from './SectionRefTag';

const CAMPAIGN_POSTERS = [
  {
    src: '/home-images/posters/poster-titanium-craft.jpg',
    alt: 'Japanese Beta-Titanium Collection Poster',
    tag: 'Featherlight 11g',
    title: 'Titanium Series',
    href: '/eyeglasses',
  },
  {
    src: '/home-images/posters/poster-heritage-sun.jpg',
    alt: 'Tortoise & Gold Polarized Sunglasses Campaign Poster',
    tag: 'UV400 Polarized',
    title: 'Solstice Sun',
    href: '/sunglasses',
  },
];

export default function AtelierPosterBanner() {
  const { websiteConfig } = useStore();
  const posters =
    Array.isArray(websiteConfig?.atelierPosters) && websiteConfig.atelierPosters.length > 0
      ? websiteConfig.atelierPosters
      : CAMPAIGN_POSTERS;

  return (
    <section
      id="atelier-campaigns"
      data-section="Atelier Campaigns"
      aria-label="Atelier Visual Campaigns"
      className="relative scroll-mt-28 border-y border-[#D4AF37]/30 bg-[#16261E] py-10 sm:scroll-mt-36 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="03" label="Atelier Campaigns" sectionId="atelier-campaigns" />

        <div className="grid gap-5 md:grid-cols-2">
          {posters.map((poster, idx) => (
            <Link
              key={`${poster.title}-${idx}`}
              href={poster.href || '/shop'}
              className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#0F1B15] shadow-2xl transition duration-500 hover:border-[#FF7F50] sm:aspect-[16/10] sm:rounded-3xl"
            >
              <img
                src={poster.src}
                alt={poster.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1712]/90 via-transparent to-[#0D1712]/15" />

              {/* Top Tag */}
              <span className="absolute top-4 left-4 rounded-full border border-[#D4AF37]/55 bg-[#16261E]/85 px-3 py-1 font-luxury text-[10px] font-bold tracking-widest text-[#E8C468] uppercase backdrop-blur-sm">
                {poster.tag}
              </span>

              {/* Bottom Minimal Title + Arrow */}
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                <h2 className="font-display text-2xl font-semibold text-[#F3EADB] sm:text-4xl">
                  {poster.title}
                </h2>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E55A2B] text-white shadow-lg transition group-hover:scale-110 group-hover:bg-[#FF7F50]">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
