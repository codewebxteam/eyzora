'use client';

import Link from 'next/link';
import { ShoppingBag, ArrowRight, Droplets, Sparkles, Star, ShieldCheck } from 'lucide-react';
import { CONTACT_LENS_PRODUCTS } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatPrice';
import SectionHeading from '../common/SectionHeading';
import StarRating from '../common/StarRating';
import SectionRefTag from './SectionRefTag';

export default function ContactLensesSection() {
  const { addToCart, websiteConfig } = useStore();

  const handleQuickAddBox = (item) => {
    addToCart({
      id: item.id,
      slug: item.slug,
      name: item.name,
      shape: 'contact',
      image: item.image || '',
      colorName: item.packSize,
      colorHex: '#2D493B',
      lensName: item.wearType,
      power: item.powers?.[0] || '-1.00',
      unitPrice: item.price,
      quantity: 1,
    });
  };

  return (
    <section
      id="contact-lenses"
      data-section="Contact Lenses"
      aria-labelledby="home-contact-lenses-heading"
      className="relative scroll-mt-28 overflow-hidden border-y border-[#D4AF37]/40 bg-gradient-to-b from-[#FAF6EE] via-[#F3EADB] to-[#EAE0CC] py-12 sm:scroll-mt-36 sm:py-16"
    >
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#D4AF37]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionRefTag num="06" label="Contact Lenses" sectionId="contact-lenses" theme="light" />

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div id="home-contact-lenses-heading">
            <SectionHeading
              eyebrow={websiteConfig?.contactLensesEyebrow || 'Hydrogel & Color Optics'}
              title={websiteConfig?.contactLensesTitle || 'Contact Lenses'}
              accentWord={websiteConfig?.contactLensesAccent || '& Care'}
              subtitle={
                websiteConfig?.contactLensesSubtitle ||
                'Breathable silicone hydrogel dailies, torics, natural tints & lens-care essentials.'
              }
              theme="light"
            />
          </div>

          <Link
            href="/contact-lenses"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#16261E] px-5 py-2.5 text-xs font-bold text-[#F3EADB] shadow-md transition hover:bg-[#E55A2B] hover:text-white"
          >
            Select Lens Power <ArrowRight size={14} />
          </Link>
        </div>

        {/* Highlight Clinical Benefit Strip */}
        <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-6 sm:gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#16261E] px-3 py-1 text-[10px] font-semibold tracking-wide text-[#F3EADB] sm:text-xs">
            <Droplets size={12} className="text-[#FF7F50]" /> Up to 140 Dk/t Oxygen Flow
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-white/80 px-3 py-1 text-[10px] font-semibold tracking-wide text-[#16261E] sm:text-xs">
            <ShieldCheck size={12} className="text-[#2D493B]" /> Class-1 UV &amp; Hyaluronic Lock
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-white/80 px-3 py-1 text-[10px] font-semibold tracking-wide text-[#16261E] sm:text-xs">
            <Sparkles size={12} className="text-[#E55A2B]" /> Zero Power &amp; Custom Rx
          </span>
        </div>

        {/* 2 Products Per Row on Mobile (grid-cols-2), 3 Per Row on Desktop (lg:grid-cols-3) */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-3">
          {(Array.isArray(websiteConfig?.contactLensItems) && websiteConfig.contactLensItems.length > 0
            ? websiteConfig.contactLensItems
            : CONTACT_LENS_PRODUCTS
          ).map((item) => {
            const discountPercent =
              item.mrp > item.price ? Math.round(((item.mrp - item.price) / item.mrp) * 100) : 0;

            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#16261E] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#FF7F50] hover:shadow-2xl sm:rounded-3xl"
              >
                {/* Studio Contact Lens Visual Stage */}
                <Link
                  href="/contact-lenses"
                  className="relative block aspect-[4/3] overflow-hidden border-b border-[#D4AF37]/30 bg-[#EAE0CC]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0D1712]/70 via-transparent to-transparent" />

                  {/* Top Row Badges */}
                  <div className="absolute top-2 right-2 left-2 z-10 flex items-center justify-between gap-1 sm:top-3 sm:right-3 sm:left-3">
                    {discountPercent > 0 ? (
                      <span className="rounded-full bg-[#E55A2B] px-2 py-0.5 text-[9px] font-bold tracking-wide text-white uppercase shadow-sm sm:px-2.5 sm:text-[10px]">
                        {discountPercent}% OFF
                      </span>
                    ) : (
                      <span />
                    )}

                    <span className="inline-flex items-center gap-0.5 rounded-full border border-[#D4AF37]/40 bg-[#16261E]/85 px-1.5 py-0.5 text-[9px] font-bold text-[#F3EADB] backdrop-blur-xs sm:hidden">
                      <Star size={9} className="fill-[#E8C468] text-[#E8C468]" /> {item.rating}
                    </span>
                  </div>

                  {/* Bottom-Left Wear Category Tag */}
                  <span className="absolute bottom-2 left-2 z-10 max-w-[90%] truncate rounded-full border border-[#D4AF37]/45 bg-[#16261E]/85 px-2 py-0.5 text-[9px] font-semibold text-[#E8C468] backdrop-blur-xs sm:bottom-3 sm:left-3 sm:px-2.5 sm:text-[10px]">
                    {item.wearType}
                  </span>
                </Link>

                {/* Rich Optical Details Body */}
                <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
                  <div>
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="inline-flex items-center gap-1 truncate font-luxury text-[8.5px] font-bold tracking-[0.14em] text-[#E8C468] uppercase sm:text-[10px]">
                        <Droplets size={10} className="shrink-0 text-[#FF7F50]" />
                        <span className="truncate">{item.badge}</span>
                      </span>
                      <div className="hidden shrink-0 sm:block">
                        <StarRating rating={item.rating} count={item.reviewCount} size={12} />
                      </div>
                    </div>

                    <Link href="/contact-lenses" className="mt-1 block">
                      <h3 className="line-clamp-2 font-sans text-[13px] leading-snug font-semibold text-[#F3EADB] transition group-hover:text-[#FF7F50] sm:line-clamp-1 sm:text-base">
                        {item.name}
                      </h3>
                    </Link>

                    {/* Clean Optical Spec Chips */}
                    <div className="mt-2 flex flex-wrap gap-1 sm:gap-1.5">
                      <span className="rounded-md border border-[#355545] bg-[#1F352A] px-1.5 py-0.5 text-[9.5px] font-medium text-[#E8C468] sm:px-2 sm:text-[11px]">
                        {item.packSize}
                      </span>
                      <span className="rounded-md border border-[#355545] bg-[#1F352A] px-1.5 py-0.5 text-[9.5px] font-medium text-[#CFC4B2] sm:px-2 sm:text-[11px]">
                        {item.waterContent}
                      </span>
                      {item.baseCurve && (
                        <span className="hidden rounded-md border border-[#355545] bg-[#1F352A] px-2 py-0.5 text-[10.5px] font-medium text-[#9BB0A3] sm:inline-block">
                          BC {item.baseCurve}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 hidden line-clamp-2 text-xs leading-relaxed text-[#CFC4B2] sm:block">
                      {item.description}
                    </p>
                  </div>

                  {/* Price + Action Bar */}
                  <div className="mt-3 flex items-center justify-between gap-1.5 border-t border-[#2D493B] pt-2.5 sm:mt-4 sm:pt-3.5">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-1 sm:gap-2">
                        <span className="text-sm font-bold text-[#F3EADB] sm:text-lg">
                          {formatPrice(item.price)}
                        </span>
                        {item.mrp > item.price && (
                          <span className="text-[10px] text-[#9BB0A3] line-through sm:text-xs">
                            {formatPrice(item.mrp)}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleQuickAddBox(item)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#E55A2B] px-2.5 py-1.5 text-[10.5px] font-bold text-white shadow-sm transition hover:bg-[#FF7F50] sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-xs"
                    >
                      <ShoppingBag size={12} />
                      <span>
                        Add<span className="hidden sm:inline"> Box</span>
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
