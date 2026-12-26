'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import SectionHeading from '../common/SectionHeading';
import ProductCard from '../common/ProductCard';

const TABS = [
  { id: 'all', label: 'Featured' },
  { id: 'new', label: 'New Arrivals' },
  { id: 'eyeglasses', label: 'Eyeglasses' },
  { id: 'sunglasses', label: 'Sunglasses' },
  { id: 'blue-light', label: 'Blue-Cut' },
];

export default function FeaturedFrames() {
  const [activeTab, setActiveTab] = useState('all');

  const items = useMemo(() => {
    if (activeTab === 'new') return PRODUCTS.filter((p) => p.isNewArrival).slice(0, 6);
    if (activeTab === 'all') return PRODUCTS.filter((p) => p.isFeatured).slice(0, 6);
    return PRODUCTS.filter((p) => p.category === activeTab).slice(0, 6);
  }, [activeTab]);

  return (
    <section className="relative overflow-hidden border-y border-[#D4AF37]/25 bg-[#192B22] py-14 sm:py-20">
      <div className="pointer-events-none absolute top-0 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-[#D4AF37]/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured & New Arrivals"
          title="Signature"
          accentWord="Eyewear Collection"
          subtitle="Every pair includes Single Vision, Blue-Cut, or Anti-Glare prescription customization."
          action={
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#16261E] px-5 py-2.5 text-xs font-bold text-[#E8C468] shadow-sm transition hover:border-[#E55A2B] hover:bg-[#E55A2B] hover:text-white"
            >
              View All Frames <ArrowRight size={14} />
            </Link>
          }
        />

        {/* Gold-Bordered Tab Dock + Live Count */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#D4AF37]/30 bg-[#16261E] p-1.5 sm:rounded-full">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeTab === tab.id
                    ? 'bg-[#E55A2B] text-white shadow-md shadow-[#E55A2B]/30'
                    : 'text-[#CFC4B2] hover:bg-[#2D493B] hover:text-[#E8C468]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#16261E] px-3.5 py-1.5 text-[11px] font-semibold text-[#E8C468]">
            <Sparkles size={12} className="text-[#FF7F50]" />
            Showing {items.length} curated silhouettes
          </span>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
