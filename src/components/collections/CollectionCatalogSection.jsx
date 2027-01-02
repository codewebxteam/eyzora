'use client';

import { useState, useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import { filterAndSortProducts } from '../../utils/filterProducts';
import { isProductInSection } from '../../lib/adminStore';
import SortToolbar from '../shop/SortToolbar';
import ProductGrid from '../shop/ProductGrid';

export default function CollectionCatalogSection({
  lockedCategory = 'all',
  lockedGender = 'all',
  showGenderFilter = true,
  showShapeFilter = true,
}) {
  const { catalogProducts } = useStore();
  const [shape, setShape] = useState('all');
  const [gender, setGender] = useState(lockedGender);
  const [frameType, setFrameType] = useState('all');
  const [sort, setSort] = useState('popular');

  const shapes = ['all', 'Round', 'Square', 'Rectangle', 'Aviator', 'Cat-Eye', 'Geometric'];
  const frameTypes = ['all', 'Full Rim', 'Half Rim', 'Rimless'];
  const genders = ['all', 'Men', 'Women', 'Kids'];

  const filtered = useMemo(() => {
    const sectionKey =
      lockedGender.toLowerCase() === 'kids'
        ? 'kids-page'
        : lockedCategory === 'eyeglasses'
          ? 'eyeglasses-page'
          : lockedCategory === 'sunglasses'
            ? 'sunglasses-page'
            : lockedCategory === 'blue-light'
              ? 'bluecut-page'
              : null;

    const sectionScoped = sectionKey
      ? catalogProducts.filter((p) => {
          if (Array.isArray(p.displaySections)) return p.displaySections.includes(sectionKey);
          return isProductInSection(p, sectionKey);
        })
      : catalogProducts;

    return filterAndSortProducts(sectionScoped, {
      category: 'all',
      gender: lockedGender !== 'all' ? lockedGender : gender,
      shape,
      frameType,
      brand: 'all',
      color: 'all',
      material: 'all',
      lensType: 'all',
      maxPrice: 10000,
      search: '',
      sort,
    });
  }, [catalogProducts, lockedCategory, lockedGender, gender, shape, frameType, sort]);

  const handleReset = () => {
    setShape('all');
    setFrameType('all');
    if (lockedGender === 'all') setGender('all');
    setSort('popular');
  };

  return (
    <section className="space-y-5">
      {/* Quick Filter Chips Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#355545] bg-[#1F352A] p-4">
        <div className="flex flex-wrap items-center gap-2">
          {showShapeFilter &&
            shapes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setShape(s)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  shape === s
                    ? 'bg-[#E55A2B] text-white'
                    : 'border border-[#385747] bg-[#16261E] text-[#CFC4B2] hover:border-[#D4AF37]'
                }`}
              >
                {s === 'all' ? 'All Shapes' : s}
              </button>
            ))}

          {showGenderFilter && lockedGender === 'all' && (
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              aria-label="Filter by wearer"
              className="rounded-full border border-[#D4AF37]/40 bg-[#16261E] px-3.5 py-1.5 text-xs font-semibold text-[#E8C468] focus:outline-none"
            >
              {genders.map((g) => (
                <option key={g} value={g}>
                  {g === 'all' ? 'Men / Women / Kids' : g}
                </option>
              ))}
            </select>
          )}

          <select
            value={frameType}
            onChange={(e) => setFrameType(e.target.value)}
            aria-label="Filter by rim type"
            className="rounded-full border border-[#D4AF37]/40 bg-[#16261E] px-3.5 py-1.5 text-xs font-semibold text-[#E8C468] focus:outline-none"
          >
            {frameTypes.map((ft) => (
              <option key={ft} value={ft}>
                {ft === 'all' ? 'All Rim Types' : ft}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#CFC4B2]">{filtered.length} frames</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort frames"
            className="rounded-xl border border-[#385747] bg-[#16261E] px-3 py-1.5 text-xs font-semibold text-[#F3EADB] focus:outline-none"
          >
            <option value="popular">Most Popular</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="discount">Biggest Discount</option>
          </select>
        </div>
      </div>

      <ProductGrid products={filtered} onReset={handleReset} />
    </section>
  );
}
