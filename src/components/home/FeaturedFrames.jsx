'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { isProductInSection } from '../../lib/adminStore';
import { formatPrice, formatUsdApprox } from '../../utils/formatPrice';
import EyewearVisual from '../common/EyewearVisual';
import SectionRefTag from './SectionRefTag';

const EDITORIAL_PORTRAITS = [
  '/home-images/ifr6lmn12zvjzccoydbk.webp',
  '/home-images/zwkzsk1cuhkroejq7eev.webp',
  '/home-images/xikdzjjmq10pv8clcqju.webp',
  '/home-images/ldu3ry8uqw4nrchxwjty.webp',
];

function getCircularOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

function getSlotStyle(offset) {
  switch (offset) {
    case 0:
      return 'z-30 translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100 shadow-[0_28px_70px_rgba(0,0,0,0.55)]';
    case 1:
      return 'z-20 translate-x-[132px] -translate-y-10 rotate-[11deg] scale-[0.58] opacity-85 sm:translate-x-[300px] sm:-translate-y-20 sm:scale-[0.68] lg:translate-x-[410px] lg:-translate-y-24 cursor-pointer hover:opacity-100';
    case -1:
      return 'z-20 -translate-x-[132px] -translate-y-10 -rotate-[12deg] scale-[0.58] opacity-85 sm:-translate-x-[300px] sm:-translate-y-20 sm:scale-[0.68] lg:-translate-x-[410px] lg:-translate-y-24 cursor-pointer hover:opacity-100';
    case 2:
      return 'z-10 translate-x-[104px] translate-y-[142px] -rotate-[9deg] scale-[0.50] opacity-75 sm:translate-x-[235px] sm:translate-y-[215px] sm:scale-[0.6] lg:translate-x-[305px] lg:translate-y-[225px] cursor-pointer hover:opacity-95';
    case -2:
      return 'z-10 -translate-x-[104px] translate-y-[142px] rotate-[8deg] scale-[0.50] opacity-75 sm:-translate-x-[235px] sm:translate-y-[215px] sm:scale-[0.6] lg:-translate-x-[305px] lg:translate-y-[225px] cursor-pointer hover:opacity-95';
    default:
      return offset > 0
        ? 'z-0 translate-x-[180px] translate-y-[280px] rotate-[16deg] scale-[0.42] opacity-0 pointer-events-none'
        : 'z-0 -translate-x-[180px] translate-y-[280px] -rotate-[16deg] scale-[0.42] opacity-0 pointer-events-none';
  }
}

