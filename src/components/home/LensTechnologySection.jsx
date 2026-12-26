'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Layers, ArrowRight } from 'lucide-react';
import { LENS_TECHNOLOGIES } from '../../data/categories';
import { formatPrice } from '../../utils/formatPrice';
import SectionHeading from '../common/SectionHeading';

export default function LensTechnologySection() {
  const [selectedId, setSelectedId] = useState(LENS_TECHNOLOGIES[1].id);
  const activeLens = LENS_TECHNOLOGIES.find((l) => l.id === selectedId) || LENS_TECHNOLOGIES[0];

  return (
    <section id="lens-technology" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Ophthalmic Engineering"
        title="Precision Lenses"
        accentWord="Crafted in Our Lab"
        subtitle="Select your visual lifestyle to inspect multi-layer coatings, thickness index, and optical clarity."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          {LENS_TECHNOLOGIES.map((lens, idx) => {
            const selected = lens.id === selectedId;
            return (
              <button
                key={lens.id}
                type="button"
                onClick={() => setSelectedId(lens.id)}
                className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                  selected
                    ? 'border-[#D4AF37] bg-[#2D493B] text-[#F3EADB] shadow-lg ring-1 ring-[#D4AF37]/60'
                    : 'border-[#355545] bg-[#1F352A] text-[#F3EADB] hover:border-[#D4AF37]/60'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-luxury text-xs font-bold ${
                      selected ? 'bg-[#E55A2B] text-white' : 'border border-[#D4AF37]/40 bg-[#16261E] text-[#E8C468]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div>
                    <span className="inline-block font-luxury text-[10px] font-bold tracking-widest text-[#E8C468] uppercase">
                      {lens.badge}
                    </span>
                    <p className="mt-0.5 text-base font-semibold">{lens.name}</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#FF7F50]">
                  {lens.priceDelta === 0 ? 'Included' : `+${formatPrice(lens.priceDelta)}`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Optical Lab Card with Multi-Layer Lens Cross-Section SVG */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#233C2F] to-[#1A2D23] p-6 shadow-2xl sm:p-8 lg:col-span-7">
          <div className="grid items-center gap-6 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3 py-1 text-xs font-bold text-[#E8C468]">
                  <Layers size={14} /> {activeLens.badge}
                </span>
                <span className="font-luxury text-xs font-bold text-[#FF7F50]">
                  {activeLens.priceDelta === 0 ? 'Complimentary' : `+${formatPrice(activeLens.priceDelta)}`}
                </span>
              </div>

              <h3 className="mt-4 font-luxury text-2xl font-semibold text-gold-gradient sm:text-3xl">
                {activeLens.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#CFC4B2]">{activeLens.summary}</p>
            </div>

            {/* Interactive 4-Layer Optical Lens Coating Diagram */}
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#D4AF37]/25 bg-[#16261E] p-4 sm:col-span-5">
              <svg viewBox="0 0 220 140" className="h-28 w-full" aria-hidden="true">
                {/* Layer 4: Backside AR */}
                <ellipse cx="110" cy="108" rx="76" ry="14" fill="#2D493B" stroke="#D4AF37" strokeWidth="1.2" />
                {/* Layer 3: 1.60 Core */}
                <ellipse cx="110" cy="84" rx="76" ry="14" fill="#F3EADB" fillOpacity="0.9" stroke="#D4AF37" strokeWidth="1.5" />
                {/* Layer 2: Blue-Cut / UV Filter */}
                <ellipse cx="110" cy="60" rx="76" ry="14" fill="#FF7F50" fillOpacity="0.35" stroke="#FF7F50" strokeWidth="1.5" />
                {/* Layer 1: Hydrophobic Hard Coat */}
                <ellipse cx="110" cy="36" rx="76" ry="14" fill="#D4AF37" fillOpacity="0.28" stroke="#F2D680" strokeWidth="1.5" />
                {/* Light Beam */}
                <path d="M110 8 V126" stroke="#F2D680" strokeWidth="1.5" strokeDasharray="3 3" />
              </svg>
              <span className="mt-1 font-luxury text-[10px] font-bold tracking-widest text-[#E8C468] uppercase">
                4-Layer German Optical Stack
              </span>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {activeLens.specs.map((spec) => (
              <div key={spec} className="rounded-2xl border border-[#D4AF37]/25 bg-[#16261E] p-3.5">
                <Check size={15} className="text-[#FF7F50]" />
                <p className="mt-2 text-xs font-medium text-[#F3EADB]">{spec}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#D4AF37]/25 pt-5">
            <p className="text-xs text-[#CFC4B2]">
              Custom edged to your Pupillary Distance (PD) within ±0.2 mm accuracy.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#FF7F50]"
            >
              Configure with a Frame <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
