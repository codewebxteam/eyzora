'use client';

import Link from 'next/link';
import { ShoppingBag, ArrowRight, Droplets } from 'lucide-react';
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
      colorHex: '#0E7FC0',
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
      className="relative scroll-mt-28 border-y border-[#D4AF37]/40 bg-gradient-to-b from-[#FAF6EE] via-[#F3EADB] to-[#EAE0CC] py-14 sm:scroll-mt-36 sm:py-20"
    >
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#D4AF37]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="05" label="Contact Lenses" sectionId="contact-lenses" theme="light" />

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div id="home-contact-lenses-heading">
            <SectionHeading
              eyebrow={websiteConfig?.contactLensesEyebrow || 'Hydrogel & Color Optics'}
              title={websiteConfig?.contactLensesTitle || 'Contact Lenses'}
              accentWord={websiteConfig?.contactLensesAccent || '& Care'}
              subtitle={
                websiteConfig?.contactLensesSubtitle ||
                '6 breathable daily, monthly, toric, colored & lens-care essentials ready for Pan-India dispatch.'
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

        {/* 6 Real Listed Contact Lens Product Cards */}
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CONTACT_LENS_PRODUCTS.map((item) => {
            const discountPercent =
              item.mrp > item.price ? Math.round(((item.mrp - item.price) / item.mrp) * 100) : 0;

            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#355545] bg-[#1F352A] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-xl"
              >
                {/* Real Contact Lens Photo Stage */}
                <Link
                  href="/contact-lenses"
                  className="relative block aspect-[4/3] overflow-hidden border-b border-[#D4AF37]/25 bg-white"
                >
                  <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-1.5">
                    {discountPercent > 0 && (
                      <span className="rounded-full bg-[#E55A2B] px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
                        {discountPercent}% OFF
                      </span>
                    )}
                    <span className="rounded-full bg-[#16261E]/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#E8C468] backdrop-blur-xs">
                      {item.wearType}
                    </span>
                  </div>

                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>

                {/* Dark Emerald Listed Product Body */}
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 font-luxury text-[10px] font-bold tracking-widest text-[#E8C468] uppercase">
                        <Droplets size={11} className="text-[#FF7F50]" /> {item.badge}
                      </span>
                      <StarRating rating={item.rating} count={item.reviewCount} size={12} />
                    </div>

                    <Link href="/contact-lenses" className="mt-1.5 block">
                      <h3 className="text-base font-semibold text-[#F3EADB] transition group-hover:text-[#FF7F50]">
                        {item.name}
                      </h3>
                    </Link>

                    <p className="mt-0.5 text-xs font-medium text-[#E8C468]/90">
                      {item.packSize} · {item.waterContent}
                    </p>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#CFC4B2]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#355545] pt-3.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-bold text-[#F3EADB]">{formatPrice(item.price)}</span>
                      {item.mrp > item.price && (
                        <span className="text-xs text-[#9BB0A3] line-through">{formatPrice(item.mrp)}</span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleQuickAddBox(item)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#FF7F50]"
                    >
                      <ShoppingBag size={13} /> Add Box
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
