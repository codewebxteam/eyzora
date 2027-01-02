'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Glasses, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import EyewearVisual from '../common/EyewearVisual';
import SectionRefTag from './SectionRefTag';

const FILTER_TABS = [
  { id: 'all', label: 'All Frames (8)' },
  { id: 'shapes', label: 'By Shape (6)' },
  { id: 'rims', label: 'Rim Styles (3)' },
];

const FRAME_TYPES = [
  {
    id: 'square',
    group: 'shape',
    title: 'Square',
    subtitle: 'Full Rim · Bold Acetate',
    tag: 'Sharp Angles',
    visualShape: 'Square',
    frameColor: '#2B1B12',
    lensTint: 'rgba(218, 232, 240, 0.25)',
    href: '/shop?shape=Square',
  },
  {
    id: 'round',
    group: 'shape',
    title: 'Round',
    subtitle: '11g Titanium Wire',
    tag: 'Iconic Retro',
    visualShape: 'Round',
    frameColor: '#B88928',
    lensTint: 'rgba(218, 232, 240, 0.26)',
    href: '/shop?shape=Round',
  },
  {
    id: 'aviator',
    group: 'shape',
    title: 'Aviator',
    subtitle: 'Double-Bridge Pilot',
    tag: 'Zero-Glare',
    visualShape: 'Aviator',
    frameColor: '#16261E',
    lensTint: 'rgba(212, 132, 62, 0.42)',
    href: '/shop?shape=Aviator',
  },
  {
    id: 'cateye',
    group: 'shape',
    title: 'Cat-Eye',
    subtitle: 'Upswept Sculpted Lift',
    tag: 'Editorial Fit',
    visualShape: 'Cat-Eye',
    frameColor: '#8B3A1E',
    lensTint: 'rgba(240, 214, 198, 0.3)',
    href: '/shop?shape=Cat-Eye',
  },
  {
    id: 'rectangle',
    group: 'shape',
    title: 'Rectangle',
    subtitle: 'Slim Executive Profile',
    tag: 'Office & Screen',
    visualShape: 'Rectangle',
    frameColor: '#1F352A',
    lensTint: 'rgba(130, 185, 225, 0.24)',
    href: '/shop?shape=Rectangle',
  },
  {
    id: 'geometric',
    group: 'shape',
    title: 'Geometric',
    subtitle: 'Hexagon Gold Wire',
    tag: 'Modern Edge',
    visualShape: 'Geometric',
    frameColor: '#C9962B',
    lensTint: 'rgba(212, 175, 55, 0.16)',
    href: '/shop?shape=Geometric',
  },
  {
    id: 'halfrim',
    group: 'rim',
    title: 'Half Rim',
    subtitle: 'Suspended Browline',
    tag: 'Semi-Rimless',
    visualShape: 'Half Rim',
    frameColor: '#16261E',
    lensTint: 'rgba(218, 232, 240, 0.25)',
    href: '/shop?frameType=Half+Rim',
  },
  {
    id: 'rimless',
    group: 'rim',
    title: 'Rimless',
    subtitle: '9g Drill-Mount Minimal',
    tag: 'Featherlight',
    visualShape: 'Rimless',
    frameColor: '#C9962B',
    lensTint: 'rgba(210, 235, 245, 0.3)',
    href: '/shop?frameType=Rimless',
  },
];

const FULL_RIM_CARD = {
  id: 'fullrim',
  group: 'rim',
  title: 'Full Rim',
  subtitle: 'All-Around Frame Support',
  tag: 'High Power Friendly',
  visualShape: 'Square',
  frameColor: '#16261E',
  lensTint: 'rgba(218, 232, 240, 0.25)',
  href: '/shop?frameType=Full+Rim',
};

