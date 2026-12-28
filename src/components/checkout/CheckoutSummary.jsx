'use client';

import { formatPrice } from '../../utils/formatPrice';
import { useStore } from '../../context/StoreContext';

export default function CheckoutSummary({ cart, subtotal, submitting = false }) {
  const { couponDiscount, appliedCoupon, calculateShipping } = useStore();
  const shipping = calculateShipping(subtotal);
  const total = Math.max(0, subtotal - couponDiscount + shipping);

  return (
    <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-6">
      <h2 className="font-display text-2xl font-semibold text-[#F3EADB]">Order & Prescription Review</h2>
      <div className="mt-4 divide-y divide-[#325040]">
        {cart.map((item) => (
          <div key={item.lineKey} className="flex justify-between gap-3 py-3 text-xs">
            <div>
              <p className="font-bold text-[#F3EADB]">
                {item.name} × {item.quantity}
              </p>
              <p className="text-[#CFC4B2]">
                {item.colorName} · {item.lensName}
              </p>
              {item.power && <p className="mt-0.5 font-medium text-[#F3EADB]">Rx: {item.power}</p>}
            </div>
            <span className="font-bold text-[#F3EADB]">{formatPrice(item.unitPrice * item.quantity)}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 space-y-2 border-t border-[#355545] pt-4 text-sm">
        <div className="flex justify-between text-[#CFC4B2]">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        {couponDiscount > 0 && (
          <div className="flex justify-between text-[#F3EADB]">
            <span>Discount ({appliedCoupon?.code})</span>
            <span>-{formatPrice(couponDiscount)}</span>
          </div>
        )}
        <div className="flex justify-between text-[#CFC4B2]">
          <span>Shipping Charges</span>
          <span className="text-[#F3EADB]">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
        </div>
        <div className="flex justify-between pt-2 text-base font-bold text-[#F3EADB]">
          <span>Total Payable</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 w-full rounded-full bg-[#E55A2B] py-3.5 text-sm font-bold text-white shadow-md shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Generating Order ID...' : `Confirm & Place Order — ${formatPrice(total)}`}
      </button>
    </div>
  );
}
