'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, X, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatPrice';
import EyewearVisual from '../common/EyewearVisual';

export default function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen, catalogProducts } = useStore();
  const [query, setQuery] = useState('');

  const { results, totalMatches } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { results: catalogProducts.slice(0, 6), totalMatches: catalogProducts.length };
    const matched = catalogProducts.filter((p) =>
      `${p.name} ${p.brand} ${p.subtitle} ${p.shape} ${p.material} ${p.category} ${p.gender}`.toLowerCase().includes(q)
    );
    return { results: matched.slice(0, 12), totalMatches: matched.length };
  }, [query, catalogProducts]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#2D493B]/70 p-4 pt-16 backdrop-blur-sm">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-[#FF7F50]/40 bg-[#1F352A] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[#355545] px-5 py-4">
          <Search size={19} className="text-[#FF7F50]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search titanium round, tortoise, polarized aviator, kids, blue-cut..."
            className="w-full bg-transparent text-sm text-[#F3EADB] placeholder-[#8E939D] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#264033]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="max-h-[60vh] divide-y divide-[#325040] overflow-y-auto p-3">
          {results.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#CFC4B2]">
              No frames matched &ldquo;{query}&rdquo;. Try searching &ldquo;Titanium&rdquo;, &ldquo;Aviator&rdquo;, or &ldquo;Kids&rdquo;.
            </p>
          ) : (
            results.map((item) => (
              <Link
                key={item.id}
                href={`/product/${item.slug}`}
                onClick={() => setIsSearchOpen(false)}
                className="flex items-center justify-between gap-4 rounded-2xl p-3 transition hover:bg-[#16261E]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-14 w-20 items-center justify-center overflow-hidden rounded-xl bg-[#F3EADB] p-1.5">
                    {item.images?.[0] ? (
                      <img src={item.images[0]} alt={item.name} className="h-full w-full object-contain" />
                    ) : (
                      <EyewearVisual
                        shape={item.shape}
                        frameColor={item.colors?.[0]?.hex || '#161A20'}
                        lensTint={item.colors?.[0]?.lensTint}
                        showShadow={false}
                      />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#F3EADB]">{item.name}</p>
                    <p className="text-xs text-[#CFC4B2]">
                      {item.brand} · {item.shape} · {item.gender}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-[#F3EADB]">{formatPrice(item.price)}</span>
                  <ArrowRight size={15} className="text-[#F3EADB]" />
                </div>
              </Link>
            ))
          )}
          {query.trim() && totalMatches > results.length && (
            <div className="p-3 text-center">
              <Link
                href={`/shop?search=${encodeURIComponent(query.trim())}`}
                onClick={() => setIsSearchOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B] px-5 py-2 text-xs font-bold text-white hover:bg-[#FF7F50]"
              >
                View All {totalMatches} Matching Frames <ArrowRight size={13} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
