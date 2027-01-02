'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import { FACE_SHAPES } from '../../data/categories';
import { useStore } from '../../context/StoreContext';
import SectionRefTag from './SectionRefTag';

const FIT_MATCH_IMAGES = {
  round: {
    src: '/products/fl-reading.jpg',
    alt: 'Structured Angular Rectangle Frame for Round Face',
  },
  square: {
    src: '/products/dj-classic-sun.webp',
    alt: 'Curved Thin-Wire Aviator Frame for Square Face',
  },
  oval: {
    src: '/products/dj-black-sun.webp',
    alt: 'Bold Browline Acetate Frame for Oval Face',
  },
  heart: {
    src: '/products/fl-everyday.jpg',
    alt: 'Delicate Rimless Titanium Frame for Heart Face',
  },
};

function FaceGeometryIcon({ id, active }) {
  const stroke = active ? '#E8C468' : '#2D493B';
  switch (id) {
    case 'round':
      return (
        <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="20" stroke={stroke} strokeWidth="2.5" />
          <path d="M20 28 H44" stroke="#FF7F50" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      );
    case 'square':
      return (
        <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none" aria-hidden="true">
          <rect x="13" y="13" width="38" height="38" rx="7" stroke={stroke} strokeWidth="2.5" />
          <path d="M20 28 H44" stroke="#FF7F50" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      );
    case 'oval':
      return (
        <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none" aria-hidden="true">
          <ellipse cx="32" cy="32" rx="16" ry="22" stroke={stroke} strokeWidth="2.5" />
          <path d="M20 28 H44" stroke="#FF7F50" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      );
    case 'heart':
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none" aria-hidden="true">
          <path
            d="M14 23 C14 14, 24 11, 32 18 C40 11, 50 14, 50 23 C50 37, 37 47, 32 52 C27 47, 14 37, 14 23 Z"
            stroke={stroke}
            strokeWidth="2.5"
          />
          <path d="M20 27 H44" stroke="#FF7F50" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      );
  }
}

