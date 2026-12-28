'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Layers, ArrowRight, Sparkles, ShieldCheck, Eye, SunMedium, Monitor } from 'lucide-react';
import { LENS_TECHNOLOGIES } from '../../data/categories';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatPrice';
import SectionHeading from '../common/SectionHeading';
import SectionRefTag from './SectionRefTag';

const LENS_TELEMETRY = {
  'single-vision': {
    transmission: '98.5%',
    shield: '100% UV400',
    index: '1.60 Aspheric',
    tintColor: 'rgba(243, 234, 219, 0.22)',
    ringColor: '#D4AF37',
    rayBehavior: 'Clean parallel focus with minimal edge distortion',
    shopHref: '/shop?category=eyeglasses',
  },
  'blue-cut': {
    transmission: '98.9%',
    shield: '415–455nm Block',
    index: '1.60 Thin Cast',
    tintColor: 'rgba(45, 115, 175, 0.22)',
    ringColor: '#60A5FA',
    rayBehavior: 'Reflects harsh digital violet-blue rays while keeping whites neutral',
    shopHref: '/shop?category=blue-light',
  },
  'anti-glare': {
    transmission: '99.4%',
    shield: 'Zero Night Halo',
    index: '1.67 Ultra-Thin',
    tintColor: 'rgba(45, 165, 115, 0.20)',
    ringColor: '#34D399',
    rayBehavior: 'Eliminates oncoming headlight glare & bulb ghost reflections',
    shopHref: '/shop?category=eyeglasses',
  },
  photochromic: {
    transmission: '15%–94% Adaptive',
    shield: '25s UV Darkening',
    index: 'Freeform Multi-Focal',
    tintColor: 'rgba(229, 90, 43, 0.42)',
    ringColor: '#FF7F50',
    rayBehavior: 'Crystal-clear indoors, transitions to rich polarized-grade sun tint outdoors',
    shopHref: '/shop?category=sunglasses',
  },
};

const COATING_LAYERS = [
  {
    id: 'hydro',
    title: 'Hydrophobic & Oleophobic Seal',
    detail: 'Repels water droplets, fingerprints, and dust',
    cy: 34,
    fill: '#D4AF37',
    stroke: '#F6E29B',
  },
  {
    id: 'filter',
    title: '420nm Blue-Cut & UV400 Matrix',
    detail: 'Absorbs harmful HEV screen light & 100% UVA/UVB',
    cy: 58,
    fill: '#FF7F50',
    stroke: '#FF7F50',
  },
  {
    id: 'core',
    title: '1.60 High-Index Aspheric Core',
    detail: '35% thinner & lighter than standard CR-39 lenses',
    cy: 82,
    fill: '#F3EADB',
    stroke: '#D4AF37',
  },
  {
    id: 'ar',
    title: 'German Backside Anti-Reflective',
    detail: 'Eliminates back-bounce glare for crisp night vision',
    cy: 106,
    fill: '#2D493B',
    stroke: '#E8C468',
  },
];

