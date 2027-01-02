'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import SectionRefTag from './SectionRefTag';

const CRAFT_PANELS = [
  {
    src: '/home-images/posters/poster-packaging-luxe.jpg',
    alt: 'Eyzora Signature Leather Case & Frames Flatlay',
    tag: 'Signature Kit',
    title: 'Atelier Case & Cloth',
    href: '/shop',
    span: 'sm:col-span-2 lg:col-span-6',
  },
  {
    src: '/home-images/posters/poster-craft-hinge.jpg',
    alt: '5-Barrel Engraved Gold Titanium Hinge Craft',
    tag: 'Cured Acetate',
    title: '5-Barrel Hinge Craft',
    href: '/eyeglasses',
    span: 'lg:col-span-3',
  },
  {
    src: '/home-images/posters/poster-titanium-craft.jpg',
    alt: 'Featherlight Gold Japanese Titanium Round Frame',
    tag: '11g Titanium',
    title: 'Beta-Titanium Wire',
    href: '/eyeglasses',
    span: 'lg:col-span-3',
  },
];

export default function FrameCraftVisualShowcase() {
  const { websiteConfig } = useStore();
  const panels =
    Array.isArray(websiteConfig?.craftPanels) && websiteConfig.craftPanels.length > 0
      ? websiteConfig.craftPanels
      : CRAFT_PANELS;

  return (
    <section
      id="material-craft"
      data-section="Craft & Packaging"
      aria-label="Material Craft and Luxury Packaging Showcase"
      className="relative scroll-mt-28 border-y border-[#D4AF37]/30 bg-[#16261E] py-10 sm:scroll-mt-36 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="15" label="Craft & Packaging" sectionId="material-craft" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {panels.map((panel, idx) => (
            <Link
              key={`${panel.title}-${idx}`}
              href={panel.href || '/shop'}
              className={`group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#0F1B15] shadow-xl transition duration-300 hover:border-[#FF7F50] sm:aspect-[16/10] sm:rounded-3xl lg:aspect-auto lg:h-[300px] ${
                panel.span || (idx === 0 ? 'sm:col-span-2 lg:col-span-6' : 'lg:col-span-3')
              }`}
            >
              <img
                src={panel.src}
                alt={panel.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1712]/90 via-transparent to-transparent" />

              <span className="absolute top-3.5 left-3.5 rounded-full border border-[#D4AF37]/55 bg-[#16261E]/85 px-3 py-0.5 font-luxury text-[10px] font-bold tracking-wider text-[#E8C468] uppercase backdrop-blur-xs">
                {panel.tag}
              </span>

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-semibold text-[#F3EADB] sm:text-2xl">
                  {panel.title}
                </h2>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E55A2B] text-white transition group-hover:bg-[#FF7F50]">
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
