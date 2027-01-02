'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function FullBleedCampaignBanner({
  id,
  configKey,
  sectionName,
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  accent,
  ctaLabel = 'Shop Collection',
  ctaHref = '/shop',
  tagBadge,
  imagePosition = 'object-right sm:object-center',
}) {
  const { websiteConfig } = useStore();
  const live = (configKey && websiteConfig?.[configKey]) || {};
  const finalImageSrc = live.imageSrc || imageSrc;
  const finalImageAlt = live.imageAlt || imageAlt;
  const finalEyebrow = live.eyebrow || eyebrow;
  const finalTitle = live.title || title;
  const finalAccent = live.accent || accent;
  const finalCtaLabel = live.ctaLabel || ctaLabel;
  const finalCtaHref = live.ctaHref || ctaHref;
  const finalTagBadge = live.tagBadge || tagBadge;

  return (
    <section
      id={id}
      data-section={sectionName}
      aria-label={sectionName}
      className="relative w-full scroll-mt-28 overflow-hidden border-y border-[#D4AF37]/35 bg-[#0F1B15] sm:scroll-mt-36"
    >
      <Link href={finalCtaHref} className="group relative block h-[280px] w-full sm:h-[390px] lg:h-[460px]">
        <img
          src={finalImageSrc}
          alt={finalImageAlt}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover ${imagePosition} transition-transform duration-700 group-hover:scale-[1.03]`}
        />

        {/* Subtle Left Gradient Scrim so White/Gold Text Reads Effortlessly Over Negative Space */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E1913]/95 via-[#0E1913]/70 to-[#0E1913]/20 sm:w-[75%] sm:via-[#0E1913]/65 sm:to-transparent" />

        <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-center px-5 sm:px-8 lg:px-10">
          <div className="max-w-md space-y-2.5 sm:space-y-3.5">
            {finalTagBadge && (
              <span className="inline-block rounded-full bg-[#E55A2B] px-3 py-1 font-luxury text-[10px] font-bold tracking-widest text-white uppercase shadow-md">
                {finalTagBadge}
              </span>
            )}
            {finalEyebrow && (
              <p className="font-luxury text-[10px] font-bold tracking-[0.26em] text-[#E8C468] uppercase sm:text-xs">
                {finalEyebrow}
              </p>
            )}
            <h2 className="font-display text-3xl leading-[1.04] font-semibold text-[#F3EADB] sm:text-5xl">
              {finalTitle}{' '}
              {finalAccent && <span className="block italic text-[#FF7F50]">{finalAccent}</span>}
            </h2>

            <div className="pt-1.5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F3EADB] px-5 py-2.5 text-xs font-bold text-[#16261E] shadow-lg transition group-hover:bg-[#E55A2B] group-hover:text-white sm:px-6 sm:py-3">
                {finalCtaLabel} <ArrowRight size={14} />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}
