'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { isProductInSection } from '../../lib/adminStore';
import EyewearVisual from '../common/EyewearVisual';
import SectionRefTag from './SectionRefTag';

export default function ProductsShowcaseSection() {
  const { catalogProducts, websiteConfig } = useStore();
  const trackRef = useRef(null);
  const stripProducts = catalogProducts.filter((p) => isProductInSection(p, 'signature-strip'));
  const displayProducts = (stripProducts.length > 0 ? stripProducts : catalogProducts).slice(0, 24);
  const heading = websiteConfig?.productsHeading || 'Signature';
  const accent = websiteConfig?.productsAccent || 'Products';
  const ctaLabel = websiteConfig?.productsCtaLabel || 'Explore Shop';

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === 'left' ? -320 : 320,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="products"
      data-section="Products"
      aria-labelledby="home-products-heading"
      className="relative scroll-mt-28 border-b border-[#D4AF37]/40 bg-[#FAF6EE] py-7 sm:scroll-mt-36 sm:py-9"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="02" label="Products" sectionId="products" theme="light" />

        {/* Compact Header + Arrows + Shop CTA */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2.5">
            <h2
              id="home-products-heading"
              className="font-sans text-xl font-semibold tracking-tight text-[#16261E] sm:text-2xl"
            >
              {heading} <span className="font-serif italic text-[#E55A2B]">{accent}</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => scrollTrack('left')}
                aria-label="Scroll products left"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/55 bg-white text-[#16261E] transition hover:border-[#E55A2B] hover:bg-[#E55A2B] hover:text-white"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('right')}
                aria-label="Scroll products right"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/55 bg-white text-[#16261E] transition hover:border-[#E55A2B] hover:bg-[#E55A2B] hover:text-white"
              >
                <ChevronRight size={15} />
              </button>
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center gap-1 rounded-full bg-[#16261E] px-3.5 py-1.5 text-[11px] font-bold text-[#F3EADB] transition hover:bg-[#E55A2B] hover:text-white sm:text-xs"
            >
              {ctaLabel} <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        {/* Single Horizontal Scrollable Strip — Visual + Product Name Only */}
        <div
          ref={trackRef}
          className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4"
        >
          {displayProducts.map((product) => {
            const primaryColor = product.colors?.[0] || {
              hex: '#161A20',
              lensTint: 'rgba(218, 232, 240, 0.25)',
            };
            return (
              <Link
                key={product.id}
                href="/shop"
                className="group flex w-[156px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E55A2B] hover:shadow-md sm:w-[184px]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                  {product.images?.[0] ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#F3EADB]/65 p-3">
                      <EyewearVisual
                        shape={product.shape}
                        frameColor={primaryColor.hex}
                        lensTint={primaryColor.lensTint}
                        showShadow={false}
                        className="h-full w-full max-w-[140px] transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                </div>
                <div className="border-t border-[#D4AF37]/20 px-3 py-2.5 text-center">
                  <h3 className="truncate text-xs font-semibold text-[#16261E] transition group-hover:text-[#E55A2B] sm:text-[13px]">
                    {product.name}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
