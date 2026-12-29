import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import SectionRefTag from './SectionRefTag';

const SIDE_MOODS = [
  {
    src: '/home-images/posters/poster-mood-evening.jpg',
    alt: 'Evening Gold Octagon Eyewear',
    label: 'Evening Gold',
    href: '/shop?shape=Geometric',
  },
  {
    src: '/home-images/model-images/m7.png',
    alt: 'Minimal Gold Wireframe Look',
    label: 'Minimal Gold',
    href: '/eyeglasses',
  },
  {
    src: '/products/wiki-reflective.jpg',
    alt: 'Poolside Mirror Sunglasses',
    label: 'Cruise Mirror',
    href: '/sunglasses',
  },
  {
    src: '/home-images/model-images/m5.png',
    alt: 'Color Pop Retro Eyewear',
    label: 'Color Pop',
    href: '/shop',
  },
];

export default function LifestyleVisualGrid() {
  return (
    <section
      id="visual-moods"
      data-section="Style Posters"
      aria-label="Visual Style Posters"
      className="relative scroll-mt-28 border-b border-[#D4AF37]/40 bg-[#FAF6EE] py-10 sm:scroll-mt-36 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="11" label="Style Posters" sectionId="visual-moods" theme="light" />

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left Heroic Portrait Poster */}
          <Link
            href="/shop?category=blue-light"
            className="group relative block aspect-[3/4] overflow-hidden rounded-3xl border border-[#D4AF37]/55 bg-[#16261E] shadow-xl lg:col-span-5 lg:aspect-auto lg:min-h-[460px]"
          >
            <img
              src="/home-images/posters/poster-bluecut-studio.jpg"
              alt="Daily Work & Screen Optical Poster"
              className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1712]/85 via-transparent to-transparent" />

            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
              <div>
                <span className="font-luxury text-[10px] font-bold tracking-[0.22em] text-[#E8C468] uppercase">
                  Studio Edit
                </span>
                <h2 className="mt-0.5 font-display text-2xl font-semibold text-[#F3EADB] sm:text-3xl">
                  Work &amp; Clarity
                </h2>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F3EADB] text-[#16261E] shadow-lg transition group-hover:bg-[#E55A2B] group-hover:text-white">
                <ArrowUpRight size={17} />
              </span>
            </div>
          </Link>

          {/* Right 2x2 Pure Photography Mood Grid */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            {SIDE_MOODS.map((mood) => (
              <Link
                key={mood.label}
                href={mood.href}
                className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#16261E] shadow-lg sm:rounded-3xl"
              >
                <img
                  src={mood.src}
                  alt={mood.alt}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1712]/80 via-transparent to-transparent" />
                <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-semibold text-[#F3EADB] sm:text-xl">
                    {mood.label}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#16261E]/85 text-[#E8C468] backdrop-blur-sm transition group-hover:bg-[#E55A2B] group-hover:text-white">
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
