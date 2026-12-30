'use client';

import Link from 'next/link';
import { ScanEye, MapPin, Clock, ArrowRight, Glasses, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import EyewearVisual from '../common/EyewearVisual';
import SectionRefTag from './SectionRefTag';

const QUICK_STEPS = [
  { num: '01', title: '12-Step Scan', text: '0.01D Rx & PD check' },
  { num: '02', title: 'Pick Frame', text: '140+ studio styles' },
  { num: '03', title: 'Same-Day Fit', text: 'Free 1.60 thin lenses' },
];

export default function TestYourEyeSection() {
  const { websiteConfig } = useStore();
  const examNotice = websiteConfig?.eyeExamNotice || 'Only available in Rudrapur, Deoria, Uttar Pradesh';
  const examHours = websiteConfig?.examHoursText || 'Mon–Sun: 10 AM – 8 PM · Online frames ship across India & worldwide';
  const examImage = websiteConfig?.examImage || '/home-images/test.png';

  return (
    <section
      id="eye-exam"
      data-section="Eye Exam Studio"
      aria-label="In-Studio Optometry Eye Exam"
      className="relative scroll-mt-28 overflow-hidden bg-[#16261E] py-14 sm:scroll-mt-36 sm:py-20"
    >
      <div className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-[#D4AF37]/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="17" label="Eye Exam Studio" sectionId="eye-exam" />
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Clinical Photo Stage (/home-images/test.png) */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-[#1F352A] shadow-2xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={examImage}
                  alt="Certified Optometrist Conducting 3D Eye Exam at Eyzora Rudrapur Deoria Clinic"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16261E]/85 via-transparent to-[#16261E]/25" />

                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#16261E]/90 px-3 py-1 font-luxury text-[10px] font-bold tracking-wider text-[#E8C468] shadow-md backdrop-blur-sm uppercase sm:top-4 sm:left-4 sm:px-3.5 sm:py-1.5">
                  <ScanEye size={13} className="text-[#FF7F50]" /> 0.01D Wavefront Scan
                </span>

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
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Short, Crisp Copy + Highlighted Location Card */}
          <div className="lg:col-span-6">
            <div className="mb-2 flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#D4AF37]" />
              <p className="font-luxury text-[11px] font-bold tracking-[0.26em] text-[#E8C468] uppercase">
                {websiteConfig?.examEyebrow || 'In-Studio Optometry'}
              </p>
            </div>

            <h2 className="font-luxury text-3xl font-semibold tracking-wide text-[#F3EADB] sm:text-4xl">
              {websiteConfig?.examTitle || 'Test Your Eyes &'}{' '}
              <span className="font-display italic font-semibold text-gold-gradient text-4xl sm:text-[2.85rem]">
                {websiteConfig?.examAccent || 'Get Your Frame'}
              </span>
            </h2>

            <p className="mt-2.5 text-sm text-[#CFC4B2] sm:text-base">
              {websiteConfig?.examSubtitle || 'Free 12-step eye test & custom-edged frames in one visit.'}
            </p>

            {/* Compact Highlighted Availability Banner */}
            <div className="mt-5 rounded-2xl border-2 border-[#E55A2B]/85 bg-gradient-to-r from-[#2D201A] via-[#242D23] to-[#1F352A] p-4 shadow-[0_12px_28px_rgba(229,90,43,0.18)]">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E55A2B] text-white shadow-md">
                  <MapPin size={17} />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F3EADB] px-2.5 py-0.5 font-luxury text-[10px] font-bold tracking-wider text-[#16261E] uppercase">
                    <Sparkles size={10} className="text-[#E55A2B]" /> Eye Exam Notice
                  </span>
                  <p className="mt-1.5 text-sm font-extrabold text-[#FFD79A] sm:text-base">
                    {examNotice}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-[#CFC4B2]">
                    <Clock size={12} className="text-[#FF7F50]" /> {examHours}
                  </p>
                </div>
              </div>
            </div>

            {/* Compact 3-Step Horizontal Chips */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {QUICK_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="flex items-center gap-3 rounded-2xl border border-[#355545] bg-[#1F352A] p-3.5 sm:flex-col sm:items-start sm:gap-1.5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#16261E] font-luxury text-[11px] font-bold text-[#E8C468]">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-xs font-bold text-[#F3EADB] sm:text-sm">{step.title}</h3>
                    <p className="text-[11px] text-[#CFC4B2]">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center">
              <Link
                href="/eye-exam"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E55A2B] px-7 py-3.5 text-xs font-bold text-white shadow-lg shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50] sm:text-sm"
              >
                {websiteConfig?.examCtaPrimary || 'Book Free Eye Test'} <ArrowRight size={15} />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#1F352A] px-6 py-3.5 text-xs font-bold text-[#E8C468] transition hover:border-[#D4AF37] hover:bg-[#2D493B] sm:text-sm"
              >
                <Glasses size={15} /> {websiteConfig?.examCtaSecondary || 'Browse Frames'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
