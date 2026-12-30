'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Tag, Copy, Check, ChevronLeft, ChevronRight, Sparkles, ArrowRight, Ticket } from 'lucide-react';
import { ACTIVE_OFFERS } from '../../data/categories';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatPrice';
import EyewearVisual from '../common/EyewearVisual';
import SectionRefTag from './SectionRefTag';

const OFFER_VISUALS = {
  EYZORA20: {
    image: '/home-images/posters/offer-eyzora20.jpg',
    badgeValue: '20% OFF',
    shape: 'Square',
    frameColor: '#16261E',
    lensTint: 'rgba(212, 175, 55, 0.16)',
    targetHref: '/shop',
  },
  FIRST500: {
    image: '/home-images/posters/poster-packaging-luxe.jpg',
    badgeValue: '₹500 OFF',
    shape: 'Round',
    frameColor: '#C9962B',
    lensTint: 'rgba(218, 232, 240, 0.25)',
    targetHref: '/shop?category=eyeglasses',
  },
  SUNPAIR15: {
    image: '/home-images/posters/poster-heritage-sun.jpg',
    badgeValue: '15% OFF',
    shape: 'Aviator',
    frameColor: '#16261E',
    lensTint: 'rgba(164, 108, 48, 0.65)',
    targetHref: '/shop?category=sunglasses',
  },
};

