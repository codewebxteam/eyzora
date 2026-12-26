'use client';

import { SlidersHorizontal } from 'lucide-react';

export default function SortToolbar({ totalCount, sort, onSortChange, onToggleMobileFilters }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#355545] bg-[#1F352A] px-4 py-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleMobileFilters}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#3B5C4B] px-3.5 py-1.5 text-xs font-semibold text-[#F3EADB] lg:hidden"
        >
          <SlidersHorizontal size={13} /> Filters
        </button>
        <p className="text-xs font-medium text-[#CFC4B2]">
          Showing <span className="font-bold text-[#F3EADB]">{totalCount}</span> optical frames
        </p>
      </div>

      <div className="flex items-center gap-2">
        <label htmlFor="sort-select" className="text-xs text-[#CFC4B2]">
          Sort by:
        </label>
        <select
          id="sort-select"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="rounded-xl border border-[#355545] bg-[#16261E] px-3 py-1.5 text-xs font-semibold text-[#F3EADB] focus:outline-none"
        >
          <option value="popular">Most Popular</option>
          <option value="rating">Highest Rated</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
}
