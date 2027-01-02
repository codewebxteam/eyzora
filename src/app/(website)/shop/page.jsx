'use client';

import { Suspense, useState, useEffect, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CONTACT_LENS_PRODUCTS } from '../../../data/products';
import { useStore } from '../../../context/StoreContext';
import { filterAndSortProducts } from '../../../utils/filterProducts';
import { isProductInSection } from '../../../lib/adminStore';
import Breadcrumb from '../../../components/common/Breadcrumb';
import FilterSidebar from '../../../components/shop/FilterSidebar';
import SortToolbar from '../../../components/shop/SortToolbar';
import ActiveFiltersBar from '../../../components/shop/ActiveFiltersBar';
import ProductGrid from '../../../components/shop/ProductGrid';
import LensTypeSelector from '../../../components/contact-lenses/LensTypeSelector';
import LensPowerConfigurator from '../../../components/contact-lenses/LensPowerConfigurator';

const DEFAULT_FILTERS = {
  category: 'all',
  frameType: 'all',
  shape: 'all',
  brand: 'all',
  color: 'all',
  material: 'all',
  gender: 'all',
  lensType: 'all',
  maxPrice: 6500,
  search: '',
  sort: 'popular',
};

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { catalogProducts, categories } = useStore();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedContactId, setSelectedContactId] = useState(CONTACT_LENS_PRODUCTS[0].id);
  const selectedContactProduct =
    CONTACT_LENS_PRODUCTS.find((p) => p.id === selectedContactId) || CONTACT_LENS_PRODUCTS[0];

  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    category: searchParams.get('category') || 'all',
    frameType: searchParams.get('frameType') || 'all',
    shape: searchParams.get('shape') || 'all',
    material: searchParams.get('material') || 'all',
    lensType: searchParams.get('lensType') || 'all',
    gender: searchParams.get('gender') || 'all',
    search: searchParams.get('search') || '',
    sort: searchParams.get('sort') || 'popular',
  }));

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      category: searchParams.get('category') || 'all',
      frameType: searchParams.get('frameType') || 'all',
      shape: searchParams.get('shape') || 'all',
      material: searchParams.get('material') || 'all',
      lensType: searchParams.get('lensType') || 'all',
      gender: searchParams.get('gender') || 'all',
      search: searchParams.get('search') || '',
      sort: searchParams.get('sort') || prev.sort,
    }));
  }, [searchParams]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleRemoveFilter = (key) => {
    setFilters((prev) => ({ ...prev, [key]: DEFAULT_FILTERS[key] }));
    if (searchParams.has(key)) {
      const next = new URLSearchParams(searchParams.toString());
      next.delete(key);
      const qs = next.toString();
      router.replace(qs ? `/shop?${qs}` : '/shop');
    }
  };

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
    router.replace('/shop');
  };

  const filteredProducts = useMemo(() => {
    const shopScoped = catalogProducts.filter((p) => isProductInSection(p, 'shop-catalog'));
    return filterAndSortProducts(shopScoped, filters);
  }, [catalogProducts, filters]);

  const matchedCat = categories?.find((c) => c.id === filters.category);

  const pageHeading =
    filters.category === 'contact-lenses'
      ? 'Hydrogel Contact Lenses'
      : filters.gender !== 'all'
      ? `${filters.gender} Eyewear Collection`
      : matchedCat
      ? matchedCat.name
      : filters.category === 'sunglasses'
      ? 'Polarized Sunglasses'
      : filters.category === 'blue-light'
      ? 'Blue-Cut Computer Glasses'
      : filters.category === 'eyeglasses'
      ? 'Prescription Eyeglasses'
      : 'All Optical Eyewear';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Shop', path: '/shop' }, { label: pageHeading }]} />

      <div className="mt-5 border-b border-[#355545] pb-6">
        <h1 className="font-display text-3xl font-semibold text-[#F3EADB] sm:text-4xl">{pageHeading}</h1>
        <p className="mt-2 max-w-2xl text-sm text-[#CFC4B2]">
          Filter by Men/Women/Kids, rim type, shape, color, brand, material, and prescription lens compatibility.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className={`${mobileFiltersOpen ? 'block' : 'hidden'} lg:col-span-3 lg:block`}>
          <FilterSidebar filters={filters} onChange={handleFilterChange} onReset={handleReset} />
        </div>

        <div className="space-y-5 lg:col-span-9">
          {filters.category === 'contact-lenses' ? (
            <div className="space-y-6">
              <ActiveFiltersBar filters={filters} onRemove={handleRemoveFilter} onReset={handleReset} />
              <LensTypeSelector
                products={CONTACT_LENS_PRODUCTS}
                selectedId={selectedContactId}
                onSelect={setSelectedContactId}
              />
              <LensPowerConfigurator product={selectedContactProduct} />
            </div>
          ) : (
            <>
              <SortToolbar
                totalCount={filteredProducts.length}
                sort={filters.sort}
                onSortChange={(val) => handleFilterChange('sort', val)}
                onToggleMobileFilters={() => setMobileFiltersOpen((prev) => !prev)}
              />
              <ActiveFiltersBar filters={filters} onRemove={handleRemoveFilter} onReset={handleReset} />
              <ProductGrid products={filteredProducts} onReset={handleReset} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#CFC4B2]">Loading eyewear catalog...</div>}>
      <ShopContent />
    </Suspense>
  );
}
