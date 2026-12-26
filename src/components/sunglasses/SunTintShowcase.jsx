'use client';

import { useState } from 'react';
import { Sun, Shield, Car } from 'lucide-react';

const SUN_TINTS = [
  {
    id: 'amber',
    name: 'Amber Driving Polarized',
    vlt: '18% Light Transmission',
    swatch: '#B86B28',
    bestFor: 'Highway driving, harsh midday sun & depth contrast',
    icon: Car,
  },
  {
    id: 'slate',
    name: 'Obsidian Slate Polarized',
    vlt: '12% Light Transmission',
    swatch: '#2C343E',
    bestFor: 'True-to-life color accuracy at beaches & open water',
    icon: Sun,
  },
  {
    id: 'emerald',
    name: 'Forest G-15 Polarized',
    vlt: '15% Light Transmission',
    swatch: '#234B3A',
    bestFor: 'Outdoor sports, bright city walks & zero eye fatigue',
    icon: Shield,
  },
];

export default function SunTintShowcase() {
  const [activeId, setActiveId] = useState(SUN_TINTS[0].id);
  const current = SUN_TINTS.find((t) => t.id === activeId) || SUN_TINTS[0];

  return (
    <section className="rounded-3xl border border-[#D4AF37]/35 bg-[#1F352A] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#355545] pb-5">
        <div>
          <p className="font-luxury text-[11px] font-bold tracking-widest text-[#E8C468] uppercase">
            UV400 Polarized Optics
          </p>
          <h2 className="mt-1 font-luxury text-2xl font-semibold text-[#F3EADB]">
            Choose Your Polarized Sun Tint
          </h2>
        </div>
        <span className="rounded-full bg-[#E55A2B] px-3.5 py-1 text-xs font-bold text-white">
          Prescription Sun Ready
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {SUN_TINTS.map((tint) => {
          const Icon = tint.icon;
          const active = tint.id === activeId;
          return (
            <button
              key={tint.id}
              type="button"
              onClick={() => setActiveId(tint.id)}
              className={`rounded-2xl border p-5 text-left transition ${
                active
                  ? 'border-[#D4AF37] bg-[#2D493B] ring-1 ring-[#D4AF37]'
                  : 'border-[#355545] bg-[#16261E] hover:border-[#D4AF37]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="h-8 w-8 rounded-full border-2 border-[#F3EADB]" style={{ backgroundColor: tint.swatch }} />
                <Icon size={16} className="text-[#FF7F50]" />
              </div>
              <h3 className="mt-3 font-luxury text-base font-bold text-[#F3EADB]">{tint.name}</h3>
              <p className="mt-0.5 text-[11px] font-semibold text-[#E8C468]">{tint.vlt}</p>
              <p className="mt-2 text-xs text-[#CFC4B2]">{tint.bestFor}</p>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-[#CFC4B2]">
        Active preview: <strong className="text-[#E8C468]">{current.name}</strong> — blocks 99.9% horizontal road &amp; water glare with backside anti-bounce AR coating.
      </p>
    </section>
  );
}
