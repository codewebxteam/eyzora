'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ScanEye, MapPin, Clock, ArrowRight, CheckCircle2, Glasses } from 'lucide-react';
import { OPTICAL_STORES } from '../../data/stores';
import EyewearVisual from '../common/EyewearVisual';

const JOURNEY_STEPS = [
  {
    num: '01',
    title: '25-Min 12-Step Eye Exam',
    text: 'Digital wavefront refraction, retinal check & exact PD scan by certified optometrists.',
  },
  {
    num: '02',
    title: 'Try & Select Your Frame',
    text: 'Get styled across 140+ titanium & acetate silhouettes matched to your face geometry.',
  },
  {
    num: '03',
    title: 'Precision Lenses & Delivery',
    text: 'Custom 1.60 thin lenses edged to 0.01D — collect same-day or get free COD delivery.',
  },
];

export default function TestYourEyeSection() {
  const [selectedCityIdx, setSelectedCityIdx] = useState(0);
  const activeStore = OPTICAL_STORES[selectedCityIdx] || OPTICAL_STORES[0];

  return (
    <section className="relative overflow-hidden bg-[#16261E] py-14 sm:py-20">
      {/* Subtle Golden Ambient Aura */}
      <div className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-[#D4AF37]/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Clinical Photo Stage (/home-images/test.png) */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-[#1F352A] shadow-2xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/home-images/test.png"
                  alt="Certified Optometrist Conducting 3D Eye Exam at Eyzora Studio"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16261E]/85 via-transparent to-[#16261E]/25" />

                {/* Top-Left Clinical Badge */}
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#16261E]/90 px-3 py-1 font-luxury text-[10px] font-bold tracking-wider text-[#E8C468] shadow-md backdrop-blur-sm uppercase sm:top-4 sm:left-4 sm:px-3.5 sm:py-1.5">
                  <ScanEye size={13} className="text-[#FF7F50]" /> 0.01D Wavefront Scan
                </span>

                {/* Bottom Floating "Get Your Frame" Cream Inset Card */}
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2.5 rounded-2xl border border-[#D4AF37]/60 bg-[#F3EADB]/95 p-2.5 shadow-xl backdrop-blur-md sm:right-4 sm:bottom-4 sm:left-auto sm:max-w-xs sm:gap-3 sm:p-3.5">
                  <div className="flex h-10 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-inner sm:h-12 sm:w-20 sm:p-1.5">
                    <EyewearVisual
                      shape="Square"
                      frameColor="#2D493B"
                      lensTint="rgba(45, 73, 59, 0.16)"
                      showShadow={false}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-luxury text-[9px] font-bold tracking-wider text-[#E55A2B] uppercase sm:text-[10px]">
                      Free Exam With Frame
                    </p>
                    <p className="truncate text-xs font-bold text-[#1E3328]">Test Eyes · Pick Your Frame</p>
                    <p className="hidden text-[10px] text-[#4C5E54] sm:block">Same-day prescription fitting</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy + 3-Step Journey + Studio Picker */}
          <div className="lg:col-span-6">
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#D4AF37]" />
              <p className="font-luxury text-[11px] font-bold tracking-[0.26em] text-[#E8C468] uppercase">
                In-Studio Optometry
              </p>
            </div>

            <h2 className="font-luxury text-3xl font-semibold tracking-wide text-[#F3EADB] sm:text-4xl">
              Test Your Eyes &amp;{' '}
              <span className="font-display italic font-semibold text-gold-gradient text-4xl sm:text-[2.85rem]">
                Get Your Frame
              </span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#CFC4B2] sm:text-base">
              Book a complimentary 12-step eye test at any Eyzora studio, discover your exact prescription &amp; PD, and walk out with custom-edged eyewear.
            </p>

            {/* 3-Step Eye-Test-to-Frame Flow */}
            <div className="mt-6 space-y-3">
              {JOURNEY_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#355545] bg-[#1F352A] p-4 transition hover:border-[#D4AF37]/60"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#16261E] font-luxury text-xs font-bold text-[#E8C468]">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#F3EADB]">{step.title}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#CFC4B2]">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Studio City Selector */}
            <div className="mt-6 rounded-2xl border border-[#D4AF37]/35 bg-[#1B2F25] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-luxury text-[10px] font-bold tracking-widest text-[#E8C468] uppercase">
                  <MapPin size={12} className="text-[#FF7F50]" /> Choose Studio Location
                </span>
                <div className="flex gap-1.5">
                  {OPTICAL_STORES.map((store, idx) => (
                    <button
                      key={store.id}
                      type="button"
                      onClick={() => setSelectedCityIdx(idx)}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                        idx === selectedCityIdx
                          ? 'bg-[#F3EADB] text-[#16261E]'
                          : 'border border-[#385747] bg-[#16261E] text-[#CFC4B2] hover:border-[#D4AF37]'
                      }`}
                    >
                      {store.city}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#325040] pt-3 text-xs">
                <div className="text-[#CFC4B2]">
                  <p className="font-semibold text-[#F3EADB]">{activeStore.name}</p>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px]">
                    <CheckCircle2 size={12} className="text-[#FF7F50]" /> {activeStore.leadOptometrist}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#16261E] px-3 py-1 text-[11px] font-semibold text-[#E8C468]">
                  <Clock size={12} className="text-[#FF7F50]" /> Slots Today
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center">
              <Link
                href="/eye-exam"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E55A2B] px-7 py-3.5 text-xs font-bold text-white shadow-lg shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50] sm:text-sm"
              >
                Book Free Eye Test <ArrowRight size={15} />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#1F352A] px-6 py-3.5 text-xs font-bold text-[#E8C468] transition hover:border-[#D4AF37] hover:bg-[#2D493B] sm:text-sm"
              >
                <Glasses size={15} /> Browse Frames
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
