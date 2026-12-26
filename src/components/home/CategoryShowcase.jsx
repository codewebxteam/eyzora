import Link from 'next/link';
import { ArrowUpRight, Sun, Monitor, Droplets, Glasses } from 'lucide-react';
import { OPTICAL_CATEGORIES } from '../../data/categories';
import SectionHeading from '../common/SectionHeading';
import EyewearVisual from '../common/EyewearVisual';

export default function CategoryShowcase() {
  const [eyeglasses, sunglasses, blueLight, contacts] = OPTICAL_CATEGORIES;

  return (
    <section className="border-y border-[#D9CCB3] bg-[#F3EADB] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Optical Categories"
          title="Tailored Vision for"
          accentWord="Every Hour"
          subtitle="From ultra-light prescription spectacles to UV400 sunglasses and breathable daily contacts."
          theme="light"
        />

        {/* Bento Mosaic Layout (Asymmetric Luxury Grid) */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Large Hero Category Tile: Eyeglasses */}
          <Link
            href={eyeglasses.slug}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-gradient-to-br from-[#2D493B] via-[#21382C] to-[#16261E] p-6 text-[#F3EADB] shadow-xl transition hover:-translate-y-1 sm:p-8 lg:col-span-6"
          >
            {/* Concentric Golden Optical Ring SVG Motif */}
            <svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              className="pointer-events-none absolute -right-10 -bottom-10 h-56 w-56 text-[#D4AF37]/15"
            >
              <circle cx="100" cy="100" r="85" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
              <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>

            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#16261E]/80 px-3 py-1 text-[11px] font-bold text-[#E8C468]">
                <Glasses size={13} /> {eyeglasses.count}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E55A2B] text-white transition group-hover:scale-110">
                <ArrowUpRight size={16} />
              </span>
            </div>

            <div className="my-6 flex h-44 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#F3EADB] p-6 shadow-inner">
              <EyewearVisual
                shape="Square"
                frameColor="#2D493B"
                lensTint="rgba(45, 73, 59, 0.14)"
                className="h-full max-w-[260px] transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="relative z-10">
              <p className="font-luxury text-[11px] font-bold tracking-[0.22em] text-[#FF7F50] uppercase">
                Flagship Collection
              </p>
              <h3 className="mt-1 font-luxury text-2xl font-semibold text-[#F3EADB] sm:text-3xl">
                {eyeglasses.name}
              </h3>
              <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#CFC4B2] sm:text-sm">
                {eyeglasses.tagline} — includes complimentary 1.60 high-index lenses.
              </p>
            </div>
          </Link>

          {/* Right Column Mosaic (Sunglasses Wide + Blue-Cut & Contacts Split) */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
            {/* Wide Horizontal Sunglasses Card */}
            <Link
              href={sunglasses.slug}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-xl sm:col-span-2 sm:flex-row sm:items-center sm:gap-6"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E55A2B]/15 px-3 py-1 text-[10px] font-bold text-[#E55A2B] uppercase">
                    <Sun size={12} /> {sunglasses.count}
                  </span>
                </div>
                <h3 className="mt-3 font-luxury text-2xl font-bold text-[#1E3328]">{sunglasses.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4C5E54]">{sunglasses.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#2D493B] group-hover:text-[#E55A2B]">
                  Explore Sunwear <ArrowUpRight size={14} />
                </span>
              </div>

              <div className="mt-4 flex h-32 w-full shrink-0 items-center justify-center rounded-2xl border border-[#EFE6D6] bg-gradient-to-br from-[#FAF6EE] to-[#F3EADB] p-4 sm:mt-0 sm:w-52">
                <EyewearVisual
                  shape="Aviator"
                  frameColor="#B8862D"
                  lensTint="rgba(212, 175, 55, 0.45)"
                  className="h-full max-w-[180px] transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>

            {/* Blue-Cut Card */}
            <Link
              href={blueLight.slug}
              className="group flex flex-col justify-between rounded-3xl border border-[#DFD4C0] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#2D493B] hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F3EADB] px-2.5 py-1 text-[10px] font-bold text-[#2D493B]">
                    <Monitor size={11} className="text-[#E55A2B]" /> 420nm Shield
                  </span>
                  <ArrowUpRight size={15} className="text-[#2D493B] transition group-hover:text-[#E55A2B]" />
                </div>
                <div className="my-4 flex h-24 items-center justify-center rounded-2xl bg-[#FAF6EE] p-3">
                  <EyewearVisual
                    shape="Round"
                    frameColor="#2D493B"
                    lensTint="rgba(14, 127, 192, 0.16)"
                    className="h-full max-w-[140px] transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-luxury text-lg font-bold text-[#1E3328]">{blueLight.name}</h3>
                <p className="mt-1 text-xs text-[#4C5E54]">{blueLight.tagline}</p>
              </div>
            </Link>

            {/* Contact Lenses Card */}
            <Link
              href={contacts.slug}
              className="group flex flex-col justify-between rounded-3xl border border-[#DFD4C0] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#2D493B] hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F3EADB] px-2.5 py-1 text-[10px] font-bold text-[#2D493B]">
                    <Droplets size={11} className="text-[#E55A2B]" /> 110 Dk/t
                  </span>
                  <ArrowUpRight size={15} className="text-[#2D493B] transition group-hover:text-[#E55A2B]" />
                </div>
                <div className="my-4 flex h-24 items-center justify-center rounded-2xl bg-[#FAF6EE] p-3">
                  <EyewearVisual
                    shape="contact"
                    className="h-full max-w-[140px] transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-luxury text-lg font-bold text-[#1E3328]">{contacts.name}</h3>
                <p className="mt-1 text-xs text-[#4C5E54]">{contacts.tagline}</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
