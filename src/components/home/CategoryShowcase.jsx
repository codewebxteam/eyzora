'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import SectionRefTag from './SectionRefTag';

const AUDIENCE_TABS = [
  { id: 'all', label: 'All' },
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'kids', label: 'Kids' },
];

export default function CategoryShowcase() {
  const { websiteConfig, categories } = useStore();
  const [audience, setAudience] = useState('all');
  const cards = websiteConfig?.categoryCards || {};
  const customHomeCategories = (categories || [])
    .filter(
      (c) =>
        c.active !== false &&
        c.showOnHome !== false &&
        !['eyeglasses', 'sunglasses', 'blue-light', 'contact-lenses'].includes(c.id)
    )
    .slice(0, 12);

  const withAudience = (basePath) => {
    if (audience === 'all') return basePath;
    const joiner = basePath.includes('?') ? '&' : '?';
    return `${basePath}${joiner}gender=${audience}`;
  };

  const getCardMotionClass = (cardId, defaultBorder = 'border-[#D4AF37]/45') => {
    if (audience === 'all') {
      return `z-10 scale-100 opacity-100 ${defaultBorder} shadow-md hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-xl`;
    }
    if (audience === cardId) {
      return 'z-30 scale-[1.03] sm:scale-[1.08] opacity-100 border-[#E55A2B] ring-2 ring-[#E55A2B]/85 shadow-[0_24px_52px_rgba(22,38,30,0.32)]';
    }
    return 'z-0 scale-[0.97] sm:scale-[0.96] opacity-75 border-[#D4AF37]/25 shadow-sm hover:opacity-95 hover:scale-[0.99]';
  };

  return (
    <section
      id="categories"
      data-section="Shop by Category"
      aria-labelledby="shop-by-category-heading"
      className="relative scroll-mt-28 overflow-x-clip border-y border-[#D4AF37]/40 bg-[radial-gradient(ellipse_at_top_center,#FAF6EE_0%,#F3EADB_55%,#E6D7BE_100%)] py-12 sm:scroll-mt-36 sm:py-16 lg:py-20"
    >
      {/* Subtle Eyzora Gold & Forest Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#D4AF37]/15 blur-3xl" />
      <div className="pointer-events-none absolute right-0 -bottom-24 h-72 w-72 rounded-full bg-[#2D493B]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="04" label="Shop by Category" sectionId="categories" theme="light" />
        {/* Heading + Eyzora Pill Toggle */}
        <div className="flex flex-col items-center text-center">
          <p className="font-luxury text-[11px] font-bold tracking-[0.24em] text-[#9A6B16] uppercase">
            {websiteConfig?.categoryEyebrow || 'Eyzora Optical Directory'}
          </p>
          <h2
            id="shop-by-category-heading"
            className="mt-1.5 font-sans text-2xl font-semibold tracking-tight text-[#16261E] sm:text-4xl"
          >
            {websiteConfig?.categoryTitle || 'Shop by'}{' '}
            <span className="font-serif italic font-semibold text-[#2D493B]">
              {websiteConfig?.categoryAccent || 'Category'}
            </span>
          </h2>

          <div
            role="tablist"
            aria-label="Filter category by wearer"
            className="mt-4 inline-flex flex-wrap items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#16261E] p-1 shadow-md"
          >
            {AUDIENCE_TABS.map((tab) => {
              const active = audience === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setAudience(tab.id)}
                  className={`min-w-[64px] rounded-full px-4 py-1.5 text-xs font-semibold transition sm:min-w-[82px] sm:px-5 sm:text-sm ${
                    active
                      ? 'bg-[#E8C468] text-[#16261E] font-bold shadow-sm'
                      : 'text-[#F3EADB]/85 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Split Layout: Royal Gold Dual-Lens Frame (Left) + 5 Bento Cards (Right) */}
        <div className="mt-10 grid items-center gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-7">
          {/* LEFT: Split Frame Floating Over Forest Sunglasses & Cream Eyeglasses Cards */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div className="pointer-events-none relative z-20 -mb-12 px-2 sm:-mb-24 sm:px-3 md:-mb-28">
                <svg
                  viewBox="0 0 640 245"
                  fill="none"
                  aria-hidden="true"
                  className="w-full drop-shadow-[0_18px_28px_rgba(22,38,30,0.28)]"
                >
                  <defs>
                    {/* Eyzora Royal Gold + Deep Olive Frame Gradient */}
                    <linearGradient id="eyzoraGoldFrame" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F2D680" />
                      <stop offset="48%" stopColor="#D4AF37" />
                      <stop offset="100%" stopColor="#9A6B16" />
                    </linearGradient>
                    <linearGradient id="eyzoraFrameHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FFF7DC" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#7A5411" stopOpacity="0.5" />
                    </linearGradient>
                    {/* Left Polarized Coral-Amber Sun Lens */}
                    <linearGradient id="eyzoraSunLens" x1="15%" y1="0%" x2="85%" y2="100%">
                      <stop offset="0%" stopColor="#FF7F50" stopOpacity="0.9" />
                      <stop offset="52%" stopColor="#C94A21" stopOpacity="0.88" />
                      <stop offset="100%" stopColor="#16261E" stopOpacity="0.92" />
                    </linearGradient>
                    {/* Right Crystal Clear AR Lens */}
                    <linearGradient id="eyzoraClearLens" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.46" />
                      <stop offset="55%" stopColor="#E6F2EC" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#F3EADB" stopOpacity="0.34" />
                    </linearGradient>
                    <linearGradient id="eyzoraTempleFade" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#2D493B" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#16261E" stopOpacity="0.25" />
                    </linearGradient>
                  </defs>

                  {/* Deep Forest Temple Arms */}
                  <path
                    d="M52 72 C74 102, 72 152, 62 192 C58 205, 44 205, 46 190 C54 148, 52 108, 36 80 Z"
                    fill="url(#eyzoraTempleFade)"
                  />
                  <path
                    d="M588 72 C566 102, 568 152, 578 192 C582 205, 596 205, 594 190 C586 148, 588 108, 604 80 Z"
                    fill="url(#eyzoraTempleFade)"
                  />

                  {/* Left Sun Lens */}
                  <path
                    d="M44 58 C44 40, 62 34, 144 34 C228 34, 266 42, 266 78 C266 148, 240 208, 152 208 C64 208, 44 152, 44 58 Z"
                    fill="url(#eyzoraSunLens)"
                  />
                  <path
                    d="M72 52 C110 46, 175 46, 224 52 C185 88, 128 148, 86 184 C62 162, 58 108, 72 52 Z"
                    fill="#FFE2C8"
                    fillOpacity="0.22"
                  />

                  {/* Right Clear Optical Lens */}
                  <path
                    d="M374 78 C374 42, 412 34, 496 34 C578 34, 596 40, 596 58 C596 152, 576 208, 488 208 C400 208, 374 148, 374 78 Z"
                    fill="url(#eyzoraClearLens)"
                  />
                  <path
                    d="M398 54 L468 50 L414 176 C394 152, 388 104, 398 54 Z"
                    fill="#FFFFFF"
                    fillOpacity="0.32"
                  />

                  {/* Outer Royal Gold Sculpted Frame */}
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 48 C12 24, 34 16, 146 16 C228 16, 272 24, 294 36 C308 42, 332 42, 346 36 C368 24, 412 16, 494 16 C606 16, 628 24, 628 48 C628 64, 620 74, 610 82 C610 174, 584 226, 488 226 C386 226, 354 168, 348 94 C345 72, 334 64, 320 64 C306 64, 295 72, 292 94 C286 168, 254 226, 152 226 C56 226, 30 174, 30 82 C20 74, 12 64, 12 48 Z
                       M46 58 C46 152, 66 206, 152 206 C238 206, 264 148, 264 78 C264 42, 226 36, 146 36 C64 36, 46 42, 46 58 Z
                       M376 78 C376 148, 402 206, 488 206 C574 206, 594 152, 594 58 C594 42, 576 36, 494 36 C414 36, 376 42, 376 78 Z"
                    fill="url(#eyzoraGoldFrame)"
                    stroke="url(#eyzoraFrameHighlight)"
                    strokeWidth="2"
                  />

                  {/* Forest Emerald Hinge Bars */}
                  <rect x="20" y="38" width="18" height="3.5" rx="1.75" fill="#16261E" />
                  <rect x="20" y="45" width="18" height="3.5" rx="1.75" fill="#16261E" />
                  <rect x="602" y="38" width="18" height="3.5" rx="1.75" fill="#16261E" />
                  <rect x="602" y="45" width="18" height="3.5" rx="1.75" fill="#16261E" />

                  <path
                    d="M300 54 C312 48, 328 48, 340 54"
                    stroke="#FFF7DC"
                    strokeOpacity="0.7"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Two Side-by-Side Eyzora Pedestal Cards */}
              <div className="grid grid-cols-2 gap-3 sm:gap-5">
                {/* Left Card: Deep Forest Green — Shop Sunglasses */}
                <Link
                  href={withAudience('/shop?category=sunglasses')}
                  className="group relative flex flex-col items-center justify-end rounded-2xl border border-[#D4AF37]/50 bg-gradient-to-b from-[#254033] via-[#1C3026] to-[#16261E] px-3 pt-[72px] pb-5 text-center shadow-[0_14px_34px_rgba(22,38,30,0.22)] transition duration-300 hover:-translate-y-1 hover:border-[#FF7F50] hover:shadow-[0_22px_44px_rgba(22,38,30,0.32)] sm:rounded-3xl sm:px-5 sm:pt-36 sm:pb-9 md:pt-40"
                >
                  <div className="flex w-full max-w-[140px] items-center gap-2.5 text-[#E8C468]">
                    <span className="h-[1px] flex-1 bg-[#D4AF37]/45" />
                    <span className="text-[11px] font-medium tracking-wide sm:text-sm">Shop</span>
                    <span className="h-[1px] flex-1 bg-[#D4AF37]/45" />
                  </div>
                  <h3 className="mt-1 font-serif text-xl font-semibold italic text-[#F3EADB] transition group-hover:text-[#FF7F50] sm:text-3xl">
                    {cards.sunTitle || 'Sunglasses'}
                  </h3>
                </Link>

                {/* Right Card: Warm Ivory Cream — Shop Eyeglasses */}
                <Link
                  href={withAudience('/shop?category=eyeglasses')}
                  className="group relative flex flex-col items-center justify-end rounded-2xl border border-[#D4AF37]/55 bg-gradient-to-b from-[#FFFFFF] via-[#FAF6EE] to-[#EFE3CE] px-3 pt-[72px] pb-5 text-center shadow-[0_14px_34px_rgba(22,38,30,0.14)] transition duration-300 hover:-translate-y-1 hover:border-[#2D493B] hover:shadow-[0_22px_44px_rgba(22,38,30,0.22)] sm:rounded-3xl sm:px-5 sm:pt-36 sm:pb-9 md:pt-40"
                >
                  <div className="flex w-full max-w-[140px] items-center gap-2.5 text-[#9A6B16]">
                    <span className="h-[1px] flex-1 bg-[#D4AF37]/55" />
                    <span className="text-[11px] font-medium tracking-wide sm:text-sm">Shop</span>
                    <span className="h-[1px] flex-1 bg-[#D4AF37]/55" />
                  </div>
                  <h3 className="mt-1 font-serif text-xl font-semibold italic text-[#16261E] transition group-hover:text-[#E55A2B] sm:text-3xl">
                    {cards.eyeglassTitle || 'Eyeglasses'}
                  </h3>
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT: 5 Eyzora-Themed Bento Cards (Mobile order: Men -> Women -> Kids -> Computer -> Reading) */}
          <div className="grid grid-cols-1 gap-3.5 py-2 sm:grid-cols-2 sm:grid-rows-6 lg:col-span-6">
            {/* 1. MEN Card — Deep Forest Green & Royal Gold Pedestal */}
            <Link
              href="/shop?gender=men"
              className={`group relative flex min-h-[210px] origin-center flex-col justify-between overflow-hidden rounded-2xl border bg-gradient-to-br from-[#233D30] via-[#1B2F25] to-[#16261E] p-5 transition-all duration-300 ease-out sm:col-start-1 sm:row-span-4 sm:row-start-1 sm:min-h-[235px] ${getCardMotionClass(
                'men',
                'border-[#D4AF37]/50'
              )}`}
            >
              {audience === 'men' && (
                <span className="inline-flex w-fit items-center gap-1 rounded-full bg-[#E55A2B] px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
                  Explore Men <ArrowUpRight size={11} />
                </span>
              )}

              <div className="my-3 overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-white shadow-inner">
                <img
                  src={cards.menSrc || '/products/fl-eyewear.jpg'}
                  alt="Men's Wide-Bridge Titanium Frames"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex items-end justify-between">
                <div>
                  <h3 className="text-base font-medium text-[#F3EADB] sm:text-lg">
                    <span className="font-serif italic font-semibold text-[#E8C468]">
                      {cards.menTitle || "Men's"}
                    </span>{' '}
                    Frames
                  </h3>
                  <p className="text-[11px] text-[#CFC4B2]">{cards.menSub || 'Wide-Bridge & Titanium'}</p>
                </div>
                <ArrowUpRight size={15} className="text-[#E8C468] transition group-hover:text-[#FF7F50]" />
              </div>
            </Link>

            {/* 2. WOMEN Card — Warm Cream & Royal Gold Card */}
            <Link
              href="/shop?gender=women"
              className={`group relative flex min-h-[104px] origin-center items-center justify-between gap-3 overflow-hidden rounded-2xl border bg-gradient-to-r from-[#FFFDF9] via-[#F7EFE0] to-[#EAD7B6] p-3.5 transition-all duration-300 ease-out sm:col-start-2 sm:row-span-2 sm:row-start-1 ${getCardMotionClass(
                'women',
                'border-[#D4AF37]/55'
              )}`}
            >
              <div className="relative z-10 pr-1">
                {audience === 'women' && (
                  <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-[#E55A2B] px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
                    Explore Women <ArrowUpRight size={10} />
                  </span>
                )}
                <h3 className="leading-tight text-[#16261E]">
                  <span className="block font-serif text-lg font-semibold italic text-[#9A6B16] sm:text-xl">
                    {cards.womenTitle || "Women's"}
                  </span>
                  <span className="block text-sm font-medium sm:text-base">{cards.womenSub || 'Eyewear'}</span>
                </h3>
              </div>

              <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-[#D4AF37]/45 bg-white shadow-xs">
                <img
                  src={cards.womenSrc || '/products/wiki-tortoise.jpg'}
                  alt="Women's Tortoise & Gold Eyewear"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>

            {/* 3. KIDS Card — Deep Forest Green + Real Round Frame */}
            <Link
              href="/shop?gender=kids"
              className={`group relative flex min-h-[104px] origin-center items-center justify-between gap-3 overflow-hidden rounded-2xl border bg-gradient-to-r from-[#233D30] via-[#1B2F25] to-[#16261E] p-3.5 transition-all duration-300 ease-out sm:col-start-2 sm:row-span-2 sm:row-start-3 ${getCardMotionClass(
                'kids',
                'border-[#D4AF37]/50'
              )}`}
            >
              <div className="relative z-10 pr-1">
                {audience === 'kids' && (
                  <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-[#E55A2B] px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
                    Explore Kids <ArrowUpRight size={10} />
                  </span>
                )}
                <h3 className="leading-tight text-[#F3EADB]">
                  <span className="block font-serif text-lg font-semibold italic text-[#FF7F50] sm:text-xl">
                    {cards.kidsTitle || 'Kids'}
                  </span>
                  <span className="block text-sm font-medium sm:text-base">{cards.kidsSub || 'Frames'}</span>
                </h3>
              </div>

              <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-[#D4AF37]/45 bg-white shadow-xs">
                <img
                  src={cards.kidsSrc || '/products/pd-round.jpg'}
                  alt="Kids Colorful Flexible Round Frames"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>

            {/* 4. Computer / Blue-Cut Glasses — Warm Cream Card */}
            <Link
              href={withAudience('/shop?category=blue-light')}
              className={`group relative flex min-h-[104px] origin-center items-center justify-between gap-3 overflow-hidden rounded-2xl border bg-gradient-to-br from-[#FFFFFF] via-[#FAF6EE] to-[#EDE0C8] p-3.5 transition-all duration-300 ease-out sm:col-start-1 sm:row-span-2 sm:row-start-5 ${getCardMotionClass(
                'bluecut',
                'border-[#D4AF37]/50'
              )}`}
            >
              <div className="relative z-10 pr-1">
                <h3 className="leading-tight text-[#16261E]">
                  <span className="block font-serif text-lg font-semibold italic text-[#2D493B] sm:text-xl">
                    {cards.computerTitle || 'Computer'}
                  </span>
                  <span className="block text-sm font-medium sm:text-base">{cards.computerSub || 'Blue-Cut'}</span>
                </h3>
              </div>

              <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-white shadow-xs">
                <img
                  src={cards.computerSrc || '/products/fl-macbook.jpg'}
                  alt="Computer Blue-Cut Eyewear"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>

            {/* 5. Reading & Power Glasses — Cream Real Optical Photo */}
            <Link
              href={withAudience('/shop?category=eyeglasses')}
              className={`group relative flex min-h-[104px] origin-center items-center justify-between gap-3 overflow-hidden rounded-2xl border bg-gradient-to-r from-[#FFFFFF] via-[#FAF6EE] to-[#ECE0CA] p-3.5 transition-all duration-300 ease-out sm:col-start-2 sm:row-span-2 sm:row-start-5 ${getCardMotionClass(
                'reading',
                'border-[#D4AF37]/50'
              )}`}
            >
              <div className="relative z-10 pr-1">
                <h3 className="leading-tight text-[#16261E]">
                  <span className="block font-serif text-lg font-semibold italic text-[#2D493B] sm:text-xl">
                    {cards.readingTitle || 'Reading'}
                  </span>
                  <span className="block text-sm font-medium sm:text-base">{cards.readingSub || 'Glasses'}</span>
                </h3>
              </div>

              <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-[#D4AF37]/45 bg-white shadow-xs">
                <img
                  src={cards.readingSrc || '/products/fl-reading.jpg'}
                  alt="Lightweight Reading & Power Glasses"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>
          </div>
        </div>

        {/* Dynamic Custom Categories Added via Admin Category Manager */}
        {customHomeCategories.length > 0 && (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {customHomeCategories.map((cat) => (
              <Link
                key={cat.id}
                href={cat.href || `/shop?category=${cat.id}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#D4AF37]/50 bg-white/90 p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#E55A2B] hover:shadow-md"
              >
                <div className="min-w-0">
                  <span className="font-luxury text-[9.5px] font-bold tracking-wider text-[#9A6B16] uppercase">
                    {cat.badge || 'Collection'}
                  </span>
                  <h3 className="truncate font-display text-base font-semibold text-[#16261E] group-hover:text-[#E55A2B]">
                    {cat.name}
                  </h3>
                  {cat.tagline && (
                    <p className="truncate text-[11px] text-[#4C5E54]">{cat.tagline}</p>
                  )}
                </div>
                {cat.image && (
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-14 w-16 shrink-0 rounded-xl border border-[#D4AF37]/35 object-cover"
                  />
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
