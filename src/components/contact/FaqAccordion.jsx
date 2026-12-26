'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'How do I know my Pupillary Distance (PD)?',
    a: 'If your prescription does not list PD, select "Standard Adult PD (63 mm)" or visit any Eyzora studio for a complimentary 10-second digital PD scan.',
  },
  {
    q: 'Can I return prescription glasses if they do not fit?',
    a: 'Yes! Every Eyzora pair is backed by a 14-day Fit Guarantee—we will re-adjust, exchange frames, or refund your order with zero hassle.',
  },
  {
    q: 'Are 1.60 thin-index lenses really included?',
    a: 'Yes, all Single Vision HD orders include 1.60 thin-index aspheric lenses with anti-reflective and scratch-resistant coatings.',
  },
  {
    q: 'How long does custom lens edging take?',
    a: 'Single-vision and blue-light orders ship within 48 hours. Progressive and custom sun tints take 4–5 business days.',
  },
];

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-6 sm:p-8">
      <h2 className="font-display text-2xl font-semibold text-[#F3EADB]">Optical FAQs</h2>
      <div className="mt-5 divide-y divide-[#325040]">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q} className="py-3.5">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-[#F3EADB]"
              >
                <span>{item.q}</span>
                <ChevronDown
                  size={16}
                  className={`shrink-0 text-[#F3EADB] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && <p className="mt-2 text-xs leading-relaxed text-[#CFC4B2]">{item.a}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
