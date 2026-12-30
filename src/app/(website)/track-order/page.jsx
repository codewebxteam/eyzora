'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, Truck, Package, CheckCircle2, Copy, Check, ArrowRight, User, ShoppingBag } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { useStore } from '../../../context/StoreContext';
import { searchUserOrders } from '../../../lib/orders';
import { formatPrice } from '../../../utils/formatPrice';
import Breadcrumb from '../../../components/common/Breadcrumb';

const ORDER_STEPS = ['Placed', 'Confirmed', 'Processing', 'Shipped', 'Delivered'];

function TrackOrderContent() {
  const { user, isAuthenticated } = useAuth();
  useStore();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('id') || '';

  const [queryText, setQueryText] = useState(initialQuery);
  const [results, setResults] = useState([]);
  const [allRecent, setAllRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState('');

  useEffect(() => {
    let active = true;
    if (!user?.uid) {
      setResults([]);
      setAllRecent([]);
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    Promise.all([searchUserOrders(user.uid, ''), searchUserOrders(user.uid, initialQuery)])
      .then(([recentList, filteredList]) => {
        if (!active) return;
        setAllRecent(recentList.slice(0, 5));
        setResults(filteredList);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user?.uid, initialQuery]);

  const displayed = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    if (!q) return allRecent;
    return results.filter(
      (o) =>
        o.id?.toLowerCase().includes(q) ||
        o.orderId?.toLowerCase().includes(q) ||
        o.trackingId?.toLowerCase().includes(q) ||
        o.itemsSummary?.toLowerCase().includes(q)
    );
  }, [queryText, allRecent, results]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!user?.uid) return;
    setLoading(true);
    const found = await searchUserOrders(user.uid, queryText);
    setResults(found);
    setLoading(false);
  };

  const handleCopy = (val) => {
    navigator.clipboard?.writeText(val);
    setCopiedId(val);
    setTimeout(() => setCopiedId(''), 1800);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Track Order' }]} />

      <div className="rounded-3xl border border-[#D4AF37]/45 bg-gradient-to-br from-[#233D30] via-[#1B2F25] to-[#16261E] p-6 shadow-2xl sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#16261E] px-3 py-1 font-luxury text-[10px] font-bold tracking-widest text-[#E8C468] uppercase">
              <Truck size={12} className="text-[#FF7F50]" /> Easy Order Finder
            </span>
            <h1 className="mt-2.5 font-display text-3xl font-semibold text-[#F3EADB] sm:text-4xl">
              Track &amp; Find Your Orders
            </h1>
            <p className="mt-1 text-xs text-[#CFC4B2] sm:text-sm">
              Enter your Order ID (<span className="font-mono text-[#E8C468]">EYZ-...</span>), Tracking ID (
              <span className="font-mono text-[#FF7F50]">EYZTRK...</span>), or frame name.
            </p>
          </div>

          {isAuthenticated && user?.uid && (
            <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#16261E] px-4 py-2.5 text-xs">
              <p className="inline-flex items-center gap-1.5 text-[#CFC4B2]">
                <User size={13} className="text-[#E8C468]" /> {user.name}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#FF7F50]">UID: {user.uid}</p>
            </div>
          )}
        </div>

        {!isAuthenticated ? (
          <div className="mt-6 rounded-2xl border border-[#E55A2B]/60 bg-[#16261E] p-6 text-center">
            <p className="text-sm font-semibold text-[#F3EADB]">
              Please sign in to securely view &amp; track your past orders.
            </p>
            <p className="mt-1 text-xs text-[#CFC4B2]">
              Your Order IDs, Tracking IDs, and saved prescriptions are tied to your verified User ID.
            </p>
            <Link
              href="/login?redirect=/track-order"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-[#FF7F50]"
            >
              Login to Track Orders <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <>
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <div className="relative flex-1">
                <Search size={16} className="absolute top-1/2 left-4 -translate-y-1/2 text-[#E8C468]" />
                <input
                  type="text"
                  value={queryText}
                  onChange={(e) => setQueryText(e.target.value)}
                  placeholder="Search by Order ID, Tracking ID, Phone, or Frame Name..."
                  className="w-full rounded-full border border-[#3B5C4B] bg-[#16261E] py-3 pr-4 pl-11 text-sm text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-[#E55A2B] px-7 py-3 text-xs font-bold text-white shadow-md hover:bg-[#FF7F50]"
              >
                Find Order
              </button>
              {queryText && (
                <button
                  type="button"
                  onClick={() => setQueryText('')}
                  className="rounded-full border border-[#3B5C4B] bg-[#16261E] px-5 py-3 text-xs font-semibold text-[#CFC4B2] hover:text-white"
                >
                  Show All
                </button>
              )}
            </form>

            {/* Quick-Tap Chips for Last 5 Orders */}
            {allRecent.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold text-[#CFC4B2]">Quick Pick (Last 5):</span>
                {allRecent.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => setQueryText(o.id)}
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold transition ${
                      queryText === o.id
                        ? 'bg-[#E8C468] text-[#16261E]'
                        : 'border border-[#3B5C4B] bg-[#16261E] text-[#E8C468] hover:border-[#D4AF37]'
                    }`}
                  >
                    {o.id}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Results List */}
      {isAuthenticated && (
        <div className="space-y-4">
          {loading ? (
            <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-10 text-center text-sm text-[#CFC4B2]">
              Searching your orders...
            </div>
          ) : displayed.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#3B5C4B] bg-[#1F352A] p-10 text-center">
              <ShoppingBag size={28} className="mx-auto text-[#FF7F50]" />
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#F3EADB]">
                {queryText ? 'No matching order found' : 'You have not placed any orders yet'}
              </h2>
              <p className="mt-1 text-xs text-[#CFC4B2]">
                {queryText
                  ? 'Double-check your Order ID or Tracking ID, or clear search to view recent orders.'
                  : 'Shop eyewear and checkout with Cash on Delivery to get your Order ID & Tracking ID.'}
              </p>
              <Link
                href="/shop"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-6 py-2.5 text-xs font-bold text-white"
              >
                Explore Frames <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            displayed.map((order) => {
              const isCancelled = order.status === 'Cancelled';
              const stepIdx = ORDER_STEPS.indexOf(order.status);
              return (
                <div
                  key={order.id}
                  className="rounded-3xl border border-[#D4AF37]/40 bg-[#1F352A] p-6 shadow-xl"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#355545] pb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Package size={16} className="text-[#FF7F50]" />
                        <span className="font-mono text-base font-bold text-[#E8C468]">{order.id}</span>
                        <button
                          type="button"
                          onClick={() => handleCopy(order.id)}
                          className="text-[#9BB0A3] hover:text-white"
                          aria-label="Copy Order ID"
                        >
                          {copiedId === order.id ? <Check size={13} className="text-[#FF7F50]" /> : <Copy size={13} />}
                        </button>
                        <span
                          className={`rounded-full px-3 py-0.5 text-[11px] font-bold ${
                            isCancelled
                              ? 'bg-red-950/70 text-red-300'
                              : order.status === 'Delivered'
                                ? 'bg-emerald-950/70 text-emerald-300'
                                : 'bg-[#2D493B] text-[#E8C468]'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#CFC4B2]">
                        Ordered on {order.date} · {order.itemsSummary}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-lg font-bold text-[#F3EADB]">{formatPrice(order.total)}</p>
                      <p className="font-mono text-[11px] text-[#FF7F50]">{order.trackingId}</p>
                    </div>
                  </div>

                  {!isCancelled && (
                    <div className="mt-5">
                      <div className="grid grid-cols-5 gap-2">
                        {ORDER_STEPS.map((step, i) => {
                          const done = stepIdx >= i;
                          return (
                            <div key={step} className="text-center">
                              <div
                                className={`h-2 rounded-full ${
                                  done ? 'bg-gradient-to-r from-[#FF7F50] to-[#D4AF37]' : 'bg-[#16261E]'
                                }`}
                              />
                              <p
                                className={`mt-1.5 flex items-center justify-center gap-1 text-[10px] font-semibold sm:text-xs ${
                                  done ? 'text-[#F3EADB]' : 'text-[#7F988A]'
                                }`}
                              >
                                {done && <CheckCircle2 size={11} className="hidden text-[#E8C468] sm:inline" />}
                                {step}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="mt-5 grid gap-3 rounded-2xl bg-[#16261E] p-4 text-xs sm:grid-cols-2">
                    <div>
                      <p className="font-semibold text-[#E8C468]">Delivery Address &amp; Payment</p>
                      <p className="mt-0.5 text-[#F3EADB]">{order.shippingAddress}</p>
                      <p className="mt-0.5 text-[#CFC4B2]">Mode: {order.paymentMethod || 'COD'}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#E8C468]">Prescription &amp; IDs</p>
                      <p className="mt-0.5 text-[#F3EADB]">{order.prescriptionSnapshot || 'Standard Frame'}</p>
                      <p className="mt-0.5 truncate font-mono text-[11px] text-[#CFC4B2]">
                        User ID: {order.userId}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-16 text-sm text-[#CFC4B2]">Loading order tracker...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