export default function FaceShapeGuide() {
  const { websiteConfig } = useStore();
  const [selectedId, setSelectedId] = useState(FACE_SHAPES[0].id);
  const current = FACE_SHAPES.find((f) => f.id === selectedId) || FACE_SHAPES[0];
  const recommendedShape = current.recommendedShapes[0] || 'Square';
  const fitBg = websiteConfig?.fitBgImage || '/home-images/glass-img/glass-bg.png';
  const customImg = websiteConfig?.fitMatchImages?.[current.id];
  const fallbackMatch = FIT_MATCH_IMAGES[current.id] || FIT_MATCH_IMAGES.round;
  const matchPhoto = {
    src: customImg || fallbackMatch.src,
    alt: fallbackMatch.alt,
  };

  return (
    <section
      id="face-shape-guide"
      data-section="Ergonomic Fit Guide"
      aria-label="Ergonomic Fit Guide"
      className="relative scroll-mt-28 overflow-hidden border-y border-[#D4AF37]/50 bg-[#E8C468] py-14 sm:scroll-mt-36 sm:py-20"
    >
      {/* Single Background Image: vertical on phone, rotated 90deg horizontal on laptop/desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <img
          src={fitBg}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center md:h-[100vw] md:w-[1020px] md:max-w-none md:shrink-0 md:rotate-90 lg:w-[900px]"
        />
      </div>
      {/* Subtle Warm Cream Vignette so sunglasses stay visible while foreground pops */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#16261E]/35 via-[#16261E]/20 to-[#16261E]/45"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="17" label="Ergonomic Fit Guide" sectionId="face-shape-guide" theme="light" />
        {/* Frosted Cream Header Pill Card for Razor-Sharp Readability */}
        <div className="mx-auto max-w-2xl rounded-3xl border border-[#D4AF37]/60 bg-[#FAF6EE]/92 px-6 py-5 text-center shadow-xl backdrop-blur-md sm:px-8 sm:py-6">
          <div className="inline-flex items-center gap-2">
            <span className="h-[1px] w-6 bg-[#D4AF37]" />
            <p className="font-luxury text-[11px] font-bold tracking-[0.26em] text-[#9A6B16] uppercase">
              {websiteConfig?.fitEyebrow || 'Ergonomic Fit Guide'}
            </p>
            <span className="h-[1px] w-6 bg-[#D4AF37]" />
          </div>

          <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#16261E] sm:text-4xl">
            {websiteConfig?.fitTitle || 'Frames Balanced for'}{' '}
            <span className="italic text-[#E55A2B]">
              {websiteConfig?.fitAccent || 'Your Face Shape'}
            </span>
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#3E5248] sm:text-sm">
            {websiteConfig?.fitSubtitle ||
              'Select your facial geometry to preview matching frame silhouettes recommended by our stylists.'}
          </p>
        </div>

        {/* 4 Floating Frosted Face Geometry Cards */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
          {FACE_SHAPES.map((shape) => {
            const active = shape.id === selectedId;
            return (
              <button
                key={shape.id}
                type="button"
                onClick={() => setSelectedId(shape.id)}
                className={`flex flex-col items-start gap-3 rounded-2xl border p-4 text-left backdrop-blur-md transition-all sm:p-5 ${
                  active
                    ? 'border-[#D4AF37] bg-[#16261E]/95 text-[#F3EADB] shadow-2xl ring-2 ring-[#E55A2B]/85'
                    : 'border-white/75 bg-[#FAF6EE]/92 text-[#1E3328] shadow-lg hover:-translate-y-0.5 hover:border-[#16261E]'
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    active ? 'bg-[#233D30]' : 'bg-white shadow-xs'
                  }`}
                >
                  <FaceGeometryIcon id={shape.id} active={active} />
                </div>
                <div>
                  <p
                    className={`font-luxury text-sm font-bold sm:text-base ${
                      active ? 'text-[#E8C468]' : 'text-[#16261E]'
                    }`}
                  >
                    {shape.name}
                  </p>
                  <p
                    className={`mt-1 text-[11px] leading-snug sm:text-xs ${
                      active ? 'text-[#CFC4B2]' : 'text-[#4C5E54]'
                    }`}
                  >
                    {shape.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Recommendation Banner Floating Over glass-bg.png */}
        <div className="mt-6 grid items-center gap-6 rounded-3xl border border-[#D4AF37]/60 bg-gradient-to-r from-[#16261E]/95 via-[#1F352A]/95 to-[#16261E]/95 p-6 text-[#F3EADB] shadow-2xl backdrop-blur-md sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 font-luxury text-xs font-bold tracking-wider text-[#E8C468] uppercase">
              <Sparkles size={13} className="text-[#FF7F50]" /> Recommended for {current.name}
            </span>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {current.recommendedShapes.map((rec) => (
                <span
                  key={rec}
                  className="rounded-full border border-[#D4AF37]/45 bg-[#16261E] px-3.5 py-1 text-xs font-semibold text-[#E8C468]"
                >
                  {rec}
                </span>
              ))}
            </div>
            <p className="mt-3 max-w-xl text-sm text-[#D8CEBC]">{current.tip}</p>

            <Link
              href={`/shop?${current.filterQuery}`}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-6 py-3 text-xs font-bold text-white shadow-md shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50]"
            >
              Shop {recommendedShape} Frames <ArrowRight size={15} />
            </Link>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#D4AF37]/45 bg-white p-3 shadow-inner lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white">
              <img
                src={matchPhoto.src}
                alt={matchPhoto.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-all duration-300"
              />
            </div>
            <span className="mt-2.5 font-luxury text-[10px] font-bold tracking-widest text-[#2D493B] uppercase">
              Best Match: {recommendedShape} Silhouette
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
