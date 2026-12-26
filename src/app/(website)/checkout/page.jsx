'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import Breadcrumb from '../../../components/common/Breadcrumb';
import ShippingAddressForm from '../../../components/checkout/ShippingAddressForm';
import PaymentMethodForm from '../../../components/checkout/PaymentMethodForm';
import CheckoutSummary from '../../../components/checkout/CheckoutSummary';

export default function CheckoutPage() {
  const { cart, cartSubtotal, couponDiscount, addresses, placeOrder } = useStore();
  const defaultAddr = addresses[0];

  const [address, setAddress] = useState({
    fullName: defaultAddr?.fullName || '',
    phone: defaultAddr?.phone || '',
    street: defaultAddr?.street || '',
    city: defaultAddr?.city || '',
    pincode: defaultAddr?.pincode || '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [placedOrder, setPlacedOrder] = useState(null);

  const handleAddressChange = (key, val) => {
    setAddress((prev) => ({ ...prev, [key]: val }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const shipping = cartSubtotal >= 2500 ? 0 : 99;
    const total = Math.max(0, cartSubtotal - couponDiscount + shipping);
    const summaryText = cart.map((c) => `${c.name} (${c.lensName})`).join(', ');
    const rxSnapshot = cart.map((c) => c.power || 'Zero Power').join(' | ');

    const created = placeOrder({
      total,
      itemsSummary: summaryText,
      prescriptionSnapshot: rxSnapshot,
      paymentMethod: paymentMethod === 'cod' ? 'COD (Cash on Delivery)' : paymentMethod.toUpperCase(),
      shippingAddress: `${address.street}, ${address.city} - ${address.pincode}`,
    });
    setPlacedOrder(created);
  };

  if (placedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-[#2D493B]/35 bg-[#1F352A] p-10 shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#264033] text-[#F3EADB]">
            <CheckCircle2 size={32} />
          </div>
          <h1 className="mt-5 font-display text-3xl font-semibold text-[#F3EADB]">Order Placed Successfully!</h1>
          <p className="mt-2 text-sm text-[#CFC4B2]">
            Order <strong className="text-[#F3EADB]">{placedOrder.id}</strong> · Tracking ID{' '}
            <strong className="text-[#F3EADB]">{placedOrder.trackingId}</strong>
          </p>
          <p className="mt-1 text-xs text-[#CFC4B2]">
            Payment: {placedOrder.paymentMethod} · Status: <strong>{placedOrder.status}</strong>
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/account?tab=orders"
              className="rounded-full bg-[#2D493B] px-6 py-3 text-xs font-semibold text-white hover:bg-[#21372C]"
            >
              Track Order Status
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-[#3B5C4B] px-6 py-3 text-xs font-semibold text-[#F3EADB]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold">Nothing to check out yet</h1>
        <Link href="/shop" className="mt-5 inline-block rounded-full bg-[#2D493B] px-6 py-3 text-xs font-semibold text-white">
          Explore Eyewear
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Bag', path: '/cart' }, { label: 'Checkout' }]} />
      <h1 className="mt-4 font-display text-3xl font-semibold text-[#F3EADB] sm:text-4xl">Optical Checkout</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <ShippingAddressForm address={address} onChange={handleAddressChange} />
          <PaymentMethodForm method={paymentMethod} onChange={setPaymentMethod} />
        </div>
        <div className="lg:col-span-5">
          <CheckoutSummary cart={cart} subtotal={cartSubtotal} />
        </div>
      </form>
    </div>
  );
}
