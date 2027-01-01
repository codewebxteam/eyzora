'use client';

import { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../../data/reviews';
import { useStore } from '../../context/StoreContext';
import SectionRefTag from './SectionRefTag';

function ReviewerAvatar({ index }) {
  const isFemale = index % 2 === 1;
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#D4AF37]/45 bg-[#EDF3F0]">
      <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" aria-hidden="true">
        <circle cx="20" cy="40" r="15" fill="#DCE6E1" />
        {/* Hair / Silhouette */}
        {isFemale ? (
          <>
            <path d="M12 18 C12 9, 28 9, 28 18 L29 26 C26 24, 14 24, 11 26 Z" fill="#16261E" />
            <circle cx="14" cy="24" r="3" fill="#16261E" />
          </>
        ) : (
          <path d="M13 15 C13 9, 27 9, 27 15 C27 13, 13 13, 13 15 Z" fill="#16261E" />
        )}
        {/* Face */}
        <circle cx="20" cy="17" r="6" fill="#FFFFFF" />
        {/* Subtle Eyeglasses Touch */}
        <rect x="15.5" y="15.5" width="3.8" height="2.6" rx="1" stroke="#2D493B" strokeWidth="0.9" />
        <rect x="20.7" y="15.5" width="3.8" height="2.6" rx="1" stroke="#2D493B" strokeWidth="0.9" />
        <line x1="19.3" y1="16.6" x2="20.7" y2="16.6" stroke="#2D493B" strokeWidth="0.9" />
      </svg>
    </div>
  );
}

export default function CustomerTestimonials() {
  const { websiteConfig } = useStore();
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const lockScrollRef = useRef(false);
  const rafRef = useRef(0);

  const reviews =
    Array.isArray(websiteConfig?.testimonials) && websiteConfig.testimonials.length > 0
      ? websiteConfig.testimonials
      : CUSTOMER_REVIEWS;

  const [activeIdx, setActiveIdx] = useState(0);
  const total = reviews.length;

  useEffect(() => {
    if (activeIdx >= total) setActiveIdx(0);
  }, [activeIdx, total]);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const scrollToReview = (idx) => {
    setActiveIdx(idx);
    const track = trackRef.current;
    const card = cardRefs.current[idx];
    if (track && card) {
      lockScrollRef.current = true;
      const targetLeft = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: 'smooth',
      });
      setTimeout(() => {
        lockScrollRef.current = false;
      }, 450);
    }
  };

  const handleTrackScroll = () => {
    if (lockScrollRef.current) return;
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

  return (
    <section
      id="testimonials"
      data-section="Patient Stories"
      aria-label="Customer Testimonials"
      className="relative scroll-mt-28 overflow-x-clip border-t border-[#D9CCB3] bg-[#F3EADB] py-12 sm:scroll-mt-36 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionRefTag num="19" label="Patient Stories" sectionId="testimonials" theme="light" />

        {/* Centered Editorial Title Like Reference */}
        <div className="text-center">
          <p className="font-luxury text-[10px] font-bold tracking-[0.26em] text-[#9A6B16] uppercase">
            {websiteConfig?.reviewsEyebrow || 'Patient Stories'}
          </p>
          <h2 className="mt-1.5 font-sans text-3xl font-semibold tracking-tight text-[#16261E] sm:text-4xl">
            {websiteConfig?.reviewsTitle && websiteConfig.reviewsTitle !== 'Trusted by'
              ? websiteConfig.reviewsTitle
              : 'Words we'}{' '}
            <span className="font-serif italic font-semibold text-[#E55A2B]">
              {websiteConfig?.reviewsAccent && websiteConfig.reviewsAccent !== 'Wearers & Optometrists'
                ? websiteConfig.reviewsAccent
                : 'live by'}
            </span>
          </h2>
        </div>
      </div>

      {/* Layered Overlapping Stacked Review Cards */}
      <div className="relative mx-auto mt-4 max-w-7xl overflow-x-clip">
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="relative flex snap-x snap-mandatory items-stretch -space-x-8 overflow-x-auto px-8 py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-space-x-5 sm:px-10 sm:py-8 xl:justify-center"
        >
          {reviews.map((review, idx) => {
            const isSelected = idx === activeIdx;
            const starCount = Math.round(Number(review.rating || 5));

            return (
              <article
                key={review.id || idx}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onMouseEnter={() => {
                  if (trackRef.current && trackRef.current.scrollWidth <= trackRef.current.clientWidth + 8) {
                    setActiveIdx(idx);
                  }
                }}
                onClick={() => scrollToReview(idx)}
                className={`relative flex min-h-[345px] w-[236px] shrink-0 snap-center cursor-pointer flex-col justify-between rounded-[30px] border-[6px] bg-white p-5 transition-all duration-300 ease-out sm:min-h-[365px] sm:w-[258px] sm:p-6 ${
                  isSelected
                    ? 'z-30 -translate-y-2.5 scale-[1.03] border-[#D4AF37]/75 shadow-[0_22px_44px_rgba(22,38,30,0.2)] ring-2 ring-[#E55A2B]/65'
                    : 'z-10 border-[#E5DEC9] opacity-95 shadow-[-12px_10px_28px_rgba(22,38,30,0.12)] hover:z-20 hover:-translate-y-1'
                }`}
                style={!isSelected ? { zIndex: 10 + idx } : undefined}
              >
                {/* Top Row: Round Avatar + Stars */}
                <div>
                  <div className="flex items-center gap-3">
                    <ReviewerAvatar index={idx} />
                    <div className="flex items-center gap-0.5" aria-label={`${starCount} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          size={15}
                          className={
                            sIdx < starCount
                              ? 'fill-[#E8B535] text-[#E8B535]'
                              : 'fill-[#E5DEC9] text-[#E5DEC9]'
                          }
                        />
                      ))}
                    </div>
                  </div>

                  {/* Clean Readable Review Body */}
                  <p className="mt-5 font-sans text-[13.5px] leading-[1.6] text-[#2F4238] sm:text-sm">
                    {review.quote}
                  </p>
                </div>

                {/* Bottom Italic Customer Signature + Date */}
                <div className="mt-6 pt-2">
                  <p className="font-serif text-lg leading-tight font-bold italic text-[#16261E] sm:text-xl">
                    {review.customer}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#6B7A72]">
                    {review.date}
                    {review.city ? ` · ${review.city}` : ''}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Pill Dot Navigation + Subtle Arrows */}
        <div className="mt-1 flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollToReview((activeIdx - 1 + total) % total)}
            aria-label="Previous review"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-white text-[#16261E] shadow-xs transition hover:border-[#E55A2B] hover:bg-[#E55A2B] hover:text-white"
          >
            <ChevronLeft size={14} />
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#16261E]/20 px-3 py-1.5 backdrop-blur-xs">
            {reviews.map((rev, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={rev.id || idx}
                  type="button"
                  onClick={() => scrollToReview(idx)}
                  aria-label={`View review by ${rev.customer}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active ? 'w-5 bg-[#E55A2B]' : 'w-2 bg-white/80 hover:bg-[#16261E]/50'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollToReview((activeIdx + 1) % total)}
            aria-label="Next review"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-white text-[#16261E] shadow-xs transition hover:border-[#E55A2B] hover:bg-[#E55A2B] hover:text-white"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
