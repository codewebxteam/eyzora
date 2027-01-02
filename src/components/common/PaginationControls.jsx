'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Shared scalable pagination bar for both Storefront and Admin tables/grids.
 */
export default function PaginationControls({
  page = 1,
  totalItems = 0,
  pageSize = 24,
  onPageChange,
  itemLabel = 'items',
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  if (totalItems <= pageSize) return null;

  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize + 1;
  const end = Math.min(totalItems, safePage * pageSize);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#355545] bg-[#192C23] px-4 py-3 text-xs">
      <p className="text-[#CFC4B2]">
        Showing <strong className="text-[#F3EADB]">{start}–{end}</strong> of{' '}
        <strong className="text-[#E8C468]">{totalItems}</strong> {itemLabel}
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
          className="inline-flex items-center gap-1 rounded-full border border-[#3B5C4B] bg-[#16261E] px-3.5 py-1.5 font-semibold text-[#F3EADB] transition hover:border-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={14} /> Prev
        </button>

        <span className="font-mono text-[11px] font-bold text-[#E8C468]">
          {safePage} / {totalPages}
        </span>

        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(safePage + 1)}
          className="inline-flex items-center gap-1 rounded-full bg-[#2D493B] px-3.5 py-1.5 font-semibold text-[#E8C468] transition hover:bg-[#E55A2B] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
