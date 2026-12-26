'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Tag, X } from 'lucide-react';
import { formatPrice } from '../../utils/formatPrice';
import { useStore } from '../../context/StoreContext';

export default function CartSummary({ subtotal }) {
  const { appliedCoupon, couponDiscount, applyCouponCode, removeCoupon } = useStore();
  const [couponInput, setCouponInput] = useState('');

  const shipping = subtotal >= 2500 || subtotal === 0 ? 0 : 99;
  const total = Math.max(0, subtotal - couponDiscount + shipping);

  const handleApply = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    if (applyCouponCode(couponInput, subtotal)) {
      setCouponInput('');
    }
  };

  return (
    <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-6">
      <h2 className="font-display text-2xl font-semibold text-[#F3EADB]">Optical Order Summary</h2>

      {/* Coupon Form */}
      <form onSubmit={handleApply} className="mt-4 flex gap-2">
        <input
          type="text"
          value={couponInput}
          onChange={(e) => setCouponInput(e.target.value)}
          placeholder="Coupon code (EYZORA20)"
          className="flex-1 rounded-full border border-[#3B5C4B] bg-[#16261E] px-4 py-2 text-xs font-semibold uppercase focus:border-[#2D493B] focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-full bg-gradient-to-r from-[#FF7F50] to-[#2D493B] px-4 py-2 text-xs font-bold text-white hover:brightness-110"
        >
          Apply
        </button>
      </form>

      {appliedCoupon && (
        <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[#264033] px-3 py-2 text-xs font-semibold text-[#F3EADB]">
          <span className="inline-flex items-center gap-1.5">
            <Tag size={13} /> {appliedCoupon.code} applied (-{formatPrice(couponDiscount)})
          </span>
          <button type="button" onClick={removeCoupon} aria-label="Remove coupon">
            <X size={14} />
          </button>
        </div>
      )}

      <div className="mt-5 space-y-3 border-b border-[#325040] pb-4 text-sm">
        <div className="flex justify-between text-[#CFC4B2]">
          <span>Frames & Custom Lenses</span>
          <span className="font-semibold text-[#F3EADB]">{formatPrice(subtotal)}</span>
        </div>
        {couponDiscount > 0 && (
          <div className="flex justify-between text-[#F3EADB]">
            <span>Coupon Discount</span>
            <span className="font-semibold">-{formatPrice(couponDiscount)}</span>
          </div>
        )}
        <div className="flex justify-between text-[#CFC4B2]">
          <span>Shipping Charges</span>
          <span className="font-semibold text-[#F3EADB]">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-[#F3EADB]">Total Payable</span>
        <span className="font-display text-2xl font-bold text-[#F3EADB]">{formatPrice(total)}</span>
      </div>

      <Link
        href="/checkout"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2D493B] py-3.5 text-sm font-semibold text-white transition hover:bg-[#21372C]"
      >
        Proceed to Checkout (COD Ready) <ArrowRight size={16} />
      </Link>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#CFC4B2]">
        <ShieldCheck size={14} className="text-[#F3EADB]" /> Optician verified · Cash on Delivery supported
      </p>
    </div>
  );
}
