'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import SectionRefTag from './SectionRefTag';

const CAMPAIGN_FOUR = [
  {
    src: '/home-images/posters/ed-statement.jpg',
    tag: 'Oversized Rim',
    title: 'Statement Round',
    href: '/shop?shape=Round',
  },
  {
    src: '/home-images/posters/ed-woman-red.jpg',
    tag: 'Mirror Emerald',
    title: 'City Polarized',
    href: '/sunglasses',
  },
  {
    src: '/home-images/posters/ed-man-sun.jpg',
    tag: 'Golden Hour',
    title: 'Sunset Cruise',
    href: '/sunglasses',
  },
  {
    src: '/home-images/posters/ed-young-sun.jpg',
    tag: 'Amber Tortoise',
    title: 'Havana Edition',
    href: '/shop?category=sunglasses',
  },
];

export default function InteractiveMoodGallery() {
  const { websiteConfig } = useStore();
  const cards =
    Array.isArray(websiteConfig?.streetSunCards) && websiteConfig.streetSunCards.length > 0
      ? websiteConfig.streetSunCards
      : CAMPAIGN_FOUR;

  return (
    <section
      id="sun-and-street"
      data-section="Street & Sun"
      aria-label="Street and Sun Campaign Posters"
      className="relative scroll-mt-28 border-y border-[#D4AF37]/40 bg-[#FAF6EE] py-10 sm:scroll-mt-36 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="11" label="Street & Sun Posters" theme="light" />

        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="font-sans text-2xl font-semibold tracking-tight text-[#16261E] sm:text-4xl">
            {websiteConfig?.streetSunTitle || 'Sun & Street'}{' '}
            <span className="font-serif italic text-[#E55A2B]">
              {websiteConfig?.streetSunAccent || 'Campaign'}
            </span>
          </h2>
          <Link
            href="/sunglasses"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#16261E] px-4 py-2 text-xs font-bold text-[#F3EADB] transition hover:bg-[#E55A2B] hover:text-white"
          >
            {websiteConfig?.streetSunCtaLabel || 'Explore Sun'} <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-4">
          {cards.map((item, idx) => (
            <Link
              key={`${item.title}-${idx}`}
              href={item.href || '/sunglasses'}
              className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-[#D4AF37]/55 bg-[#16261E] shadow-lg transition duration-500 hover:-translate-y-1.5 hover:border-[#E55A2B] hover:shadow-2xl sm:rounded-3xl"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[center_18%] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1712]/90 via-transparent to-[#0D1712]/15" />

              <span className="absolute top-2.5 left-2.5 rounded-full border border-[#D4AF37]/55 bg-[#16261E]/85 px-2 py-0.5 font-luxury text-[8.5px] font-bold tracking-wider text-[#E8C468] uppercase backdrop-blur-xs sm:top-3 sm:left-3 sm:px-2.5 sm:text-[9.5px]">
                {item.tag}
              </span>

              <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-1.5 sm:inset-x-3.5 sm:bottom-3.5 sm:gap-2">
                <h3 className="truncate font-display text-base font-semibold text-[#F3EADB] sm:text-2xl">
                  {item.title}
                </h3>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E55A2B] text-white shadow-md transition group-hover:bg-[#FF7F50] sm:h-8 sm:w-8">
                  <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
