'use client';

import {
  ShieldCheck,
  Sparkles,
  RefreshCw,
  Award,
  Truck,
  Store,
  Glasses,
  Sun,
  BadgePercent,
  HeartHandshake,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const TICKER_ITEMS = [
  { icon: ShieldCheck, label: 'Optometrist Verified Rx', highlight: 'Every Prescription Checked' },
  { icon: Sparkles, label: 'German AR Coating', highlight: 'Anti-Glare & Smudge Shield' },
  { icon: Truck, label: 'India & Global Shipping', highlight: 'COD in India · Express Worldwide' },
  { icon: RefreshCw, label: '14-Day Fit Guarantee', highlight: 'Free Exchange & Studio Tuning' },
  { icon: Store, label: 'Eyzora Flagship Store', highlight: 'Visit Rudrapur & Shop Online' },
  { icon: Glasses, label: 'Japanese Beta-Titanium', highlight: 'Featherlight 10g Frames' },
  { icon: Sun, label: 'UV400 Polarized Sun', highlight: 'Prescription Sun Ready' },
  { icon: BadgePercent, label: 'Flat 20% Off', highlight: 'Use Code EYZORA20' },
  { icon: Award, label: '1-Year Lens Warranty', highlight: 'Peel & Defect Protection' },
  { icon: HeartHandshake, label: 'Free 1.60 Thin Lenses', highlight: 'Included with Every Frame' },
];

export default function BrandPromiseStrip() {
  const { websiteConfig } = useStore();
  const baseItems = TICKER_ITEMS.map((item) =>
    item.label === 'Eyzora Flagship Store' && websiteConfig?.storeNotice
      ? { ...item, highlight: websiteConfig.storeNotice }
      : item
  );
  const liveNotice = websiteConfig?.announcementText
    ? [{ icon: Sparkles, label: 'Atelier Update', highlight: websiteConfig.announcementText }, ...baseItems]
    : baseItems;
  const track = [...liveNotice, ...liveNotice];

  return (
    <section
      id="brand-promises"
      data-section="Brand Promises"
      aria-label="Eyzora Optical Promises"
      className="relative overflow-hidden border-y border-[#D4AF37]/50 bg-[#F3EADB] py-2.5 sm:py-3"
    >
      <div className="animate-eyzora-marquee items-center">
        {track.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.label}-${index}`}
              className="flex shrink-0 items-center gap-2.5 px-5 sm:px-7"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2D493B] text-[#E8C468] shadow-xs">
                <Icon size={13} />
              </span>
              <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                <span className="font-luxury text-xs font-bold tracking-wider text-[#1E3328] uppercase">
                  {item.label}
                </span>
                <span className="text-[11px] font-medium text-[#4C5E54]">
                  — {item.highlight}
                </span>
              </div>
              <span className="ml-4 text-xs font-bold text-[#E55A2B]" aria-hidden="true">
                ✦
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
