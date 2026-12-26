'use client';

import ProductCard from '../common/ProductCard';

export default function ProductGrid({ products, onReset }) {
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
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
