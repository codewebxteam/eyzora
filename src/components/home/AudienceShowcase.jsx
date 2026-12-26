'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Shield } from 'lucide-react';
import { AUDIENCE_COLLECTIONS } from '../../data/categories';
import SectionHeading from '../common/SectionHeading';
import EyewearVisual from '../common/EyewearVisual';

const AUDIENCE_PHOTOS = {
  men: '/home-images/ifr6lmn12zvjzccoydbk.webp',
  women: '/home-images/zwkzsk1cuhkroejq7eev.webp',
  kids: '/home-images/ldu3ry8uqw4nrchxwjty.webp',
};

const AUDIENCE_SPECS = {
  men: ['140–145 mm Wide Bridge', '5-Barrel German Hinges', 'Driving Polarized Ready'],
  women: ['Featherlight 10g Titanium', 'Sculpted Cheekbone Lift', 'Rose-Gold & Tortoise'],
  kids: ['180° Bendable TR90 Arms', 'Shatterproof Polycarbonate', 'Free Blue-Cut Coating'],
};

export default function AudienceShowcase() {
  const [activeId, setActiveId] = useState(AUDIENCE_COLLECTIONS[0].id);
  const current = AUDIENCE_COLLECTIONS.find((a) => a.id === activeId) || AUDIENCE_COLLECTIONS[0];

  return (
    <section className="relative overflow-hidden bg-[#16261E] py-14 sm:py-20">
      {/* Decorative subtle golden radial ring */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full border border-[#D4AF37]/15" />
      <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full border border-[#D4AF37]/10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Shop By Wearer"
          title="Curated Eyewear for"
          accentWord="Every Generation"
          subtitle="Select a collection to preview silhouette proportions, bridge ergonomics, and signature frames."
        />

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left Interactive Chapter List */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-5">
            {AUDIENCE_COLLECTIONS.map((item, idx) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`group relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                    active
                      ? 'border-[#D4AF37] bg-gradient-to-r from-[#2D493B] to-[#21382C] shadow-xl'
                      : 'border-[#355545] bg-[#1C3026]/80 hover:border-[#D4AF37]/50'
                  }`}
                >
                  {active && (
                    <span className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#D4AF37] to-[#FF7F50]" />
                  )}

                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-luxury text-[11px] font-bold tracking-[0.22em] uppercase ${
                        active ? 'text-[#E8C468]' : 'text-[#9BB0A3]'
                      }`}
                    >
                      0{idx + 1} · {item.title} Collection
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        active
                          ? 'bg-[#E55A2B] text-white'
                          : 'border border-[#3B5C4B] bg-[#16261E] text-[#CFC4B2]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <div className="mt-3 flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-luxury text-2xl font-semibold text-[#F3EADB]">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#CFC4B2]">{item.subtitle}</p>
                    </div>
                    <ArrowRight
                      size={16}
                      className={`shrink-0 transition-transform ${
                        active ? 'translate-x-1 text-[#FF7F50]' : 'text-[#6F8E7D] group-hover:text-[#E8C468]'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Editorial Spotlight Stage */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-[#1F352A] shadow-2xl lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={AUDIENCE_PHOTOS[current.id]}
                alt={`${current.title} Eyewear Spotlight`}
                className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16261E] via-[#16261E]/25 to-transparent" />

              {/* Floating Cream Frame Pedestal Inset */}
              <div className="absolute bottom-4 left-4 hidden items-center gap-3 rounded-2xl border border-[#D4AF37]/50 bg-[#F3EADB] p-3 shadow-xl sm:flex">
                <div className="h-14 w-24">
                  <EyewearVisual
                    shape={current.shape}
                    frameColor={current.color}
                    lensTint="rgba(45, 73, 59, 0.18)"
                    showShadow={false}
                  />
                </div>
                <div className="pr-2">
                  <p className="font-luxury text-[10px] font-bold tracking-wider text-[#9A6B16] uppercase">
                    Signature Fit
                  </p>
                  <p className="text-xs font-bold text-[#1E3328]">{current.shape} Silhouette</p>
                </div>
              </div>

              <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#16261E]/90 px-3.5 py-1 text-[11px] font-semibold text-[#E8C468] backdrop-blur-sm">
                <Sparkles size={12} className="text-[#FF7F50]" /> {current.badge}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 p-6">
              <div className="flex flex-wrap gap-2">
                {AUDIENCE_SPECS[current.id].map((spec) => (
                  <span
                    key={spec}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#3B5C4B] bg-[#16261E] px-3 py-1 text-[11px] font-medium text-[#F3EADB]"
                  >
                    <Shield size={11} className="text-[#E8C468]" /> {spec}
                  </span>
                ))}
              </div>

              <Link
                href={current.path}
                className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-6 py-3 text-xs font-bold text-white shadow-lg shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50]"
              >
                Shop {current.title} <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
