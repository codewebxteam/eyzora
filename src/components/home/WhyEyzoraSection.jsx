'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ShoppingBag, MessageCircleHeart, MapPin, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import SectionRefTag from './SectionRefTag';

const PILLAR_ICONS = [Sparkles, ShoppingBag, MessageCircleHeart, MapPin];

const WHY_PILLARS = [
  {
    num: '01',
    title: 'Premium style',
    description: 'Frames for every mood and moment.',
    href: '/shop',
    icon: Sparkles,
    tag: '140+ Curated Frames',
  },
  {
    num: '02',
    title: 'Easy shopping',
    description: 'Simple browsing and secure checkout.',
    href: '/cart',
    icon: ShoppingBag,
    tag: 'Simple COD Checkout',
  },
  {
    num: '03',
    title: 'Personal support',
    description: 'Get help choosing the right frame.',
    href: '/contact',
    icon: MessageCircleHeart,
    tag: 'Optician & WhatsApp Help',
  },
  {
    num: '04',
    title: 'Made for India',
    description: 'Delivery across India.',
    href: '/track-order',
    icon: MapPin,
    tag: 'Pan-India Shipping',
  },
];

export default function WhyEyzoraSection() {
  const { websiteConfig } = useStore();
  const pillars =
    Array.isArray(websiteConfig?.whyPillars) && websiteConfig.whyPillars.length > 0
      ? websiteConfig.whyPillars.map((p, idx) => ({
          ...p,
          icon: PILLAR_ICONS[idx % PILLAR_ICONS.length],
          href: p.href || WHY_PILLARS[idx]?.href || '/shop',
        }))
      : WHY_PILLARS;

  const [activeIdx, setActiveIdx] = useState(0);
  const current = pillars[activeIdx] || pillars[0];
  const ActiveIcon = current.icon || Sparkles;

  return (
    <section
      id="why-eyzora"
      data-section="Why Eyzora"
      aria-labelledby="why-eyzora-heading"
      className="relative scroll-mt-28 overflow-hidden border-t border-[#D4AF37]/30 bg-[#16261E] py-16 sm:scroll-mt-36 sm:py-24"
    >
      {/* Subtle Ambient Golden Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/4 h-80 w-80 -translate-y-1/2 rounded-full bg-[#D4AF37]/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="10" label="Why Eyzora" sectionId="why-eyzora" />
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Typography + Circular Precision Optical Aperture Dial (No Cards) */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#D4AF37]" />
              <span className="font-luxury text-[11px] font-bold tracking-[0.28em] text-[#E8C468] uppercase">
                {websiteConfig?.whyEyebrow || 'Why Eyzora'}
              </span>
            </div>

            <h2
              id="why-eyzora-heading"
              className="mt-3 font-display text-4xl leading-[1.05] font-semibold text-[#F3EADB] sm:text-5xl"
            >
              {websiteConfig?.whyTitleLine1 || 'Clear vision.'}{' '}
              <span className="block italic text-gold-gradient">
                {websiteConfig?.whyTitleLine2 || 'Confident you.'}
              </span>
            </h2>

            {/* Circular Optometrist Trial-Lens Aperture Ring */}
            <div className="mt-9 flex justify-center lg:justify-start">
              <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-[#D4AF37]/45 p-4 sm:h-72 sm:w-72">
                {/* Rotating / Dashed Outer Optical Degree Ring */}
                <svg
                  viewBox="0 0 240 240"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-700"
                  style={{ transform: `rotate(${activeIdx * 45}deg)` }}
                >
                  <circle
                    cx="120"
                    cy="120"
                    r="112"
                    fill="none"
                    stroke="#D4AF37"
                    strokeOpacity="0.35"
                    strokeWidth="1"
                    strokeDasharray="3 7"
                  />
                  <circle cx="120" cy="8" r="3.5" fill="#FF7F50" />
                  <circle cx="232" cy="120" r="2.5" fill="#E8C468" />
                </svg>

                {/* Inner Focal Circle */}
                <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full border border-[#D4AF37]/30 bg-gradient-to-b from-[#1F352A]/85 to-[#13211A]/90 px-6 text-center shadow-2xl">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E55A2B]/15 text-[#FF7F50]">
                    <ActiveIcon size={18} />
                  </span>
                  <span className="mt-2 font-luxury text-[10px] font-bold tracking-[0.22em] text-[#E8C468] uppercase">
                    {current.num} · {current.tag}
                  </span>
                  <p className="mt-1.5 font-display text-2xl font-semibold text-[#F3EADB]">
                    {current.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#CFC4B2]">{current.description}</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Open Editorial Typographic Ledger Rows (Zero Cards / Zero Boxes) */}
          <div className="lg:col-span-7">
            <div className="border-t border-[#D4AF37]/30">
              {pillars.map((item, idx) => {
                const isActive = idx === activeIdx;
                const Icon = item.icon || Sparkles;
                return (
                  <div
                    key={item.num}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className={`group relative cursor-pointer border-b py-6 transition-all duration-300 sm:py-7 ${
                      isActive ? 'border-[#FF7F50]' : 'border-[#D4AF37]/25 hover:border-[#D4AF37]/65'
                    }`}
                  >
                    {/* Animated Left Progress Hairline */}
                    <span
                      className={`absolute top-0 bottom-0 left-0 w-[3px] rounded-full transition-all duration-300 ${
                        isActive ? 'bg-[#E55A2B] opacity-100' : 'opacity-0'
                      }`}
                    />

                    <div className="flex flex-col justify-between gap-3 pl-4 sm:flex-row sm:items-center sm:gap-6 sm:pl-6">
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={`font-luxury text-xs font-bold tracking-widest transition ${
                            isActive ? 'text-[#FF7F50]' : 'text-[#8CA094]'
                          }`}
                        >
                          {item.num}
                        </span>
                        <div>
                          <h3
                            className={`font-display text-2xl font-semibold transition sm:text-3xl ${
                              isActive ? 'text-[#E8C468]' : 'text-[#F3EADB] group-hover:text-[#E8C468]'
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs text-[#CFC4B2] sm:text-sm">{item.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 pl-8 sm:justify-end sm:pl-0">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase transition ${
                            isActive ? 'text-[#F3EADB]' : 'text-[#7F988A]'
                          }`}
                        >
                          <Icon size={13} className={isActive ? 'text-[#FF7F50]' : 'text-[#9BB0A3]'} />
                          {item.tag}
                        </span>

                        <Link
                          href={item.href}
                          aria-label={`Explore ${item.title}`}
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                            isActive
                              ? 'bg-[#E55A2B] text-white'
                              : 'border border-[#D4AF37]/35 text-[#E8C468] hover:border-[#E55A2B] hover:bg-[#E55A2B] hover:text-white'
                          }`}
                        >
                          <ArrowRight size={15} />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
