'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Tag, Copy, Check, ChevronLeft, ChevronRight, Sparkles, ArrowRight, Ticket } from 'lucide-react';
import { ACTIVE_OFFERS } from '../../data/categories';
import { useStore } from '../../context/StoreContext';
import EyewearVisual from '../common/EyewearVisual';
import SectionHeading from '../common/SectionHeading';
import SectionRefTag from './SectionRefTag';

const OFFER_VISUALS = {
  EYZORA20: {
    image: '/home-images/ldu3ry8uqw4nrchxwjty.webp',
    badgeValue: '20% OFF',
    shape: 'Square',
    frameColor: '#16261E',
    lensTint: 'rgba(212, 175, 55, 0.16)',
    targetHref: '/shop',
  },
  FIRST500: {
    image: '/home-images/ifr6lmn12zvjzccoydbk.webp',
    badgeValue: '₹500 OFF',
    shape: 'Round',
    frameColor: '#C9962B',
    lensTint: 'rgba(218, 232, 240, 0.25)',
    targetHref: '/shop?category=eyeglasses',
  },
  SUNPAIR15: {
    image: '/home-images/xikdzjjmq10pv8clcqju.webp',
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
    image: '/home-images/ldu3ry8uqw4nrchxwjty.webp',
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
      showToast(`Offer ${currentOffer.code} copied! Add frames above ₹${currentOffer.minOrder} to claim.`);
    }
    router.push(visual.targetHref);
  };

  return (
    <section
      id="offers"
      data-section="Offers & Discounts"
      aria-labelledby="offers-heading"
      className="relative scroll-mt-28 overflow-x-clip border-b border-[#D4AF37]/30 bg-gradient-to-b from-[#16261E] via-[#1B2F25] to-[#16261E] py-12 sm:scroll-mt-36 sm:py-16"
    >
      <div className="pointer-events-none absolute top-0 left-1/3 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="02" label="Offers & Discounts" sectionId="offers" />
        <div id="offers-heading" className="mb-8">
          <SectionHeading
            eyebrow={websiteConfig?.offersEyebrow || 'Privileged Offers'}
            title={websiteConfig?.offersTitle || 'Atelier Offers &'}
            accentWord={websiteConfig?.offersAccent || 'Discounts'}
            subtitle={
              websiteConfig?.offersSubtitle ||
              'Explore curated discounts, copy your voucher code, or claim directly at checkout.'
            }
            align="center"
          />
        </div>

        {/* Main Two-Column Luxury Offer Card */}
        <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-[#1F352A] shadow-2xl">
          <div className="grid items-stretch lg:grid-cols-12">
            {/* LEFT SIDE: Chashme ka Photo + Floating Frame Visual */}
            <div className="relative min-h-[260px] overflow-hidden border-b border-[#D4AF37]/35 bg-[#F3EADB] sm:min-h-[340px] lg:col-span-6 lg:border-r lg:border-b-0">
              <img
                src={visual.image}
                alt={currentOffer.title}
                className="h-full w-full object-cover object-[65%_top] transition-all duration-500"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16261E]/80 via-[#16261E]/15 to-transparent" />

              {/* Top-Left Offer Discount Seal */}
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B] px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-white shadow-lg">
                <Sparkles size={13} /> {visual.badgeValue}
              </div>

              {/* Bottom Floating Eyewear Frame Spotlight Card */}
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-2xl border border-[#D4AF37]/60 bg-[#FAF6EE]/95 p-3 shadow-xl backdrop-blur-md sm:left-4 sm:max-w-xs">
                <div className="flex h-12 w-20 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-inner">
                  <EyewearVisual
                    shape={visual.shape}
                    frameColor={visual.frameColor}
                    lensTint={visual.lensTint}
                    showShadow={false}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-luxury text-[10px] font-bold tracking-wider text-[#9A6B16] uppercase">
                    Featured Offer Pair
                  </p>
                  <p className="truncate text-xs font-bold text-[#16261E]">{visual.shape} Optical Edit</p>
                  <p className="text-[10px] text-[#4C5E54]">Min. order ₹{currentOffer.minOrder}</p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Offer Details + Copy Code + Claim Offer + Arrow Controls */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div>
                {/* Top Row: Tag + Slide Counter & Next/Prev Arrows */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E55A2B]/20 px-3 py-1 text-[11px] font-bold text-[#FF7F50] uppercase">
                      <Tag size={12} /> {currentOffer.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 font-luxury text-[11px] font-bold tracking-widest text-[#E8C468] uppercase">
                      <Ticket size={12} /> 0{activeIdx + 1} / 0{total}
                    </span>
                  </div>

                  {/* Highlighted Arrow Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous offer"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#16261E] text-[#E8C468] shadow-md transition hover:border-[#E55A2B] hover:bg-[#E55A2B] hover:text-white"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next offer"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF3D1] bg-gradient-to-br from-[#FAF6EE] to-[#D4AF37] text-[#16261E] shadow-md transition hover:scale-105 hover:from-[#E55A2B] hover:to-[#FF7F50] hover:text-white"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>

                {/* Offer Title & Copy */}
                <h2 className="mt-5 font-display text-3xl leading-tight font-semibold text-gold-gradient sm:text-4xl">
                  {currentOffer.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CFC4B2]">{currentOffer.description}</p>
                <p className="mt-2 text-xs font-semibold text-[#E8C468]">
                  Applicable on orders above ₹{currentOffer.minOrder} · Cash on Delivery Eligible
                </p>
              </div>

              {/* Bottom Controls: Code Copy Box + Claim Offer CTA + Dots */}
              <div className="mt-6 space-y-4 border-t border-dashed border-[#D4AF37]/40 pt-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  {/* Coupon Code + Copy Code */}
                  <div className="flex flex-1 items-center justify-between rounded-full border border-[#D4AF37]/55 bg-[#16261E] py-1.5 pr-1.5 pl-4">
                    <span className="font-mono text-sm font-bold tracking-widest text-[#E8C468]">
                      {currentOffer.code}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#233D30] px-4 py-2 text-xs font-bold text-[#F3EADB] transition hover:border-[#FF7F50] hover:bg-[#16261E]"
                    >
                      {isCopied ? (
                        <>
                          <Check size={13} className="text-[#FF7F50]" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy size={13} /> Copy Code
                        </>
                      )}
                    </button>
                  </div>

                  {/* Claim Offer CTA */}
                  <button
                    type="button"
                    onClick={handleClaimOffer}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E55A2B] px-7 py-3.5 text-xs font-bold text-white shadow-lg shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50] sm:text-sm"
                  >
                    Claim Offer <ArrowRight size={15} />
                  </button>
                </div>

                {/* Offer Switcher Dots */}
                <div className="flex items-center justify-between text-[11px] text-[#CFC4B2]">
                  <div className="flex items-center gap-1.5">
                    {offerList.map((offer, idx) => (
                      <button
                        key={offer.code}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        aria-label={`Select offer ${offer.code}`}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeIdx ? 'w-7 bg-[#E55A2B]' : 'w-2 bg-[#D4AF37]/35 hover:bg-[#E8C468]'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1 font-semibold text-[#E8C468] hover:text-[#FF7F50]"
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
