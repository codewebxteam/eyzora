'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import SectionRefTag from './SectionRefTag';

const DUAL_FEATURE_POSTERS = [
  {
    src: '/home-images/posters/poster-kids-play.jpg',
    alt: 'Eyzora Kids Flexible Eyewear Studio Campaign',
    tag: 'Ages 5–13 · Unbreakable TR90',
    title: 'Kids Play Frames',
    href: '/kids',
  },
  {
    src: '/home-images/posters/poster-bluecut-studio.jpg',
    alt: 'Eyzora Blue-Cut Screen Comfort Eyewear Poster',
    tag: '420nm Screen Filter',
    title: 'Work & Screen Edit',
    href: '/blue-cut',
  },
];

export default function KidsAndScreenBanner() {
  const { websiteConfig } = useStore();
  const posters =
    Array.isArray(websiteConfig?.kidsScreenPosters) && websiteConfig.kidsScreenPosters.length > 0
      ? websiteConfig.kidsScreenPosters
      : DUAL_FEATURE_POSTERS;

  return (
    <section
      id="kids-and-screen"
      data-section="Kids & Screen Posters"
      aria-label="Kids and Screen Comfort Posters"
      className="relative scroll-mt-28 border-y border-[#D4AF37]/40 bg-[#FAF6EE] py-10 sm:scroll-mt-36 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="07" label="Kids & Screen Edit" theme="light" />

        <div className="grid gap-5 md:grid-cols-2">
          {posters.map((poster, idx) => (
            <Link
              key={`${poster.title}-${idx}`}
              href={poster.href || '/shop'}
              className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-[#D4AF37]/55 bg-[#16261E] shadow-xl transition duration-500 hover:border-[#E55A2B] sm:aspect-[16/10] sm:rounded-3xl"
            >
              <img
                src={poster.src}
                alt={poster.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1712]/90 via-transparent to-[#0D1712]/10" />

              <span className="absolute top-4 left-4 rounded-full border border-[#D4AF37]/60 bg-[#16261E]/85 px-3 py-1 font-luxury text-[10px] font-bold tracking-wider text-[#E8C468] uppercase backdrop-blur-sm">
                {poster.tag}
              </span>

              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                <h2 className="font-display text-2xl font-semibold text-[#F3EADB] sm:text-3xl">
                  {poster.title}
                </h2>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E55A2B] text-white shadow-lg transition group-hover:scale-110 group-hover:bg-[#FF7F50]">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
