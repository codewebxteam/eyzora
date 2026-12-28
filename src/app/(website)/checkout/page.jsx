'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle2, Copy, Check, PackageCheck, Truck, UserCheck } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { useAuth } from '../../../context/AuthContext';
import Breadcrumb from '../../../components/common/Breadcrumb';
import ShippingAddressForm from '../../../components/checkout/ShippingAddressForm';
import PaymentMethodForm from '../../../components/checkout/PaymentMethodForm';
import CheckoutSummary from '../../../components/checkout/CheckoutSummary';

export default function CheckoutPage() {
  const { cart, cartSubtotal, couponDiscount, addresses, addAddress, placeOrder, calculateShipping, deliveryConfig } = useStore();
  const { user: authUser } = useAuth();
  const defaultAddr = addresses[0];

  const [address, setAddress] = useState({
    fullName: defaultAddr?.fullName || authUser?.name || '',
    phone: defaultAddr?.phone || '',
    street: defaultAddr?.street || '',
    city: defaultAddr?.city || '',
    pincode: defaultAddr?.pincode || '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);
  const [copiedField, setCopiedField] = useState('');

  useEffect(() => {
    if (authUser?.name && !address.fullName) {
      setAddress((prev) => ({ ...prev, fullName: authUser.name }));
    }
  }, [authUser?.name, address.fullName]);

  const handleAddressChange = (key, val) => {
    setAddress((prev) => ({ ...prev, [key]: val }));
  };

  const handleCopy = (label, value) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(''), 1800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const shipping = calculateShipping(cartSubtotal);
      const total = Math.max(0, cartSubtotal - couponDiscount + shipping);
      const summaryText = cart
        .map((c) => `${c.name}${c.lensName ? ` (${c.lensName})` : ''} × ${c.quantity}`)
        .join(', ');
      const rxSnapshot = cart.map((c) => c.power || 'Zero Power').join(' | ');

      const created = await placeOrder({
        customerName: address.fullName,
        customerPhone: address.phone,
        subtotal: cartSubtotal,
        couponDiscount,
        shipping,
        total,
        items: cart,
        itemsSummary: summaryText,
        prescriptionSnapshot: rxSnapshot,
        paymentMethod: paymentMethod === 'online' ? 'Online Payment (Prepaid)' : 'COD (Cash on Delivery)',
        courierPartner: deliveryConfig?.courierPartner || 'Eyzora Express',
        estimatedDelivery: deliveryConfig?.estimatedDeliveryDays || '2–5 business days',
        shippingAddress: `${address.street}, ${address.city} - ${address.pincode}`,
      });

      const alreadySaved = addresses.some(
        (a) => a.street === address.street && a.pincode === address.pincode
      );
      if (!alreadySaved && address.street) {
        addAddress({
          label: 'Home',
          fullName: address.fullName,
          phone: address.phone,
          street: address.street,
          city: address.city,
          pincode: address.pincode,
          isDefault: addresses.length === 0,
        });
      }
      setPlacedOrder(created);
    } catch (err) {
      setError(err?.message || 'Unable to place order. Please sign in again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (placedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14 text-center">
        <div className="rounded-3xl border border-[#D4AF37]/50 bg-[#1F352A] p-8 shadow-2xl sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#2D493B] text-[#E8C468]">
            <CheckCircle2 size={32} />
          </div>
          <p className="mt-4 font-luxury text-[11px] font-bold tracking-[0.22em] text-[#E8C468] uppercase">
            Order Confirmed &amp; Saved to Your Account
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-[#F3EADB]">Order Placed Successfully!</h1>

          {/* Generated Order ID, User ID & Tracking ID Receipt */}
          <div className="mt-6 grid gap-3 rounded-2xl border border-[#D4AF37]/35 bg-[#16261E] p-5 text-left text-xs sm:grid-cols-3">
            <div>
              <p className="text-[10px] font-bold tracking-wider text-[#9BB0A3] uppercase">Order ID</p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="font-mono text-sm font-bold text-[#E8C468]">{placedOrder.id}</span>
                <button
                  type="button"
                  onClick={() => handleCopy('orderId', placedOrder.id)}
                  className="text-[#CFC4B2] hover:text-white"
                  aria-label="Copy Order ID"
                >
                  {copiedField === 'orderId' ? <Check size={12} className="text-[#FF7F50]" /> : <Copy size={12} />}
                </button>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold tracking-wider text-[#9BB0A3] uppercase">User ID</p>
              <p className="mt-1 truncate font-mono text-xs font-semibold text-[#F3EADB]" title={placedOrder.userId}>
                {placedOrder.userId}
              </p>
            </div>

            <div>
              <p className="text-[10px] font-bold tracking-wider text-[#9BB0A3] uppercase">Tracking ID</p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="font-mono text-xs font-bold text-[#FF7F50]">{placedOrder.trackingId}</span>
                <button
                  type="button"
                  onClick={() => handleCopy('trackingId', placedOrder.trackingId)}
                  className="text-[#CFC4B2] hover:text-white"
                  aria-label="Copy Tracking ID"
                >
                  {copiedField === 'trackingId' ? <Check size={12} className="text-[#FF7F50]" /> : <Copy size={12} />}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-[#CFC4B2]">
            <span className="inline-flex items-center gap-1.5">
              <PackageCheck size={14} className="text-[#E8C468]" /> Status: <strong className="text-[#F3EADB]">{placedOrder.status}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck size={14} className="text-[#FF7F50]" /> {placedOrder.paymentMethod}
            </span>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href={`/track-order?id=${encodeURIComponent(placedOrder.id)}`}
              className="rounded-full bg-[#E55A2B] px-7 py-3 text-xs font-bold text-white shadow-md shadow-[#E55A2B]/30 hover:bg-[#FF7F50]"
            >
              Track Live Order
            </Link>
            <Link
              href="/account?tab=orders"
              className="rounded-full border border-[#D4AF37]/50 bg-[#16261E] px-6 py-3 text-xs font-semibold text-[#E8C468] hover:border-[#D4AF37]"
            >
              My Orders (Last 5)
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-[#3B5C4B] px-6 py-3 text-xs font-semibold text-[#F3EADB] hover:border-[#D4AF37]"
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
        <h1 className="font-display text-3xl font-semibold text-[#F3EADB]">Nothing to check out yet</h1>
        <p className="mt-2 text-xs text-[#CFC4B2]">Add frames or lenses to your bag first, or view your recent orders.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="rounded-full bg-[#E55A2B] px-6 py-3 text-xs font-bold text-white">
            Explore Eyewear
          </Link>
          <Link
            href="/account?tab=orders"
            className="rounded-full border border-[#D4AF37]/50 px-6 py-3 text-xs font-semibold text-[#E8C468]"
          >
            My Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Bag', path: '/cart' }, { label: 'Checkout' }]} />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-[#F3EADB] sm:text-4xl">Simple COD Checkout</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#CFC4B2]">
            <span className="rounded-full bg-[#2D493B] px-2.5 py-0.5 text-[#E8C468]">1. Bag Verified</span>
            <span>→</span>
            <span className="rounded-full bg-[#E55A2B] px-2.5 py-0.5 text-white">2. Address &amp; COD</span>
            <span>→</span>
            <span className="rounded-full border border-[#355545] px-2.5 py-0.5">3. Order ID &amp; Track</span>
          </div>
        </div>
        {authUser && (
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#1F352A] px-3.5 py-1.5 text-xs text-[#CFC4B2]">
            <UserCheck size={14} className="text-[#E8C468]" />
            <span>{authUser.name}</span>
            <span className="font-mono text-[10px] text-[#FF7F50]">ID: {authUser.uid.slice(0, 10)}...</span>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-4 rounded-2xl border border-red-400/45 bg-red-950/40 px-4 py-3 text-xs text-red-200">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <ShippingAddressForm address={address} onChange={handleAddressChange} />
          <PaymentMethodForm method={paymentMethod} onChange={setPaymentMethod} />
        </div>
        <div className="lg:col-span-5">
          <CheckoutSummary cart={cart} subtotal={cartSubtotal} submitting={submitting} />
        </div>
      </form>
    </div>
  );
}
