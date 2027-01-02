'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import SectionRefTag from './SectionRefTag';

const TREND_CARDS = [
  {
    src: '/home-images/posters/poster-trend-round.jpg',
    title: 'Round Wire',
    href: '/shop?shape=Round',
  },
  {
    src: '/home-images/posters/poster-cateye-editorial.jpg',
    title: 'Cat-Eye Luxe',
    href: '/shop?shape=Cat-Eye',
  },
  {
    src: '/home-images/xikdzjjmq10pv8clcqju.webp',
    title: 'Pilot Aviator',
    href: '/shop?shape=Aviator',
  },
  {
    src: '/home-images/posters/poster-work-screen.jpg',
    title: 'Retro Square',
    href: '/shop?shape=Square',
  },
  {
    src: '/home-images/posters/poster-crystal-acetate.jpg',
    title: 'Crystal Edge',
    href: '/shop?category=eyeglasses',
  },
  {
    src: '/home-images/model-images/m6.png',
    title: 'Classic Rim',
    href: '/shop',
  },
];

export default function WearTheTrendStrip() {
  const { websiteConfig } = useStore();
  const cards =
    Array.isArray(websiteConfig?.trendCards) && websiteConfig.trendCards.length > 0
      ? websiteConfig.trendCards
      : TREND_CARDS;

  return (
    <section
      id="wear-the-trend"
      data-section="Wear The Trend"
      aria-label="Wear The Trend Eyewear Poster Gallery"
      className="relative scroll-mt-28 border-y border-[#D4AF37]/40 bg-[#FAF6EE] py-10 sm:scroll-mt-36 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="09" label="Wear The Trend" theme="light" />

        <div className="flex items-end justify-between gap-4">
          <h2 className="font-sans text-2xl font-semibold tracking-tight text-[#16261E] sm:text-4xl">
            {websiteConfig?.trendTitle || 'Wear The'}{' '}
            <span className="font-serif italic text-[#E55A2B]">
              {websiteConfig?.trendAccent || 'Trend'}
            </span>
          </h2>
          <Link
            href="/shop"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#16261E] px-4 py-2 text-xs font-bold text-[#F3EADB] transition hover:bg-[#E55A2B] hover:text-white"
          >
            View All <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* 6-Card Horizontal / Grid Visual Trend Gallery */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-6 lg:gap-4">
          {cards.map((card, idx) => (
            <Link
              key={`${card.title}-${idx}`}
              href={card.href || '/shop'}
              className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#16261E] shadow-md transition duration-300 hover:-translate-y-1 hover:border-[#E55A2B] hover:shadow-xl"
            >
              <img
                src={card.src}
                alt={card.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0D1712]/95 via-[#16261E]/50 to-transparent" />
              <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-1.5 sm:bottom-3">
                <span className="truncate font-display text-sm font-semibold text-[#F3EADB] sm:text-lg">
                  {card.title}
                </span>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E55A2B] text-white transition group-hover:bg-[#FF7F50]">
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
