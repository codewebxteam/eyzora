'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Copy, Check, ChevronLeft, ChevronRight, ArrowRight, Ticket, Sparkles } from 'lucide-react';
import { ACTIVE_OFFERS } from '../../data/categories';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatPrice';
import SectionRefTag from './SectionRefTag';

const OFFER_VISUALS = {
  EYZORA20: {
    image: '/home-images/posters/offer-eyzora20.jpg',
    suit: '♠',
    suitColor: 'text-[#E8C468]',
    theme: 'emerald',
    fanClass: '-rotate-2 translate-y-1',
    targetHref: '/shop',
  },
  FIRST500: {
    image: '/home-images/posters/poster-packaging-luxe.jpg',
    suit: '♦',
    suitColor: 'text-[#E55A2B]',
    theme: 'cream',
    fanClass: '-rotate-1 translate-y-0.5',
    targetHref: '/shop?category=eyeglasses',
  },
  SUNPAIR15: {
    image: '/home-images/posters/poster-heritage-sun.jpg',
    suit: '♣',
    suitColor: 'text-[#E8C468]',
    theme: 'obsidian',
    fanClass: 'rotate-0',
    targetHref: '/sunglasses',
  },
  BLUECARE10: {
    image: '/home-images/posters/poster-bluecut-studio.jpg',
    suit: '♥',
    suitColor: 'text-[#E55A2B]',
    theme: 'cream',
    fanClass: 'rotate-1 translate-y-0.5',
    targetHref: '/blue-cut',
  },
  LENSDUO250: {
    image: '/products/cl-aqua-daily.jpg',
    suit: '♦',
    suitColor: 'text-[#FF7F50]',
    theme: 'emerald',
    fanClass: 'rotate-2 translate-y-1',
    targetHref: '/contact-lenses',
  },
};

const SUIT_FALLBACKS = ['♠', '♦', '♣', '♥'];
const FAN_CLASSES = ['-rotate-2 translate-y-1', '-rotate-1', 'rotate-0', 'rotate-1', 'rotate-2 translate-y-1'];

