'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { PRODUCTS } from '../../../data/products';
import { useStore } from '../../../context/StoreContext';
import Breadcrumb from '../../../components/common/Breadcrumb';
import ProductCard from '../../../components/common/ProductCard';

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedItems = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Saved Wishlist' }]} />
      <h1 className="mt-4 font-display text-3xl font-semibold text-[#F3EADB] sm:text-4xl">
        Saved Frames ({savedItems.length})
      </h1>

      {savedItems.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-[#3B5C4B] bg-[#1F352A] p-14 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#264033] text-[#FF7F50]">
            <Heart size={24} />
          </div>
          <p className="mt-4 font-display text-2xl font-semibold text-[#F3EADB]">No saved frames yet</p>
          <p className="mt-1 text-sm text-[#CFC4B2]">Tap the heart icon on any frame to compare your favorites here.</p>
          <Link
            href="/shop"
            className="mt-6 inline-block rounded-full bg-[#2D493B] px-6 py-3 text-xs font-semibold text-white"
          >
            Discover Frames
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {savedItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
