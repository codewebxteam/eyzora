import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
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
  return (
    <section
      id="frame-archetypes"
      data-section="Style Archetypes"
      aria-label="Visual Frame Style Archetypes"
      className="relative scroll-mt-28 border-y border-[#D4AF37]/40 bg-[#F3EADB] py-10 sm:scroll-mt-36 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="15" label="Style Archetypes" theme="light" />

        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="font-sans text-2xl font-semibold tracking-tight text-[#16261E] sm:text-4xl">
            Curated <span className="font-serif italic text-[#2D493B]">Visual Edits</span>
          </h2>
          <Link
            href="/shop"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#16261E] px-4 py-2 text-xs font-bold text-[#F3EADB] transition hover:bg-[#E55A2B] hover:text-white"
          >
            Browse Catalog <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:gap-5">
          {ARCHETYPES.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative block aspect-[16/10] overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#16261E] shadow-md transition duration-300 hover:-translate-y-1 hover:border-[#E55A2B] hover:shadow-xl sm:rounded-3xl"
            >
              <img
                src={item.src}
                alt={item.title}
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1712]/90 via-[#16261E]/20 to-transparent" />

              <span className="absolute top-2.5 left-2.5 rounded-full border border-[#D4AF37]/55 bg-[#16261E]/85 px-2.5 py-0.5 font-luxury text-[9px] font-bold tracking-wider text-[#E8C468] uppercase backdrop-blur-xs">
                {item.tag}
              </span>

              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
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