export default function LensTechnologySection() {
  const { websiteConfig } = useStore();
  const [selectedId, setSelectedId] = useState(LENS_TECHNOLOGIES[1].id);
  const [activeLayerId, setActiveLayerId] = useState(COATING_LAYERS[1].id);
  const [viewMode, setViewMode] = useState('coated'); // 'coated' | 'uncoated'

  const activeLens = LENS_TECHNOLOGIES.find((l) => l.id === selectedId) || LENS_TECHNOLOGIES[0];
  const telemetry = LENS_TELEMETRY[activeLens.id] || LENS_TELEMETRY['single-vision'];
  const activeLayer = COATING_LAYERS.find((layer) => layer.id === activeLayerId) || COATING_LAYERS[0];

  return (
    <section
      id="lens-technology"
      data-section="Ophthalmic Engineering"
      aria-label="Ophthalmic Engineering"
      className="relative scroll-mt-28 overflow-hidden bg-gradient-to-b from-[#16261E] via-[#192D23] to-[#14221B] py-16 sm:scroll-mt-36 sm:py-24"
    >
      {/* Subtle Blueprint Grid + Ambient Royal Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      <div className="pointer-events-none absolute top-10 right-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="06" label="Ophthalmic Engineering" sectionId="lens-technology" />
        <SectionHeading
          eyebrow={websiteConfig?.lensEyebrow || 'Ophthalmic Engineering'}
          title={websiteConfig?.lensTitle || 'Precision Lenses'}
          accentWord={websiteConfig?.lensAccent || 'Crafted in Our Lab'}
          subtitle={
            websiteConfig?.lensSubtitle ||
            'Select your visual lifestyle and inspect our 4-layer German optical coating architecture.'
          }
        />

        <div className="mt-10 grid items-stretch gap-7 lg:grid-cols-12">
          {/* LEFT COLUMN: 4 Interactive Lens Technology Selector Cards */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-5">
            {LENS_TECHNOLOGIES.map((lens, idx) => {
              const selected = lens.id === selectedId;
              return (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => setSelectedId(lens.id)}
                  className={`group relative flex flex-1 items-center justify-between gap-2.5 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                    selected
                      ? 'border-[#D4AF37] bg-gradient-to-r from-[#2D493B] to-[#21382C] text-[#F3EADB] shadow-xl ring-1 ring-[#D4AF37]/60'
                      : 'border-[#355545] bg-[#1D3227]/90 text-[#F3EADB] hover:border-[#D4AF37]/60 hover:bg-[#223B2E]'
                  }`}
                >
                  {selected && (
                    <span className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#E8C468] to-[#E55A2B]" />
                  )}

                  <div className="flex min-w-0 flex-1 items-center gap-3 pl-1 sm:gap-3.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-luxury text-xs font-bold transition sm:h-10 sm:w-10 ${
                        selected
                          ? 'bg-[#E55A2B] text-white shadow-md shadow-[#E55A2B]/30'
                          : 'border border-[#D4AF37]/40 bg-[#16261E] text-[#E8C468]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1.5 font-luxury text-[10px] font-bold tracking-widest text-[#E8C468] uppercase">
                        {lens.badge}
                      </span>
                      <p className="mt-0.5 truncate text-sm font-bold text-[#F3EADB] sm:text-base">{lens.name}</p>
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-[#B7C4BC]">
                        {LENS_TELEMETRY[lens.id]?.index} · {LENS_TELEMETRY[lens.id]?.shield}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                      lens.priceDelta === 0
                        ? 'border border-[#D4AF37]/40 bg-[#16261E] text-[#E8C468]'
                        : selected
                          ? 'bg-[#F3EADB] text-[#16261E]'
                          : 'bg-[#16261E] text-[#FF7F50]'
                    }`}
                  >
                    {lens.priceDelta === 0 ? 'Included' : `+${formatPrice(lens.priceDelta)}`}
                  </span>
                </button>
              );
            })}
          </div>

          {/* RIGHT COLUMN: Optical Lab Inspection Console */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#D4AF37]/45 bg-gradient-to-br from-[#233D30] via-[#1C3026] to-[#16261E] p-6 shadow-2xl sm:p-8 lg:col-span-7">
            {/* Top Header + Interactive Coated / Uncoated Optical Preview Toggle */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#16261E] px-3 py-1 text-[11px] font-bold text-[#E8C468]">
                    <Layers size={13} className="text-[#FF7F50]" /> {activeLens.badge}
                  </span>
                  <span className="rounded-full bg-[#E55A2B]/20 px-3 py-1 font-luxury text-[11px] font-bold text-[#FF7F50]">
                    {activeLens.priceDelta === 0 ? 'Complimentary Upgrade' : `+${formatPrice(activeLens.priceDelta)}`}
                  </span>
                </div>
                <h3 className="mt-3 font-luxury text-2xl font-semibold text-gold-gradient sm:text-3xl">
                  {activeLens.name}
                </h3>
                <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#CFC4B2] sm:text-sm">
                  {activeLens.summary}
                </p>
              </div>

              {/* Optical Simulator Mode Switch */}
              <div className="inline-flex rounded-full border border-[#D4AF37]/40 bg-[#16261E] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('coated')}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                    viewMode === 'coated' ? 'bg-[#E8C468] text-[#16261E]' : 'text-[#CFC4B2] hover:text-white'
                  }`}
                >
                  Eyzora Coated
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('uncoated')}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                    viewMode === 'uncoated' ? 'bg-[#E55A2B] text-white' : 'text-[#CFC4B2] hover:text-white'
                  }`}
                >
                  Standard Lens
                </button>
              </div>
            </div>

            {/* Middle Stage: Optical Loupe Simulation + Clickable 4-Layer Coating Stack */}
            <div className="mt-6 grid gap-5 sm:grid-cols-12">
              {/* Left: Circular Optical Clarity Loupe */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/30 bg-[#16261E] p-4 sm:col-span-6">
                <div className="flex items-center justify-between text-[10px] font-bold tracking-wider text-[#E8C468] uppercase">
                  <span className="inline-flex items-center gap-1">
                    {activeLens.id === 'photochromic' ? (
                      <SunMedium size={12} className="text-[#FF7F50]" />
                    ) : activeLens.id === 'blue-cut' ? (
                      <Monitor size={12} className="text-[#60A5FA]" />
                    ) : (
                      <Eye size={12} className="text-[#E8C468]" />
                    )}
                    {viewMode === 'coated' ? 'Precision Optical Clarity' : 'Uncoated Glare Scatter'}
                  </span>
                  <span className="text-[#CFC4B2]">{telemetry.transmission}</span>
                </div>

                <div className="relative my-3 flex h-36 items-center justify-center overflow-hidden rounded-xl border border-[#2D493B] bg-[radial-gradient(circle_at_center,#284537_0%,#13201A_100%)]">
                  {/* Optical Test Chart / Skyline Silhouette behind lens */}
                  <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden="true">
                    {/* Distant Precision Target Rings */}
                    <circle cx="120" cy="60" r="46" fill="none" stroke="#F3EADB" strokeOpacity="0.15" strokeDasharray="4 4" />
                    <path d="M25 90 L75 45 L118 75 L165 36 L215 90" stroke="#E8C468" strokeOpacity="0.35" strokeWidth="2" fill="none" />
                    <text
                      x="120"
                      y="64"
                      textAnchor="middle"
                      fill="#F3EADB"
                      fontSize="13"
                      fontWeight="700"
                      letterSpacing="4"
                      opacity={viewMode === 'uncoated' ? '0.4' : '0.92'}
                    >
                      EYZORA HD
                    </text>

                    {/* Circular Lens Loupe */}
                    <circle
                      cx="120"
                      cy="60"
                      r="44"
                      fill={viewMode === 'coated' ? telemetry.tintColor : 'rgba(255,255,255,0.28)'}
                      stroke={viewMode === 'coated' ? telemetry.ringColor : '#94A3B8'}
                      strokeWidth="2.5"
                    />

                    {viewMode === 'uncoated' ? (
                      /* Heavy Glare Streaks on Uncoated Lens */
                      <g opacity="0.72">
                        <line x1="88" y1="30" x2="152" y2="90" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" opacity="0.45" />
                        <line x1="152" y1="30" x2="88" y2="90" stroke="#93C5FD" strokeWidth="5" strokeLinecap="round" opacity="0.45" />
                        <circle cx="104" cy="46" r="10" fill="#FFFFFF" opacity="0.35" />
                      </g>
                    ) : (
                      /* Clean Crisp AR Sheen */
                      <path
                        d="M92 38 C102 28, 120 26, 134 30"
                        stroke="#FFFFFF"
                        strokeOpacity="0.65"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        fill="none"
                      />
                    )}
                  </svg>
                </div>

                <p className="text-[11px] leading-snug text-[#CFC4B2]">
                  {viewMode === 'coated'
                    ? telemetry.rayBehavior
                    : 'Without German AR & Blue-Cut layers, headlights and screens create distracting glare halos.'}
                </p>
              </div>

              {/* Right: Clickable 4-Layer Optical Coating Stack */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/30 bg-[#16261E] p-4 sm:col-span-6">
                <div className="flex items-center justify-between">
                  <span className="font-luxury text-[10px] font-bold tracking-widest text-[#E8C468] uppercase">
                    Interactive Coating Stack
                  </span>
                  <span className="text-[10px] text-[#FF7F50]">Tap layer</span>
                </div>

                <svg viewBox="0 0 220 128" className="my-2 h-28 w-full" aria-hidden="true">
                  <path d="M110 6 V124" stroke="#F2D680" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="3 3" />
                  {COATING_LAYERS.slice()
                    .reverse()
                    .map((layer) => {
                      const isActive = layer.id === activeLayerId;
                      return (
                        <g
                          key={layer.id}
                          onClick={() => setActiveLayerId(layer.id)}
                          className="cursor-pointer"
                        >
                          <ellipse
                            cx="110"
                            cy={layer.cy}
                            rx={isActive ? 84 : 74}
                            ry={isActive ? 15 : 12.5}
                            fill={layer.fill}
                            fillOpacity={isActive ? '0.88' : '0.32'}
                            stroke={isActive ? '#FFFFFF' : layer.stroke}
                            strokeWidth={isActive ? '2' : '1.2'}
                          />
                        </g>
                      );
                    })}
                </svg>

                <div className="rounded-xl border border-[#2D493B] bg-[#1F352A] px-3 py-2">
                  <p className="text-[11px] font-bold text-[#E8C468]">{activeLayer.title}</p>
                  <p className="mt-0.5 text-[11px] text-[#CFC4B2]">{activeLayer.detail}</p>
                </div>
              </div>
            </div>

            {/* 3 Telemetry Specs Row */}
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {activeLens.specs.map((spec) => (
                <div
                  key={spec}
                  className="flex items-start gap-2.5 rounded-2xl border border-[#D4AF37]/25 bg-[#16261E] p-3.5"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E55A2B]/20 text-[#FF7F50]">
                    <Check size={12} />
                  </span>
                  <p className="text-xs leading-snug font-medium text-[#F3EADB]">{spec}</p>
                </div>
              ))}
            </div>

            {/* Lab Footer CTA */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#D4AF37]/25 pt-5">
              <p className="inline-flex items-center gap-2 text-xs text-[#CFC4B2]">
                <ShieldCheck size={15} className="text-[#E8C468]" />
                Custom edged to your Pupillary Distance (PD) within <strong className="text-[#F3EADB]">±0.2 mm</strong> accuracy.
              </p>
              <Link
                href={telemetry.shopHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50]"
              >
                <Sparkles size={13} /> Configure {activeLens.name} <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