export default function FeaturedFrames() {
  const { catalogProducts, websiteConfig, currency } = useStore();

  const featuredProducts = useMemo(() => {
    const selectedIds = websiteConfig?.featuredProductIds || [];
    const selectedList = catalogProducts.filter((p) => {
      if (Array.isArray(p.displaySections)) {
        return p.displaySections.includes('featured-carousel') || selectedIds.includes(p.id);
      }
      return isProductInSection(p, 'featured-carousel') || selectedIds.includes(p.id);
    });
    const base = (selectedList.length > 0 ? selectedList : catalogProducts).slice(0, 18);
    return base.map((p, idx) => ({
      ...p,
      portrait: p.images?.[0] || EDITORIAL_PORTRAITS[idx % EDITORIAL_PORTRAITS.length],
      primaryColor: p.colors?.[0] || { hex: '#D4AF37', lensTint: 'rgba(218, 232, 240, 0.25)' },
    }));
  }, [catalogProducts, websiteConfig?.featuredProductIds]);

  const [activeIndex, setActiveIndex] = useState(0);
  const total = Math.max(1, featuredProducts.length);

  useEffect(() => {
    if (activeIndex >= featuredProducts.length) setActiveIndex(0);
  }, [featuredProducts.length, activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const activeProduct = featuredProducts[activeIndex];

  return (
    <section
      id="featured-products"
      data-section="Featured Products"
      aria-labelledby="featured-products-heading"
      className="relative scroll-mt-28 overflow-hidden border-y border-[#D4AF37]/30 bg-gradient-to-b from-[#16261E] via-[#1B2F25] to-[#14221B] py-14 sm:scroll-mt-36 sm:py-20"
    >
      {/* Subtle Concentric Golden Orbital Rings */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D4AF37]/10 sm:h-[780px] sm:w-[780px]" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D4AF37]/15 sm:h-[520px] sm:w-[520px]" />
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="10" label="Featured Products" sectionId="featured-products" />
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#1F352A] px-3.5 py-1 font-luxury text-[10px] font-bold tracking-[0.22em] text-[#E8C468] uppercase">
            <Sparkles size={11} className="text-[#FF7F50]" /> {websiteConfig?.featuredEyebrow || 'Signature Selection'}
          </span>
          <h2
            id="featured-products-heading"
            className="mt-2.5 font-sans text-3xl font-semibold tracking-tight text-[#F3EADB] sm:text-5xl"
          >
            {websiteConfig?.featuredTitle || 'Featured'}{' '}
            <span className="font-serif italic font-semibold text-[#E8C468]">
              {websiteConfig?.featuredAccent || 'Products'}
            </span>
          </h2>
        </div>

        {/* Orbital Scattered Cards Stage */}
        <div className="relative mt-8 flex h-[435px] items-center justify-center sm:mt-10 sm:h-[500px]">
          {featuredProducts.map((product, idx) => {
            const offset = getCircularOffset(idx, activeIndex, total);
            const isCenter = offset === 0;
            const slotClass = getSlotStyle(offset);

            return (
              <div
                key={product.id}
                onClick={() => {
                  if (!isCenter) setActiveIndex(idx);
                }}
                className={`absolute w-[224px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[305px] ${slotClass}`}
              >
                <div
                  className={`group relative overflow-hidden rounded-3xl border bg-[#1F352A] ${
                    isCenter ? 'border-[#D4AF37]/70' : 'border-[#D4AF37]/30'
                  }`}
                >
                  {/* Editorial Photo Stage */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={product.portrait}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1712] via-[#16261E]/35 to-transparent" />

                    {/* Top-left badge & Top-right floating circular link button */}
                    <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between">
                      <span className="rounded-full border border-[#D4AF37]/50 bg-[#16261E]/85 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#E8C468] uppercase backdrop-blur-sm">
                        {product.badge}
                      </span>

                      {isCenter ? (
                        <Link
                          href={`/product/${product.slug}`}
                          aria-label={`View ${product.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3EADB] text-[#16261E] shadow-lg transition hover:scale-110 hover:bg-[#E55A2B] hover:text-white"
                        >
                          <ArrowUpRight size={16} />
                        </Link>
                      ) : (
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3EADB]/85 text-[#16261E] shadow">
                          <ChevronRight size={15} />
                        </span>
                      )}
                    </div>

                    {/* Floating Eyewear Silhouette Inset + Product Copy at Bottom */}
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                      <div className="mb-2.5 flex items-center gap-2.5 rounded-2xl border border-[#D4AF37]/35 bg-[#F3EADB]/95 px-2.5 py-1.5 shadow-md backdrop-blur-sm">
                        <div className="h-9 w-16 shrink-0">
                          <EyewearVisual
                            shape={product.shape}
                            frameColor={product.primaryColor.hex}
                            lensTint={product.primaryColor.lensTint}
                            showShadow={false}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[10px] font-bold tracking-wider text-[#9A6B16] uppercase">
                            {product.shape} · {product.material}
                          </p>
                          <p className="text-xs font-extrabold text-[#16261E]">
                            {formatPrice(product.price)}{' '}
                            {product.mrp > product.price && (
                              <span className="ml-1 text-[10px] font-normal text-[#6B7A72] line-through">
                                {formatPrice(product.mrp)}
                              </span>
                            )}
                            {currency !== 'USD' && (
                              <span className="ml-1.5 text-[10px] font-bold text-[#9A6B16]">
                                ({formatUsdApprox(product.price)})
                              </span>
                            )}
                          </p>
                        </div>
                      </div>

                      <h3 className="font-luxury text-lg leading-tight font-semibold tracking-wide text-[#F3EADB] uppercase sm:text-xl">
                        {product.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#CFC4B2]">
                        {product.subtitle} — precision optical lenses ready.
                      </p>

                      {isCenter && (
                        <Link
                          href={`/product/${product.slug}`}
                          className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#E55A2B] py-2 text-xs font-bold text-white shadow-md shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50]"
                        >
                          View Frame Details <ArrowUpRight size={14} />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Left / Right Highlighted Navigation Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous featured product"
            className="absolute top-[46%] left-1 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FFF3D1] bg-gradient-to-br from-[#FAF6EE] via-[#F2D680] to-[#D4AF37] text-[#16261E] ring-4 ring-[#E55A2B]/35 shadow-[0_0_24px_rgba(232,196,104,0.55)] transition duration-300 hover:scale-110 hover:border-white hover:from-[#E55A2B] hover:via-[#E55A2B] hover:to-[#FF7F50] hover:text-white hover:ring-[#FF7F50]/50 sm:top-1/2 sm:left-8 sm:h-14 sm:w-14 lg:left-24"
          >
            <ChevronLeft size={20} strokeWidth={2.5} className="sm:h-6 sm:w-6" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next featured product"
            className="absolute top-[46%] right-1 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FFF3D1] bg-gradient-to-br from-[#FAF6EE] via-[#F2D680] to-[#D4AF37] text-[#16261E] ring-4 ring-[#E55A2B]/35 shadow-[0_0_24px_rgba(232,196,104,0.55)] transition duration-300 hover:scale-110 hover:border-white hover:from-[#E55A2B] hover:via-[#E55A2B] hover:to-[#FF7F50] hover:text-white hover:ring-[#FF7F50]/50 sm:top-1/2 sm:right-8 sm:h-14 sm:w-14 lg:right-24"
          >
            <ChevronRight size={20} strokeWidth={2.5} className="sm:h-6 sm:w-6" />
          </button>
        </div>

        {/* Bottom Progress Indicator + View All CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-5 sm:mt-10">
          <div className="flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#1F352A] px-3.5 py-2">
            {featuredProducts.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                aria-label={`Select ${p.name}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex ? 'w-6 bg-[#E55A2B]' : 'w-2 bg-[#D4AF37]/40 hover:bg-[#E8C468]'
                }`}
              />
            ))}
            <span className="ml-2 font-mono text-[11px] font-bold text-[#E8C468]">
              0{activeIndex + 1} / 0{total}
            </span>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/55 bg-[#F3EADB] px-5 py-2 text-xs font-bold text-[#16261E] shadow-sm transition hover:border-[#E55A2B] hover:bg-[#E55A2B] hover:text-white"
          >
            Explore All {activeProduct ? 'Featured' : 'Frames'} <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
