'use client';

import Link from 'next/link';
import { Quote, Award, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const FOUNDER_PILLARS = [
  { label: '0.01D Precision', detail: 'Every Rx optometrist-verified before edging' },
  { label: 'German Coatings', detail: '420nm Blue-Cut & anti-glare standard' },
  { label: 'Honest Luxury', detail: 'Japanese titanium without 5x retail markups' },
];

export default function FounderSpotlight() {
  const { websiteConfig } = useStore();
  const f = websiteConfig?.aboutFounder || {};

  return (
    <section
      aria-labelledby="founder-story-heading"
      className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-gradient-to-br from-[#FAF6EE] via-[#F3EADB] to-[#E8DBC4] p-6 text-[#16261E] shadow-2xl sm:p-10 lg:p-12"
    >
      {/* Subtle Architectural Gold Corner Rings */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full border border-[#D4AF37]/25" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#2D493B]/8 blur-3xl" />

      <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Founder Portrait Presentation (/home-images/founder.jpeg — About Page Only) */}
        <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
          <div className="relative rounded-3xl border border-[#D4AF37]/60 bg-[#16261E] p-2.5 shadow-[0_24px_56px_rgba(22,38,30,0.24)]">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#1F352A]">
              <img
                src={f.image || '/home-images/founder.jpeg'}
                alt="Founder of Eyzora International"
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#16261E]/90 via-[#16261E]/40 to-transparent" />

              {/* Bottom Gold-Edged Role Plaque */}
              <div className="absolute right-3 bottom-3 left-3 rounded-xl border border-[#D4AF37]/55 bg-[#16261E]/90 px-4 py-3 text-[#F3EADB] backdrop-blur-md">
                <p className="font-luxury text-[10px] font-bold tracking-[0.22em] text-[#E8C468] uppercase">
                  {f.role || 'Founder & Visionary'}
                </p>
                <p className="mt-0.5 font-display text-lg font-semibold text-[#F3EADB]">
                  {f.brand || 'Eyzora International'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Founder Story, Philosophy & Pillars */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-white/80 px-3.5 py-1 shadow-xs">
            <Sparkles size={12} className="text-[#E55A2B]" />
            <span className="font-luxury text-[10px] font-bold tracking-[0.22em] text-[#9A6B16] uppercase">
              {f.badge || "From The Founder's Desk"}
            </span>
          </div>

          <h2
            id="founder-story-heading"
            className="mt-4 font-display text-3xl leading-[1.12] font-semibold text-[#16261E] sm:text-4xl lg:text-[2.75rem]"
          >
            {f.heading || 'Built on Precision, Craft &'}{' '}
            <span className="italic text-[#2D493B]">
              {f.headingAccent || 'Uncompromised Vision.'}
            </span>
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#2F4238] sm:text-[15px]">
            <p>
              {f.para1 ||
                'Eyzora International began with a straightforward observation: for too long, eyewear buyers had to choose between inflated boutique markups and hastily fitted prescription glasses that fatigued their eyes by evening.'}
            </p>
            <p>
              {f.para2 ||
                'Our mission was to unite clinical-grade optometry with refined, architectural frame design—pairing lightweight Japanese beta-titanium and cured Italian acetate with optometrist-checked 0.01D prescriptions and German multi-layer coatings, delivered transparently across India and international markets.'}
            </p>
          </div>

          {/* Editorial Pull-Quote */}
          <blockquote className="mt-6 rounded-2xl border-l-4 border-[#E55A2B] bg-white/85 p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <Quote size={20} className="mt-0.5 shrink-0 text-[#D4AF37]" />
              <p className="font-display text-base leading-relaxed italic text-[#16261E] sm:text-lg">
                &ldquo;
                {f.quote ||
                  'Eyewear is the first thing you put on every morning and the last thing you take off at night. Every frame we craft is calibrated as if someone in our own family is wearing it.'}
                &rdquo;
              </p>
            </div>
          </blockquote>

          {/* 3 Architectural Pillars */}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {FOUNDER_PILLARS.map((pillar, idx) => {
              const Icon = idx === 0 ? ShieldCheck : idx === 1 ? Award : Sparkles;
              return (
                <div
                  key={pillar.label}
                  className="rounded-2xl border border-[#D4AF37]/45 bg-[#16261E] p-4 text-[#F3EADB] shadow-md"
                >
                  <Icon size={16} className="text-[#FF7F50]" />
                  <p className="mt-2 font-luxury text-xs font-bold tracking-wide text-[#E8C468] uppercase">
                    {pillar.label}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[#CFC4B2]">{pillar.detail}</p>
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-6 py-3 text-xs font-bold text-white shadow-md shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50]"
            >
              Explore Our Frames <ArrowRight size={14} />
            </Link>
            <Link
              href="/vlog"
              className="inline-flex items-center gap-2 rounded-full border border-[#2D493B] bg-white/85 px-6 py-3 text-xs font-bold text-[#16261E] transition hover:bg-[#2D493B] hover:text-[#F3EADB]"
            >
              Read Eyewear Vlog
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
