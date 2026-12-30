'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Tag, X, LogIn } from 'lucide-react';
import { formatPrice } from '../../utils/formatPrice';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';

export default function CartSummary({ subtotal }) {
  const { appliedCoupon, couponDiscount, applyCouponCode, removeCoupon, calculateShipping, deliveryConfig } = useStore();
  const { isAuthenticated, user } = useAuth();
  const [couponInput, setCouponInput] = useState('');

  const shipping = calculateShipping(subtotal);
  const total = Math.max(0, subtotal - couponDiscount + shipping);
  const freeMin = Number(deliveryConfig?.freeShippingThreshold ?? 2500);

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
          <span>Shipping Charges {subtotal > 0 && subtotal < freeMin ? `(Free above ${formatPrice(freeMin)})` : ''}</span>
          <span className="font-semibold text-[#F3EADB]">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-[#F3EADB]">Total Payable</span>
        <span className="font-display text-2xl font-bold text-[#F3EADB]">{formatPrice(total)}</span>
      </div>

      {isAuthenticated ? (
        <>
          <p className="mt-4 rounded-xl border border-[#D4AF37]/30 bg-[#16261E] px-3 py-2 text-[11px] text-[#CFC4B2]">
            Ordering as <strong className="text-[#E8C468]">{user?.name}</strong> · ID:{' '}
            <span className="font-mono text-[#F3EADB]">{user?.uid?.slice(0, 10)}...</span>
          </p>
          <Link
            href="/checkout"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E55A2B] py-3.5 text-sm font-bold text-white shadow-md shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50]"
          >
            Proceed to Checkout (COD Ready) <ArrowRight size={16} />
          </Link>
        </>
      ) : (
        <>
          <div className="mt-4 rounded-2xl border border-[#E55A2B]/55 bg-[#2A1E19] p-3.5 text-xs text-[#FFD79A]">
            Login to generate your <strong>User ID, Order ID</strong> and track your last 5 orders in My Orders.
          </div>
          <Link
            href="/login?redirect=/checkout"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E55A2B] py-3.5 text-sm font-bold text-white shadow-md shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50]"
          >
            <LogIn size={16} /> Go to Login Page to Checkout
          </Link>
        </>
      )}

      <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#CFC4B2]">
        <ShieldCheck size={14} className="text-[#F3EADB]" /> Optician verified · Cash on Delivery supported
      </p>
    </div>
  );
}