export default function OffersDiscountsSection() {
  const router = useRouter();
  const { showToast, cartSubtotal, applyCouponCode, coupons, websiteConfig } = useStore();
  const [activeIdx, setActiveIdx] = useState(0);
  const [copiedCode, setCopiedCode] = useState('');

  const offerList = coupons && coupons.length > 0 ? coupons : ACTIVE_OFFERS;
  const total = offerList.length;

  useEffect(() => {
    if (activeIdx >= total) setActiveIdx(0);
  }, [activeIdx, total]);

  const currentOffer = offerList[activeIdx] || offerList[0];
  const fallbackVisual = {
    image: '/home-images/posters/offer-eyzora20.jpg',
    badgeValue:
      currentOffer.type === 'percent' ? `${currentOffer.value}% OFF` : `₹${currentOffer.value} OFF`,
    shape: 'Square',
    frameColor: '#16261E',
    lensTint: 'rgba(212, 175, 55, 0.16)',
    targetHref: '/shop',
  };
  const visual = OFFER_VISUALS[currentOffer.code] || fallbackVisual;
  const isCopied = copiedCode === currentOffer.code;

  const handlePrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIdx((prev) => (prev + 1) % total);

  const handleCopy = () => {
    navigator.clipboard?.writeText(currentOffer.code);
    setCopiedCode(currentOffer.code);
    showToast(`Coupon ${currentOffer.code} copied! Apply it at checkout.`);
    setTimeout(() => setCopiedCode(''), 2500);
  };

  const handleClaimOffer = () => {
    navigator.clipboard?.writeText(currentOffer.code);
    setCopiedCode(currentOffer.code);
    if (cartSubtotal >= currentOffer.minOrder) {
      applyCouponCode(currentOffer.code, cartSubtotal);
    } else {
      showToast(`Offer ${currentOffer.code} copied! Add frames above ${formatPrice(currentOffer.minOrder)} to claim.`);
    }
    router.push(visual.targetHref);
  };

  return (
    <section
      id="offers"
      data-section="Offers & Discounts"
      aria-labelledby="offers-heading"
      className="relative scroll-mt-28 overflow-x-clip border-b border-[#D4AF37]/30 bg-gradient-to-b from-[#16261E] via-[#1B2F25] to-[#16261E] py-6 sm:scroll-mt-36 sm:py-10"
    >
      <div className="pointer-events-none absolute top-0 left-1/3 h-56 w-56 rounded-full bg-[#D4AF37]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionRefTag num="01" label="Offers & Discounts" sectionId="offers" />

        {/* Compact Single-Row Header */}
        <div id="offers-heading" className="mb-3.5 flex items-center justify-between gap-3 sm:mb-5">
          <div className="min-w-0">
            <p className="font-luxury text-[9.5px] font-bold tracking-[0.22em] text-[#E8C468] uppercase sm:text-[10.5px]">
              {websiteConfig?.offersEyebrow || 'Privileged Offers'}
            </p>
            <h2 className="font-display text-xl leading-tight font-semibold text-[#F3EADB] sm:text-3xl">
              {websiteConfig?.offersTitle || 'Atelier Offers &'}{' '}
              <span className="italic text-[#FF7F50]">
                {websiteConfig?.offersAccent || 'Discounts'}
              </span>
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <span className="hidden items-center gap-1 font-luxury text-[11px] font-bold tracking-widest text-[#E8C468] uppercase sm:inline-flex">
              <Ticket size={12} /> 0{activeIdx + 1} / 0{total}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous offer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#1F352A] text-[#E8C468] shadow-sm transition hover:border-[#E55A2B] hover:bg-[#E55A2B] hover:text-white sm:h-9 sm:w-9"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next offer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FFF3D1] bg-gradient-to-br from-[#FAF6EE] to-[#D4AF37] text-[#16261E] shadow-sm transition hover:scale-105 hover:from-[#E55A2B] hover:to-[#FF7F50] hover:text-white sm:h-9 sm:w-9"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Compact Two-Column Offer Card */}
        <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#1F352A] shadow-2xl sm:rounded-3xl">
          <div className="grid items-stretch lg:grid-cols-12">
            {/* LEFT SIDE: Promotional Offer Gift/Frame Photo */}
            <div className="relative aspect-[16/9] overflow-hidden border-b border-[#D4AF37]/35 bg-[#16261E] lg:col-span-5 lg:aspect-auto lg:min-h-[260px] lg:border-r lg:border-b-0">
              <img
                src={visual.image}
                alt={currentOffer.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-all duration-500"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1712]/70 via-transparent to-[#0D1712]/15" />

              {/* Top-Left Bold Promo Discount Seal */}
              <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-[#E55A2B] px-3 py-1 text-[10.5px] font-extrabold tracking-wide text-white shadow-lg sm:top-3.5 sm:left-3.5 sm:px-3.5 sm:py-1.5 sm:text-xs">
                <Sparkles size={12} /> {visual.badgeValue}
              </div>

              {/* Mobile Counter Pill Top-Right */}
              <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/55 bg-[#16261E]/85 px-2.5 py-0.5 font-luxury text-[9.5px] font-bold tracking-wider text-[#E8C468] backdrop-blur-xs sm:hidden">
                0{activeIdx + 1} / 0{total}
              </span>

              {/* Desktop-only Floating Silhouette Badge (kept hidden on phone so image stays clean & compact) */}
              <div className="absolute bottom-3.5 left-3.5 hidden items-center gap-2.5 rounded-2xl border border-[#D4AF37]/60 bg-[#FAF6EE]/95 p-2.5 shadow-xl backdrop-blur-md sm:flex">
                <div className="flex h-10 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-inner">
                  <EyewearVisual
                    shape={visual.shape}
                    frameColor={visual.frameColor}
                    lensTint={visual.lensTint}
                    showShadow={false}
                  />
                </div>
                <div className="pr-1">
                  <p className="font-luxury text-[9px] font-bold tracking-wider text-[#9A6B16] uppercase">
                    Offer Valid On
                  </p>
                  <p className="text-xs font-bold text-[#16261E]">{visual.shape} &amp; More</p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Crisp Offer Details + Single-Row Code & Claim Bar */}
            <div className="flex flex-col justify-between p-4 sm:p-6 lg:col-span-7 lg:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E55A2B]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#FF7F50] uppercase sm:px-3 sm:py-1 sm:text-[11px]">
                    <Tag size={11} /> {currentOffer.tag}
                  </span>
                  <span className="text-[10.5px] font-semibold text-[#E8C468] sm:text-xs">
                    Min. order {formatPrice(currentOffer.minOrder)} · COD &amp; Global Ready
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-xl leading-snug font-semibold text-gold-gradient sm:mt-3.5 sm:text-3xl">
                  {currentOffer.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#CFC4B2] sm:mt-1.5 sm:text-sm">
                  {currentOffer.description}
                </p>
              </div>

              {/* Compact Side-by-Side Coupon & Claim Row (Fits 1 Row Even on Mobile) */}
              <div className="mt-3.5 space-y-2.5 border-t border-dashed border-[#D4AF37]/35 pt-3.5 sm:mt-5 sm:space-y-3 sm:pt-4">
                <div className="flex items-stretch gap-2 sm:gap-3">
                  {/* Coupon Code + Copy */}
                  <div className="flex min-w-0 flex-1 items-center justify-between rounded-full border border-[#D4AF37]/55 bg-[#16261E] py-1 pr-1 pl-3 sm:pl-4">
                    <span className="truncate font-mono text-xs font-bold tracking-wider text-[#E8C468] sm:text-sm sm:tracking-widest">
                      {currentOffer.code}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#D4AF37]/40 bg-[#233D30] px-2.5 py-1.5 text-[10.5px] font-bold text-[#F3EADB] transition hover:border-[#FF7F50] hover:bg-[#16261E] sm:gap-1.5 sm:px-3.5 sm:text-xs"
                    >
                      {isCopied ? (
                        <>
                          <Check size={12} className="text-[#FF7F50]" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy size={12} /> Copy
                        </>
                      )}
                    </button>
                  </div>

                  {/* Claim Offer CTA */}
                  <button
                    type="button"
                    onClick={handleClaimOffer}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#E55A2B] px-4 py-2 text-[11px] font-bold text-white shadow-md shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50] sm:px-6 sm:py-2.5 sm:text-xs"
                  >
                    Claim<span className="hidden sm:inline"> Offer</span> <ArrowRight size={13} />
                  </button>
                </div>

                {/* Dots + Next Offer */}
                <div className="flex items-center justify-between text-[11px] text-[#CFC4B2]">
                  <div className="flex items-center gap-1.5">
                    {offerList.map((offer, idx) => (
                      <button
                        key={offer.code}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        aria-label={`Select offer ${offer.code}`}
                        className={`h-1.5 rounded-full transition-all sm:h-2 ${
                          idx === activeIdx ? 'w-6 bg-[#E55A2B]' : 'w-1.5 bg-[#D4AF37]/35 hover:bg-[#E8C468] sm:w-2'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#E8C468] hover:text-[#FF7F50]"
                  >
                    Next Offer <ChevronRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
