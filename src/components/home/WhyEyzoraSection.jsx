'use client';

import Link from 'next/link';
import { Sparkles, ShoppingBag, MessageCircleHeart, MapPin, ArrowUpRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import SectionRefTag from './SectionRefTag';

const PILLAR_ICONS = [Sparkles, ShoppingBag, MessageCircleHeart, MapPin];

const WHY_PILLARS = [
  {
    num: '01',
    title: 'Premium style',
    description: 'Frames for every mood & moment.',
    href: '/shop',
    tag: '140+ Frames',
  },
  {
    num: '02',
    title: 'Easy shopping',
    description: 'Simple browsing & COD checkout.',
    href: '/cart',
    tag: 'Quick Order',
  },
  {
    num: '03',
    title: 'Personal support',
    description: 'Optician & WhatsApp frame help.',
    href: '/contact',
    tag: 'Live Support',
  },
  {
    num: '04',
    title: 'India & Global',
    description: 'Doorstep delivery in India & worldwide.',
    href: '/track-order',
    tag: 'Worldwide',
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
      : WHY_PILLARS.map((p, idx) => ({
          ...p,
          icon: PILLAR_ICONS[idx % PILLAR_ICONS.length],
        }));

  return (
    <section
      id="why-eyzora"
      data-section="Why Eyzora"
      aria-labelledby="why-eyzora-heading"
      className="relative scroll-mt-28 overflow-hidden border-t border-[#D4AF37]/30 bg-[#16261E] py-8 sm:scroll-mt-36 sm:py-11"
    >
      {/* Subtle Ambient Gold Highlight */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-40 w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="19" label="Why Eyzora" sectionId="why-eyzora" />

        {/* Compact Highlighted Header Strip */}
        <div className="mb-5 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#D4AF37]" />
              <span className="font-luxury text-[10px] font-bold tracking-[0.26em] text-[#E8C468] uppercase">
                {websiteConfig?.whyEyebrow || 'Why Eyzora'}
              </span>
            </div>
            <h2
              id="why-eyzora-heading"
              className="mt-1.5 font-display text-2xl font-semibold text-[#F3EADB] sm:text-3xl"
            >
              {websiteConfig?.whyTitleLine1 || 'Clear vision.'}{' '}
              <span className="italic text-gold-gradient">
                {websiteConfig?.whyTitleLine2 || 'Confident you.'}
              </span>
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#1E3328] px-4 py-1.5 text-[11px] font-bold tracking-[0.12em] text-[#F3EADB] uppercase transition hover:border-[#E55A2B] hover:bg-[#E55A2B] hover:text-white"
          >
            Explore Collection <ArrowUpRight size={13} />
          </Link>
        </div>

        {/* Highlighted 4-Pillar Editorial Divider Ribbon (Compact, Zero Tall Boxes) */}
        <div className="grid grid-cols-1 divide-y divide-[#D4AF37]/20 border-y border-[#D4AF37]/35 bg-gradient-to-r from-[#1A2E24]/90 via-[#13211A]/95 to-[#1A2E24]/90 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {pillars.map((item, idx) => {
            const Icon = item.icon || Sparkles;
            return (
              <Link
                key={item.num || idx}
                href={item.href}
                className="group relative flex items-start gap-3.5 px-4 py-4 transition-colors duration-200 hover:bg-[#1F362A]/90 sm:px-5 sm:py-5"
              >
                {/* Top Active Gold Accent Line on Hover */}
                <span className="pointer-events-none absolute top-0 right-4 left-4 h-[2px] scale-x-0 bg-gradient-to-r from-[#E55A2B] to-[#E8C468] transition-transform duration-300 group-hover:scale-x-100" />

                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#E55A2B]/15 text-[#FF7F50] transition group-hover:border-[#E55A2B] group-hover:bg-[#E55A2B] group-hover:text-white">
                  <Icon size={16} />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-luxury text-[10px] font-bold tracking-[0.18em] text-[#E8C468] uppercase">
                      {item.num} · {item.tag}
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="shrink-0 text-[#8CA094] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF7F50]"
                    />
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#F3EADB] transition group-hover:text-[#E8C468]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-[#CFC4B2]">{item.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
