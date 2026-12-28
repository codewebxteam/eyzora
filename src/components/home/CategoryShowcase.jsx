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
  const { websiteConfig } = useStore();
  const [audience, setAudience] = useState('all');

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
        <SectionRefTag num="03" label="Shop by Category" sectionId="categories" theme="light" />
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
                    Sunglasses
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
                    Eyeglasses
                  </h3>
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT: 5 Eyzora-Themed Bento Cards */}
          <div className="grid gap-3.5 py-2 sm:grid-cols-12 lg:col-span-6">
            {/* Sub-Column 1: Men's Frames (Forest) + Computer Blue-Cut (Cream) */}
            <div className="flex flex-col gap-3.5 sm:col-span-6">
              {/* MEN Card — Deep Forest Green & Royal Gold Pedestal */}
              <Link
                href="/shop?gender=men"
                className={`group relative flex min-h-[210px] flex-1 origin-center flex-col justify-between overflow-hidden rounded-2xl border bg-gradient-to-br from-[#233D30] via-[#1B2F25] to-[#16261E] p-5 transition-all duration-300 ease-out sm:min-h-[235px] ${getCardMotionClass(
                  'men',
                  'border-[#D4AF37]/50'
                )}`}
              >
                {audience === 'men' && (
                  <span className="inline-flex w-fit items-center gap-1 rounded-full bg-[#E55A2B] px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
                    Explore Men <ArrowUpRight size={11} />
                  </span>
                )}

                <div className="flex flex-1 items-center justify-center py-2">
                  <svg
                    viewBox="0 0 260 155"
                    fill="none"
                    aria-hidden="true"
                    className="w-full max-w-[215px] transition-transform duration-300 group-hover:scale-105"
                  >
                    {/* Cream & Gold Studio Plinth */}
                    <ellipse cx="130" cy="126" rx="92" ry="18" fill="#0D1712" fillOpacity="0.6" />
                    <ellipse cx="130" cy="120" rx="88" ry="16" fill="#E8D8BE" />
                    <ellipse cx="130" cy="109" rx="68" ry="12" fill="#F3EADB" stroke="#D4AF37" strokeWidth="1.5" />
                    <ellipse cx="130" cy="104" rx="64" ry="10" fill="#FAF6EE" />
                    {/* Men's Matte Titanium / Gold Accent Frame */}
                    <path
                      d="M44 52 C44 42, 54 38, 86 38 C114 38, 122 44, 122 60 C122 86, 108 100, 82 100 C56 100, 44 82, 44 52 Z"
                      fill="#F3EADB"
                      fillOpacity="0.16"
                      stroke="#E8C468"
                      strokeWidth="6.5"
                    />
                    <path
                      d="M138 60 C138 44, 146 38, 174 38 C206 38, 216 42, 216 52 C216 82, 204 100, 178 100 C152 100, 138 86, 138 60 Z"
                      fill="#F3EADB"
                      fillOpacity="0.16"
                      stroke="#E8C468"
                      strokeWidth="6.5"
                    />
                    <path d="M120 50 Q130 44 140 50" stroke="#E8C468" strokeWidth="6.5" strokeLinecap="round" />
                    <path d="M40 48 L66 78" stroke="#D4AF37" strokeWidth="5.5" strokeLinecap="round" />
                    <path d="M220 48 L194 78" stroke="#D4AF37" strokeWidth="5.5" strokeLinecap="round" />
                    <circle cx="52" cy="45" r="2.8" fill="#FF7F50" />
                    <circle cx="208" cy="45" r="2.8" fill="#FF7F50" />
                  </svg>
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="text-base font-medium text-[#F3EADB] sm:text-lg">
                      <span className="font-serif italic font-semibold text-[#E8C468]">Men&apos;s</span> Frames
                    </h3>
                    <p className="text-[11px] text-[#CFC4B2]">Wide-Bridge &amp; Titanium</p>
                  </div>
                  <ArrowUpRight size={15} className="text-[#E8C468] transition group-hover:text-[#FF7F50]" />
                </div>
              </Link>

              {/* Computer / Blue-Cut Glasses — Warm Cream Card */}
              <Link
                href={withAudience('/shop?category=blue-light')}
                className={`group relative flex min-h-[104px] origin-center items-center justify-between overflow-hidden rounded-2xl border bg-gradient-to-br from-[#FFFFFF] via-[#FAF6EE] to-[#EDE0C8] p-4 transition-all duration-300 ease-out ${getCardMotionClass(
                  'bluecut',
                  'border-[#D4AF37]/50'
                )}`}
              >
                <div className="relative z-10 pr-2">
                  <h3 className="leading-tight text-[#16261E]">
                    <span className="block font-serif text-lg font-semibold italic text-[#2D493B] sm:text-xl">
                      Computer
                    </span>
                    <span className="block text-sm font-medium sm:text-base">Blue-Cut</span>
                  </h3>
                </div>

                <svg
                  viewBox="0 0 180 110"
                  fill="none"
                  aria-hidden="true"
                  className="-mr-4 -mb-4 h-24 w-36 shrink-0 transition-transform duration-300 group-hover:scale-105"
                >
                  <g transform="rotate(-14 120 40)" opacity="0.55">
                    <rect x="65" y="0" width="118" height="72" rx="8" fill="#D5C6AB" />
                    <rect x="74" y="10" width="18" height="12" rx="2" fill="#FAF6EE" />
                    <rect x="96" y="10" width="18" height="12" rx="2" fill="#FAF6EE" />
                    <rect x="118" y="10" width="18" height="12" rx="2" fill="#FAF6EE" />
                    <rect x="140" y="10" width="18" height="12" rx="2" fill="#FAF6EE" />
                    <rect x="74" y="26" width="22" height="12" rx="2" fill="#FAF6EE" />
                    <rect x="100" y="26" width="22" height="12" rx="2" fill="#FAF6EE" />
                    <rect x="126" y="26" width="22" height="12" rx="2" fill="#FAF6EE" />
                    <rect x="82" y="42" width="54" height="12" rx="2" fill="#FAF6EE" />
                  </g>
                  <g transform="rotate(8 95 66)">
                    <rect x="26" y="44" width="48" height="34" rx="10" fill="#2D493B" fillOpacity="0.16" stroke="#16261E" strokeWidth="5.5" />
                    <rect x="86" y="44" width="48" height="34" rx="10" fill="#2D493B" fillOpacity="0.16" stroke="#16261E" strokeWidth="5.5" />
                    <path d="M74 56 Q80 51 86 56" stroke="#D4AF37" strokeWidth="5" strokeLinecap="round" />
                  </g>
                </svg>
              </Link>
            </div>

            {/* Sub-Column 2: Women (Cream-Gold), Kids (Deep Forest), Contact Lenses (Ivory) */}
            <div className="flex flex-col justify-between gap-3.5 sm:col-span-6">
              {/* WOMEN Card — Warm Cream & Royal Gold Card */}
              <Link
                href="/shop?gender=women"
                className={`group relative flex min-h-[104px] flex-1 origin-center items-center justify-between overflow-hidden rounded-2xl border bg-gradient-to-r from-[#FFFDF9] via-[#F7EFE0] to-[#EAD7B6] p-4 transition-all duration-300 ease-out ${getCardMotionClass(
                  'women',
                  'border-[#D4AF37]/55'
                )}`}
              >
                <div className="relative z-10 pr-2">
                  {audience === 'women' && (
                    <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-[#E55A2B] px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
                      Explore Women <ArrowUpRight size={10} />
                    </span>
                  )}
                  <h3 className="leading-tight text-[#16261E]">
                    <span className="block font-serif text-lg font-semibold italic text-[#9A6B16] sm:text-xl">
                      Women&apos;s
                    </span>
                    <span className="block text-sm font-medium sm:text-base">Eyewear</span>
                  </h3>
                </div>

                <svg
                  viewBox="0 0 155 100"
                  fill="none"
                  aria-hidden="true"
                  className="-mr-2 h-24 w-32 shrink-0 transition-transform duration-300 group-hover:scale-105"
                >
                  <defs>
                    <linearGradient id="womenRoseCoralTint" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FF7F50" stopOpacity="0.38" />
                      <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.28" />
                    </linearGradient>
                  </defs>
                  <g transform="rotate(12 85 52)">
                    <path
                      d="M24 38 C32 28, 72 28, 74 48 C74 68, 56 76, 40 72 C24 68, 20 48, 24 38 Z"
                      fill="url(#womenRoseCoralTint)"
                      stroke="#B8862D"
                      strokeWidth="4.5"
                    />
                    <path
                      d="M88 48 C90 28, 130 28, 138 38 C142 48, 138 68, 122 72 C106 76, 88 68, 88 48 Z"
                      fill="url(#womenRoseCoralTint)"
                      stroke="#B8862D"
                      strokeWidth="4.5"
                    />
                    <path d="M74 44 Q81 36 88 44" stroke="#B8862D" strokeWidth="4" strokeLinecap="round" />
                  </g>
                </svg>
              </Link>

              {/* KIDS Card — Deep Forest Green + Burnt Coral Frame */}
              <Link
                href="/shop?gender=kids"
                className={`group relative flex min-h-[104px] flex-1 origin-center items-center justify-between overflow-hidden rounded-2xl border bg-gradient-to-r from-[#233D30] via-[#1B2F25] to-[#16261E] p-4 transition-all duration-300 ease-out ${getCardMotionClass(
                  'kids',
                  'border-[#D4AF37]/50'
                )}`}
              >
                <div className="relative z-10 pr-2">
                  {audience === 'kids' && (
                    <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-[#E55A2B] px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
                      Explore Kids <ArrowUpRight size={10} />
                    </span>
                  )}
                  <h3 className="leading-tight text-[#F3EADB]">
                    <span className="block font-serif text-lg font-semibold italic text-[#FF7F50] sm:text-xl">
                      Kids
                    </span>
                    <span className="block text-sm font-medium sm:text-base">Frames</span>
                  </h3>
                </div>

                <svg
                  viewBox="0 0 155 105"
                  fill="none"
                  aria-hidden="true"
                  className="-mr-3 -mb-2 h-24 w-32 shrink-0 transition-transform duration-300 group-hover:scale-105"
                >
                  <g transform="rotate(10 85 52)">
                    <circle cx="52" cy="52" r="21" fill="#F3EADB" fillOpacity="0.18" stroke="#FF7F50" strokeWidth="5.5" />
                    <circle cx="106" cy="52" r="21" fill="#F3EADB" fillOpacity="0.18" stroke="#FF7F50" strokeWidth="5.5" />
                    <path d="M73 48 Q79 42 85 48" stroke="#E8C468" strokeWidth="4.5" strokeLinecap="round" />
                    <path d="M31 46 L14 34" stroke="#E8C468" strokeWidth="4.5" strokeLinecap="round" />
                  </g>
                </svg>
              </Link>

              {/* Contact Lenses — Cream & Emerald Hydrogel Theme */}
              <Link
                href="/shop?category=contact-lenses"
                className={`group relative flex min-h-[104px] flex-1 origin-center items-center justify-between overflow-hidden rounded-2xl border bg-gradient-to-r from-[#FFFFFF] via-[#FAF6EE] to-[#ECE0CA] p-4 transition-all duration-300 ease-out ${getCardMotionClass(
                  'contacts',
                  'border-[#D4AF37]/50'
                )}`}
              >
                <div className="relative z-10 pr-2">
                  <h3 className="leading-tight text-[#16261E]">
                    <span className="block font-serif text-lg font-semibold italic text-[#2D493B] sm:text-xl">
                      Contact
                    </span>
                    <span className="block text-sm font-medium sm:text-base">Lenses</span>
                  </h3>
                </div>

                <svg
                  viewBox="0 0 150 105"
                  fill="none"
                  aria-hidden="true"
                  className="-mr-3 -mb-3 h-24 w-32 shrink-0 transition-transform duration-300 group-hover:scale-105"
                >
                  <defs>
                    <radialGradient id="eyzoraHydrogelLens" cx="45%" cy="35%" r="65%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                      <stop offset="55%" stopColor="#9CD1BE" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#2D493B" stopOpacity="0.72" />
                    </radialGradient>
                    <linearGradient id="eyzoraGoldPedestalFinger" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#9A6B16" stopOpacity="0.75" />
                    </linearGradient>
                  </defs>
                  <path d="M46 105 C56 76, 98 64, 134 84 L145 105 Z" fill="url(#eyzoraGoldPedestalFinger)" />
                  <ellipse cx="90" cy="64" rx="40" ry="18" fill="#2D493B" fillOpacity="0.16" />
                  <path
                    d="M48 54 C48 24, 132 24, 132 54 C132 72, 48 72, 48 54 Z"
                    fill="url(#eyzoraHydrogelLens)"
                    stroke="#2D493B"
                    strokeWidth="2"
                  />
                  <ellipse cx="90" cy="56" rx="39" ry="14" fill="none" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="1.5" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
