'use client';

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import Breadcrumb from '../../../components/common/Breadcrumb';
import CartItemCard from '../../../components/cart/CartItemCard';
import CartSummary from '../../../components/cart/CartSummary';

export default function CartPage() {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Optical Bag' }]} />

      <h1 className="mt-4 font-display text-3xl font-semibold text-[#F3EADB] sm:text-4xl">
        Your Optical Bag
      </h1>

      {cart.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-[#3B5C4B] bg-[#1F352A] p-14 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#264033] text-[#FF7F50]">
            <ShoppingBag size={28} />
          </div>
          <h2 className="mt-4 font-display text-2xl font-semibold text-[#F3EADB]">Your optical bag is empty</h2>
          <p className="mt-1 text-sm text-[#CFC4B2]">Add prescription frames, sunglasses, or contact lenses to get started.</p>
          <Link
            href="/shop"
            className="mt-6 inline-block rounded-full bg-[#2D493B] px-7 py-3 text-xs font-semibold text-white hover:bg-[#21372C]"
          >
            Browse Collection
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {cart.map((item) => (
              <CartItemCard
                key={item.lineKey}
                item={item}
                onUpdateQty={updateCartQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>
          <div className="lg:col-span-4">
            <CartSummary subtotal={cartSubtotal} />
          </div>
        </div>
      )}
    </div>
  );
}
