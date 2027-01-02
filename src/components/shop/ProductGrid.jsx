'use client';

import { useState, useEffect, useMemo } from 'react';
import ProductCard from '../common/ProductCard';
import PaginationControls from '../common/PaginationControls';

const SHOP_PAGE_SIZE = 24;

export default function ProductGrid({ products, onReset }) {
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [products]);

  const paginated = useMemo(() => {
    const start = (page - 1) * SHOP_PAGE_SIZE;
    return products.slice(start, start + SHOP_PAGE_SIZE);
  }, [products, page]);

  if (products.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-[#3B5C4B] bg-[#1F352A] p-12 text-center">
        <p className="font-display text-2xl font-semibold text-[#F3EADB]">No frames match these filters</p>
        <p className="mt-2 text-sm text-[#CFC4B2]">
          Try clearing one or two filters to explore more silhouettes and materials.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-5 rounded-full bg-[#2D493B] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#21372C]"
        >
          Show All Eyewear
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {paginated.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <PaginationControls
        page={page}
        totalItems={products.length}
        pageSize={SHOP_PAGE_SIZE}
        onPageChange={(nextPage) => {
          setPage(nextPage);
          window.scrollTo({ top: 180, behavior: 'smooth' });
        }}
        itemLabel="frames"
      />
    </div>
  );
}
