'use client';

import Link from 'next/link';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ShieldCheck,
  Truck,
  Sparkles,
  Eye,
  ArrowUp,
  ChevronRight,
  Clock,
} from 'lucide-react';
import { FOOTER_COLUMNS } from '../../data/navigation';
import { useStore } from '../../context/StoreContext';

const ATELIER_PILLARS = [
  { icon: Eye, label: '0.01D Rx Precision', sub: 'Optician Verified Lab' },
  { icon: ShieldCheck, label: '1-Year Coating Warranty', sub: 'Anti-Scratch & UV400' },
  { icon: Truck, label: 'India & Global Shipping', sub: 'COD in India · Express Worldwide' },
  { icon: Sparkles, label: '14-Day Easy Trial', sub: 'Hassle-Free Exchange' },
];

export default function Footer() {
  const { websiteConfig } = useStore();
  const waNum = (websiteConfig?.whatsappNumber || '919820044120').replace(/\D/g, '');
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t-2 border-[#D4AF37]/50 bg-[#121F18] text-[#F3EADB]">
      {/* Decorative Background Optical Blueprint Watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 220"
        className="pointer-events-none absolute -top-6 right-0 h-56 w-auto opacity-[0.045]"
        fill="none"
      >
        <rect x="65" y="45" width="170" height="125" rx="44" stroke="#D4AF37" strokeWidth="4" />
        <rect x="365" y="45" width="170" height="125" rx="44" stroke="#D4AF37" strokeWidth="4" />
        <path d="M235 92 Q300 68 365 92" stroke="#D4AF37" strokeWidth="4" />
        <line x1="20" y1="88" x2="65" y2="88" stroke="#D4AF37" strokeWidth="3" />
        <line x1="535" y1="88" x2="585" y2="88" stroke="#D4AF37" strokeWidth="3" />
        <circle cx="150" cy="108" r="34" stroke="#E55A2B" strokeWidth="2" strokeDasharray="6 6" />
        <circle cx="450" cy="108" r="34" stroke="#E55A2B" strokeWidth="2" strokeDasharray="6 6" />
      </svg>

      {/* Top Optical Ruler / Precision Scale Strip */}
      <div className="border-b border-[#D4AF37]/20 bg-[#0D1712] px-4 py-2.5 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.22em] text-[#E8C468]/85 uppercase">
          <div className="flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E55A2B]" />
            <span>Optical Spec · 48□20 — 142</span>
          </div>
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            {Array.from({ length: 19 }).map((_, idx) => (
              <span
                key={idx}
                className={`inline-block w-px bg-[#D4AF37]/45 ${
                  idx % 6 === 0 ? 'h-3 bg-[#E55A2B]/80' : idx % 3 === 0 ? 'h-2' : 'h-1'
                }`}
              />
            ))}
          </div>
          <span>Optician Verified · India &amp; Global Delivery</span>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 lg:px-8">
        {/* Atelier Assurance Strip */}
        <div className="mb-12 grid grid-cols-2 gap-3 rounded-2xl border border-[#D4AF37]/25 bg-[#16261E]/90 p-3.5 shadow-inner sm:grid-cols-4 sm:gap-4 sm:p-4">
          {ATELIER_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-xl border border-[#2D493B]/70 bg-[#121F18]/70 px-3 py-2.5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#1F352A] text-[#E8C468]">
                  <Icon size={16} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-[#F3EADB]">{item.label}</p>
                  <p className="truncate text-[10px] text-[#F3EADB]/65">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Footer Grid */}
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Brand Atelier Identity + Contact Concierge */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="group inline-flex flex-col items-start rounded-2xl border border-[#D4AF37]/65 bg-[#16261E] px-4 py-2.5 shadow-lg transition hover:border-[#FF7F50]"
              aria-label="Eyzora International Home"
            >
              <img
                src={websiteConfig?.brandLogoUrl || '/logo-eyzora.png?v=3'}
                alt="Eyzora"
                className="h-9 w-auto object-contain sm:h-10"
              />
              <span className="mt-1 pl-0.5 font-sans text-[9px] font-bold tracking-[0.38em] text-[#E8C468] uppercase">
                {websiteConfig?.brandTagline || 'International'}
              </span>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F3EADB]/80">
              {websiteConfig?.footerSummary ||
                'Precision prescription eyewear, polarized sunglasses, blue-cut computer shields, and verified optical craftsmanship delivered across India & worldwide with Cash on Delivery in India and dual ₹ / $ pricing.'}
            </p>

            {/* Concierge Contact Box */}
            <div className="mt-6 rounded-2xl border border-[#D4AF37]/30 bg-[#16261E] p-4">
              <div className="space-y-2.5 text-xs text-[#F3EADB]/85">
                <p className="flex items-start gap-2.5">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-[#E8C468]" />
                  <span>
                    <strong className="font-semibold text-[#F3EADB]">Flagship Store:</strong>{' '}
                    {websiteConfig?.studioAddress || 'Rudrapur, Deoria (U.P.) · India & Worldwide Shipping'}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock size={14} className="shrink-0 text-[#E8C468]" />
                  <span>{websiteConfig?.studioHours || 'Mon – Sun · 10:00 AM – 8:00 PM IST'}</span>
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-0.5">
                  <a
                    href={`tel:${(websiteConfig?.studioPhone || '+912248902210').replace(/[^\d+]/g, '')}`}
                    className="inline-flex items-center gap-2 hover:text-[#FF7F50]"
                  >
                    <Phone size={14} className="text-[#E8C468]" />
                    {websiteConfig?.studioPhone || '+91 22 4890 2210'}
                  </a>
                  <a
                    href={`mailto:${websiteConfig?.studioEmail || 'care@eyzorainternational.com'}`}
                    className="inline-flex items-center gap-2 hover:text-[#FF7F50]"
                  >
                    <Mail size={14} className="text-[#E8C468]" />
                    {websiteConfig?.studioEmail || 'care@eyzorainternational.com'}
                  </a>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-3.5">
                <a
                  href={`https://wa.me/${waNum}?text=${encodeURIComponent(
                    websiteConfig?.whatsappMessage ||
                      'Hello Eyzora International, I need help with eyewear or prescription.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#FF7F50]"
                >
                  <MessageCircle size={14} />
                  WhatsApp Rx Support
                </a>
                <Link
                  href="/vlog"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#121F18] px-3.5 py-2 text-xs font-semibold text-[#E8C468] transition hover:border-[#E8C468] hover:text-[#F3EADB]"
                >
                  Eyewear Vlog
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Structured Navigation Columns */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-6">
            {FOOTER_COLUMNS.map((col, idx) => (
              <div
                key={col.title}
                className="relative rounded-2xl border border-white/8 bg-[#16261E]/45 p-5"
              >
                <div className="flex items-center justify-between border-b border-[#D4AF37]/25 pb-3">
                  <h3 className="font-luxury text-xs font-semibold tracking-[0.2em] text-[#E8C468] uppercase">
                    {col.title}
                  </h3>
                  <span className="font-mono text-[10px] text-[#E8C468]/55">0{idx + 1}</span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.path}
                        className="group inline-flex items-center gap-1.5 text-sm text-[#F3EADB]/80 transition hover:text-[#FF7F50]"
                      >
                        <ChevronRight
                          size={13}
                          className="text-[#D4AF37]/50 transition-transform group-hover:translate-x-0.5 group-hover:text-[#FF7F50]"
                        />
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Monumental Architectural Wordmark Strip */}
        <div
          aria-hidden="true"
          className="mt-10 overflow-hidden border-y border-[#D4AF37]/15 py-3 text-center select-none"
        >
          <p className="font-serif text-[clamp(2.4rem,9vw,6.2rem)] leading-none font-bold tracking-[0.18em] text-[#F3EADB]/[0.05] uppercase">
            EYZORA ATELIER
          </p>
        </div>

        {/* Bottom Copyright + Back To Top */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-[#F3EADB]/75 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <p>© {new Date().getFullYear()} Eyzora International. All rights reserved.</p>
            <span className="hidden text-[#D4AF37]/50 sm:inline">•</span>
            <span className="font-luxury text-[10px] tracking-[0.2em] text-[#E8C468] uppercase">
              Cash on Delivery · Optician Verified
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#16261E] px-4 py-1.5 text-[11px] font-semibold text-[#E8C468] transition hover:border-[#E55A2B] hover:bg-[#E55A2B] hover:text-white"
          >
            Back to Top
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