function CornerFiligree({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none h-4 w-4 text-[#D4AF37]/60 ${className}`}
    >
      <path d="M2 14V4C2 2.895 2.895 2 4 2H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="5.5" cy="5.5" r="1.3" fill="currentColor" />
    </svg>
  );
}

export default function OffersDiscountsSection() {
  const router = useRouter();
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const lockScrollSyncRef = useRef(false);
  const rafRef = useRef(0);
  const { showToast, cartSubtotal, applyCouponCode, coupons, websiteConfig, currency } = useStore();
  const [activeIdx, setActiveIdx] = useState(0);
  const [copiedCode, setCopiedCode] = useState('');

  const offerList = coupons && coupons.length > 0 ? coupons : ACTIVE_OFFERS;
  const total = offerList.length;

  useEffect(() => {
    if (activeIdx >= total) setActiveIdx(0);
  }, [activeIdx, total]);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const scrollCardIntoView = (idx) => {
    setActiveIdx(idx);
    const track = trackRef.current;
    const card = cardRefs.current[idx];
    if (track && card) {
      lockScrollSyncRef.current = true;
      const targetLeft = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: 'smooth',
      });
      setTimeout(() => {
        lockScrollSyncRef.current = false;
      }, 450);
    }
  };

  const handleTrackScroll = () => {
    if (lockScrollSyncRef.current) return;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const track = trackRef.current;
      if (!track || track.scrollWidth <= track.clientWidth + 8) return;
      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;
      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - trackCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      setActiveIdx((prev) => (prev === closestIdx ? prev : closestIdx));
    });
  };

  const handlePrev = () => {
    const nextIdx = (activeIdx - 1 + total) % total;
    scrollCardIntoView(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (activeIdx + 1) % total;
    scrollCardIntoView(nextIdx);
  };

  const handleCopy = (e, code) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    showToast(`Coupon ${code} copied! Apply it at checkout.`);
    setTimeout(() => setCopiedCode(''), 2500);
  };

  const handleClaimOffer = (e, offer, targetHref) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(offer.code);
    setCopiedCode(offer.code);
    if (cartSubtotal >= offer.minOrder) {
      applyCouponCode(offer.code, cartSubtotal);
    } else {
      showToast(`Offer ${offer.code} copied! Add frames above ${formatPrice(offer.minOrder)} to claim.`);
    }
    router.push(targetHref);
  };

  return (
    <section
      id="offers"
      data-section="Offers & Discounts"
      aria-labelledby="offers-heading"
      className="relative scroll-mt-28 overflow-x-clip border-b border-[#D4AF37]/35 bg-[radial-gradient(ellipse_at_top,#21392D_0%,#15251D_55%,#0F1B15_100%)] py-6 sm:scroll-mt-36 sm:py-9"
    >
      {/* Subtle Ambient Casino-Felt & Gold Radial Lighting (Clipped Safely) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 h-72 w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/12 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionRefTag num="01" label="Offers & Discounts" sectionId="offers" />

        {/* Compact Header + Deck Arrow Controls */}
        <div id="offers-heading" className="mb-2 flex items-center justify-between gap-3 sm:mb-3">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 font-luxury text-[9.5px] font-bold tracking-[0.22em] text-[#E8C468] uppercase sm:text-[10.5px]">
              <Sparkles size={11} className="text-[#FF7F50]" />
              {websiteConfig?.offersEyebrow || 'Privileged Offer Deck'}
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
              aria-label="Previous offer card"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#1F352A] text-[#E8C468] shadow-sm transition hover:border-[#E55A2B] hover:bg-[#E55A2B] hover:text-white sm:h-9 sm:w-9"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next offer card"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FFF3D1] bg-gradient-to-br from-[#FAF6EE] to-[#D4AF37] text-[#16261E] shadow-sm transition hover:scale-105 hover:from-[#E55A2B] hover:to-[#FF7F50] hover:text-white sm:h-9 sm:w-9"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontally Scrollable Fanned Luxury Playing-Card Deck */}
      <div className="relative mx-auto max-w-7xl overflow-x-clip">
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="relative flex snap-x snap-mandatory items-center -space-x-3 overflow-x-auto px-10 py-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-space-x-2.5 sm:px-10 sm:py-10 xl:justify-center"
        >
          {offerList.map((offer, idx) => {
            const preset = OFFER_VISUALS[offer.code] || {};
            const isSelected = idx === activeIdx;
            const isCopied = copiedCode === offer.code;
            const suit = preset.suit || SUIT_FALLBACKS[idx % SUIT_FALLBACKS.length];
            const theme = preset.theme || (idx % 2 === 1 ? 'cream' : 'emerald');
            const isCream = theme === 'cream';
            const suitColor =
              preset.suitColor || (suit === '♦' || suit === '♥' ? 'text-[#E55A2B]' : 'text-[#E8C468]');
            const discountText =
              offer.type === 'percent' ? `${offer.value}% OFF` : `${formatPrice(offer.value)} OFF`;
            const cornerRank =
              offer.type === 'percent'
                ? `${offer.value}%`
                : currency === 'USD'
                ? formatPrice(offer.value)
                : `₹${offer.value}`;
            const imageSrc = offer.image || preset.image || '/home-images/posters/offer-eyzora20.jpg';
            const targetHref = offer.targetHref || preset.targetHref || '/shop';
            const fanClass = preset.fanClass || FAN_CLASSES[idx % FAN_CLASSES.length];

            return (
              <article
                key={offer.code}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onMouseEnter={() => {
                  if (trackRef.current && trackRef.current.scrollWidth <= trackRef.current.clientWidth + 8) {
                    setActiveIdx(idx);
                  }
                }}
                onClick={() => scrollCardIntoView(idx)}
                className={`group relative flex w-[244px] shrink-0 snap-center cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border-2 p-3 transition-all duration-300 ease-out sm:w-[264px] sm:p-3.5 ${
                  isCream
                    ? 'bg-gradient-to-br from-[#FFFDF9] via-[#FAF5E9] to-[#EBDAC0] text-[#16261E]'
                    : theme === 'obsidian'
                    ? 'bg-gradient-to-br from-[#272219] via-[#171612] to-[#0E1612] text-[#F3EADB]'
                    : 'bg-gradient-to-br from-[#223C2F] via-[#16261E] to-[#0D1812] text-[#F3EADB]'
                } ${
                  isSelected
                    ? 'z-30 -translate-y-4 rotate-0 scale-[1.06] border-[#FF7F50] opacity-100 brightness-100 shadow-[0_28px_56px_rgba(0,0,0,0.68),0_0_28px_rgba(229,90,43,0.34)] ring-2 ring-[#FF7F50] sm:-translate-y-5'
                    : `${fanClass} z-10 scale-[0.93] border-[#D4AF37]/70 opacity-80 brightness-[0.88] shadow-[0_12px_26px_rgba(0,0,0,0.42)] hover:z-20 hover:-translate-y-2 hover:rotate-0 hover:scale-[0.98] hover:opacity-100 hover:brightness-100`
                }`}
              >
                {/* Foil Shimmer Highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(232,196,104,0.18),transparent_58%)]"
                />

                {/* Double Playing-Card Inner Etched Frame + 4 Corner Filigrees */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-1.5 rounded-[18px] border ${
                    isCream ? 'border-[#D4AF37]/50' : 'border-[#D4AF37]/35'
                  }`}
                />
                <CornerFiligree className="absolute top-2.5 left-2.5" />
                <CornerFiligree className="absolute top-2.5 right-2.5 rotate-90" />
                <CornerFiligree className="absolute bottom-2.5 left-2.5 -rotate-90" />
                <CornerFiligree className="absolute right-2.5 bottom-2.5 rotate-180" />

                {/* Top Card Corner Index + Luxury Offer Pill */}
                <div className="relative z-10 flex items-start justify-between gap-2 px-2 pt-1.5">
                  <div className="flex flex-col items-center leading-none">
                    <span
                      className={`font-display text-sm font-bold sm:text-base ${
                        isCream ? 'text-[#16261E]' : 'text-[#E8C468]'
                      }`}
                    >
                      {cornerRank}
                    </span>
                    <span className={`mt-0.5 text-sm leading-none ${suitColor}`}>{suit}</span>
                  </div>

                  <span
                    className={`rounded-full px-2.5 py-0.5 font-luxury text-[9px] font-bold tracking-wider uppercase shadow-xs ${
                      isCream
                        ? 'bg-[#16261E] text-[#E8C468]'
                        : 'border border-[#D4AF37]/55 bg-[#121F18]/90 text-[#E8C468]'
                    }`}
                  >
                    {offer.tag}
                  </span>
                </div>

                {/* Arched Cameo Promotional Image Stage */}
                <div className="relative z-10 mx-1 mt-2 overflow-hidden rounded-t-[26px] rounded-b-xl border border-[#D4AF37]/55 bg-[#121F18] shadow-inner">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={imageSrc}
                      alt={offer.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C1510]/80 via-transparent to-transparent" />

                    {/* Center Jewel Suit Divider Badge */}
                    <span className="absolute bottom-2 left-2 rounded-full bg-gradient-to-r from-[#E55A2B] to-[#FF7F50] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-white shadow-md">
                      {discountText}
                    </span>

                    <span
                      className={`absolute right-2 bottom-2 flex h-6 w-6 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#16261E]/90 text-xs shadow ${suitColor}`}
                    >
                      {suit}
                    </span>
                  </div>
                </div>

                {/* Card Copy + Min Order */}
                <div className="relative z-10 mt-2.5 px-2 text-center">
                  <h3
                    className={`line-clamp-2 font-display text-[15px] leading-snug font-semibold sm:text-[17px] ${
                      isCream ? 'text-[#16261E]' : 'text-[#F3EADB]'
                    }`}
                  >
                    {offer.title}
                  </h3>
                  <div className="mt-1 flex items-center justify-center gap-2">
                    <span className="h-px w-4 bg-[#D4AF37]/50" />
                    <p
                      className={`text-[10.5px] font-semibold ${
                        isCream ? 'text-[#4C5E54]' : 'text-[#E8C468]/90'
                      }`}
                    >
                      Min. {formatPrice(offer.minOrder)}
                    </p>
                    <span className="h-px w-4 bg-[#D4AF37]/50" />
                  </div>
                </div>

                {/* Metallic Coupon Strip + Claim Pill + Bottom Mirrored Index */}
                <div className="relative z-10 mt-2.5 space-y-2 border-t border-dashed border-[#D4AF37]/45 px-2 pt-2.5 pb-1">
                  <div
                    className={`flex items-center justify-between rounded-full border py-1 pr-1 pl-3 shadow-xs ${
                      isCream
                        ? 'border-[#D4AF37]/70 bg-white text-[#16261E]'
                        : 'border-[#D4AF37]/50 bg-[#101C16] text-[#E8C468]'
                    }`}
                  >
                    <span className="truncate font-mono text-[11px] font-bold tracking-wider">
                      {offer.code}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => handleCopy(e, offer.code)}
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                        isCream
                          ? 'bg-[#16261E] text-[#E8C468] hover:bg-[#E55A2B] hover:text-white'
                          : 'bg-[#233D30] text-[#F3EADB] hover:bg-[#E55A2B] hover:text-white'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check size={11} className="text-[#FF7F50]" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy size={11} /> Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={(e) => handleClaimOffer(e, offer, targetHref)}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-gradient-to-r from-[#E55A2B] to-[#FF7F50] py-1.5 text-[11px] font-bold text-white shadow-[0_6px_14px_rgba(229,90,43,0.35)] transition hover:brightness-110"
                    >
                      Claim Offer <ArrowRight size={12} />
                    </button>

                    {/* Mirrored Bottom-Right Corner Pip */}
                    <div className="flex rotate-180 flex-col items-center leading-none">
                      <span
                        className={`font-display text-xs font-bold ${
                          isCream ? 'text-[#16261E]' : 'text-[#E8C468]'
                        }`}
                      >
                        {cornerRank}
                      </span>
                      <span className={`text-xs leading-none ${suitColor}`}>{suit}</span>
                    </div>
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
