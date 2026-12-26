'use client';

import { Tag, Copy, Check, Ticket } from 'lucide-react';
import { useState } from 'react';
import { ACTIVE_OFFERS } from '../../data/categories';
import { useStore } from '../../context/StoreContext';
import SectionHeading from '../common/SectionHeading';

export default function OffersDiscountsSection() {
  const { showToast } = useStore();
  const [copiedCode, setCopiedCode] = useState('');

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    showToast(`Coupon ${code} copied! Apply it in your Optical Bag or Checkout.`);
    setTimeout(() => setCopiedCode(''), 2500);
  };

  return (
    <section className="overflow-x-clip border-y border-[#D9CCB3] bg-[#F3EADB] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Privileged Offers"
          title="Atelier Offers &"
          accentWord="Discounts"
          subtitle="Apply any golden privilege voucher below during checkout for instant savings on frames and lenses."
          theme="light"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ACTIVE_OFFERS.map((offer, idx) => {
            const isCopied = copiedCode === offer.code;
            return (
              <div
                key={offer.code}
                className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D4AF37]/55 bg-gradient-to-br from-[#233D30] via-[#1B3025] to-[#16261E] p-6 text-[#F3EADB] shadow-xl transition hover:-translate-y-1"
              >
                {/* Top Metallic Gold Ribbon */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#D4AF37] via-[#F6E29B] to-[#FF7F50]" />

                {/* Decorative Ticket Side Cutouts matching Cream background */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-[74px] -left-3 h-6 w-6 rounded-full border-r border-[#D4AF37]/55 bg-[#F3EADB]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-3 bottom-[74px] h-6 w-6 rounded-full border-l border-[#D4AF37]/55 bg-[#F3EADB]"
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E55A2B] px-3 py-0.5 text-[10px] font-bold text-white uppercase">
                      <Tag size={11} /> {offer.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 font-luxury text-[10px] font-bold tracking-widest text-[#E8C468] uppercase">
                      <Ticket size={12} /> NO. 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold text-gold-gradient">{offer.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#CFC4B2]">{offer.description}</p>
                  <p className="mt-3 text-[11px] font-medium text-[#E8C468]">Min. Order: ₹{offer.minOrder}</p>
                </div>

                {/* Perforated Seam + Code Vault */}
                <div className="mt-6 border-t border-dashed border-[#D4AF37]/45 pt-4">
                  <div className="flex items-center justify-between rounded-2xl border border-[#D4AF37]/45 bg-[#16261E] px-4 py-2">
                    <span className="font-mono text-sm font-bold tracking-widest text-[#E8C468]">{offer.code}</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(offer.code)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B] px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#FF7F50]"
                    >
                      {isCopied ? (
                        <>
                          <Check size={12} /> Copied
                        </>
                      ) : (
                        <>
                          <Copy size={12} /> Copy Code
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