export default function ShopByFrameSection() {
  const { websiteConfig } = useStore();
  const [tab, setTab] = useState('all');

  const sourceFrames =
    Array.isArray(websiteConfig?.frameTypeCards) && websiteConfig.frameTypeCards.length > 0
      ? websiteConfig.frameTypeCards
      : FRAME_TYPES;

  const visibleCards =
    tab === 'shapes'
      ? sourceFrames.filter((item) => item.group === 'shape')
      : tab === 'rims'
      ? [FULL_RIM_CARD, ...sourceFrames.filter((item) => item.group === 'rim')]
      : sourceFrames;

  return (
    <section
      id="shop-by-frame"
      data-section="Shop by Frame"
      aria-labelledby="shop-by-frame-heading"
      className="relative scroll-mt-28 overflow-x-clip border-y border-[#D4AF37]/30 bg-gradient-to-b from-[#16261E] via-[#1B2F25] to-[#16261E] py-10 sm:scroll-mt-36 sm:py-14"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionRefTag num="05" label="Shop by Frame" sectionId="shop-by-frame" />

        {/* Header + Frame Type Filter Tabs */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 font-luxury text-[10px] font-bold tracking-[0.24em] text-[#E8C468] uppercase sm:text-[11px]">
              <Sparkles size={11} className="text-[#FF7F50]" />{' '}
              {websiteConfig?.frameEyebrow || 'Precision Silhouettes'}
            </p>
            <h2
              id="shop-by-frame-heading"
              className="mt-1 font-sans text-2xl font-semibold tracking-tight text-[#F3EADB] sm:text-4xl"
            >
              {websiteConfig?.frameTitle || 'Shop by'}{' '}
              <span className="font-serif italic text-[#E8C468]">
                {websiteConfig?.frameAccent || 'Frame Type'}
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter frame display"
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#D4AF37]/50 bg-[#121F18] p-1 shadow-md"
          >
            {FILTER_TABS.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition sm:px-4 sm:text-xs ${
                    active
                      ? 'bg-[#E55A2B] font-bold text-white shadow-xs'
                      : 'text-[#CFC4B2] hover:text-[#E8C468]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Frame Grid: 2 Cols Phone, 3/4 Cols Desktop */}
        <div
          className={`mt-6 grid gap-3 sm:mt-8 sm:gap-4 ${
            tab === 'rims'
              ? 'grid-cols-1 sm:grid-cols-3'
              : tab === 'shapes'
              ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
              : 'grid-cols-2 sm:grid-cols-4'
          }`}
        >
          {visibleCards.map((frame) => (
            <Link
              key={frame.id}
              href={frame.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#1F352A] shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[#FF7F50] hover:shadow-2xl sm:rounded-3xl"
            >
              {/* Warm Ivory Frame Showcase Stage */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#D4AF37]/30 bg-gradient-to-b from-[#FFFFFF] via-[#FAF6EE] to-[#EFE3CE] p-3 sm:p-4">
                <span className="absolute top-2 left-2 z-10 rounded-full border border-[#D4AF37]/45 bg-[#16261E] px-2 py-0.5 font-luxury text-[8.5px] font-bold tracking-wider text-[#E8C468] uppercase sm:top-2.5 sm:left-2.5 sm:text-[9.5px]">
                  {frame.tag}
                </span>

                <div className="flex h-full w-full items-center justify-center pt-2 transition-transform duration-300 group-hover:scale-105">
                  <EyewearVisual
                    shape={frame.visualShape}
                    frameColor={frame.frameColor}
                    lensTint={frame.lensTint}
                    className="h-full max-h-[82px] w-full max-w-[175px]"
                  />
                </div>
              </div>

              {/* Frame Label & Link Footer */}
              <div className="flex flex-1 items-center justify-between gap-2 px-3 py-3 sm:px-4 sm:py-3.5">
                <div className="min-w-0">
                  <h3 className="truncate font-display text-base font-semibold text-[#F3EADB] transition group-hover:text-[#E8C468] sm:text-lg">
                    {frame.title}
                  </h3>
                  <p className="truncate text-[10.5px] text-[#CFC4B2] sm:text-xs">{frame.subtitle}</p>
                </div>

                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#16261E] text-[#E8C468] transition group-hover:border-[#E55A2B] group-hover:bg-[#E55A2B] group-hover:text-white sm:h-8 sm:w-8">
                  <ArrowUpRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Subtle Browse All Link */}
        <div className="mt-6 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#121F18] px-5 py-2 text-xs font-bold text-[#E8C468] transition hover:border-[#E55A2B] hover:bg-[#E55A2B] hover:text-white"
          >
            <Glasses size={14} /> Compare All Frame Styles in Shop <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}
