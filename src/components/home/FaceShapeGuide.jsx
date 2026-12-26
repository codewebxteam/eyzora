'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import { FACE_SHAPES } from '../../data/categories';
import SectionHeading from '../common/SectionHeading';
import EyewearVisual from '../common/EyewearVisual';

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
  const [selectedId, setSelectedId] = useState(FACE_SHAPES[0].id);
  const current = FACE_SHAPES.find((f) => f.id === selectedId) || FACE_SHAPES[0];
  const recommendedShape = current.recommendedShapes[0] || 'Square';

  return (
    <section id="face-shape-guide" className="border-y border-[#D9CCB3] bg-[#F3EADB] py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Ergonomic Fit Guide"
          title="Frames Balanced for"
          accentWord="Your Face Shape"
          subtitle="Select your facial geometry to preview matching frame silhouettes recommended by our stylists."
          align="center"
          theme="light"
        />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
          {FACE_SHAPES.map((shape) => {
            const active = shape.id === selectedId;
            return (
              <button
                key={shape.id}
                type="button"
                onClick={() => setSelectedId(shape.id)}
                className={`flex flex-col items-start gap-3 rounded-2xl border p-4 text-left transition-all sm:p-5 ${
                  active
                    ? 'border-[#D4AF37] bg-[#2D493B] text-[#F3EADB] shadow-xl ring-1 ring-[#D4AF37]'
                    : 'border-[#DFD4C0] bg-white text-[#1E3328] hover:-translate-y-0.5 hover:border-[#2D493B]'
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    active ? 'bg-[#16261E]' : 'bg-[#F3EADB]'
                  }`}
                >
                  <FaceGeometryIcon id={shape.id} active={active} />
                </div>
                <div>
                  <p className={`font-luxury text-sm font-bold sm:text-base ${active ? 'text-[#E8C468]' : 'text-[#1E3328]'}`}>
                    {shape.name}
                  </p>
                  <p className={`mt-1 text-[11px] leading-snug sm:text-xs ${active ? 'text-[#CFC4B2]' : 'text-[#4C5E54]'}`}>
                    {shape.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Recommendation Banner with Live Matching Eyewear Silhouette */}
        <div className="mt-6 grid items-center gap-6 rounded-3xl border border-[#D4AF37]/50 bg-gradient-to-r from-[#233D30] to-[#1A2D23] p-6 text-[#F3EADB] shadow-xl sm:p-8 lg:grid-cols-12">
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
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#FF7F50]"
            >
              Shop {recommendedShape} Frames <ArrowRight size={15} />
            </Link>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#F3EADB] p-5 lg:col-span-5">
            <EyewearVisual
              shape={recommendedShape === 'Geometric' || recommendedShape === 'Cat-Eye' || recommendedShape === 'Aviator' || recommendedShape === 'Round' ? recommendedShape : 'Square'}
              frameColor="#2D493B"
              lensTint="rgba(45, 73, 59, 0.16)"
              className="h-28 w-full max-w-[220px]"
            />
            <span className="mt-1 font-luxury text-[10px] font-bold tracking-widest text-[#2D493B] uppercase">
              Best Match: {recommendedShape} Silhouette
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
