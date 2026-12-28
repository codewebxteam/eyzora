'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Package, Truck, XCircle, Search, Copy, Check, ShoppingBag, User } from 'lucide-react';
import { formatPrice } from '../../utils/formatPrice';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';

const ORDER_STEPS = ['Placed', 'Confirmed', 'Processing', 'Shipped', 'Delivered'];

export default function OrderHistoryList({ orders }) {
  const { cancelOrder, ordersLoading } = useStore();
  const { user: authUser } = useAuth();
  const [expandedId, setExpandedId] = useState(orders[0]?.id || null);
  const [trackQuery, setTrackQuery] = useState('');
  const [copiedId, setCopiedId] = useState('');

  const recentOrders = useMemo(() => (orders || []).slice(0, 5), [orders]);

  const displayedOrders = useMemo(() => {
    const q = trackQuery.trim().toLowerCase();
    if (!q) return recentOrders;
    return recentOrders.filter(
      (o) =>
        o.id?.toLowerCase().includes(q) ||
        o.trackingId?.toLowerCase().includes(q) ||
        o.itemsSummary?.toLowerCase().includes(q)
    );
  }, [recentOrders, trackQuery]);

  const handleCopy = (val) => {
    navigator.clipboard?.writeText(val);
    setCopiedId(val);
    setTimeout(() => setCopiedId(''), 1800);
  };

  return (
    <div className="rounded-3xl border border-[#D4AF37]/40 bg-[#1F352A] p-5 sm:p-6">
      {/* Header + User ID + Live Order Tracking Search */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#355545] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Package size={18} className="text-[#FF7F50]" />
            <h2 className="font-display text-2xl font-semibold text-[#F3EADB]">
              My Orders &amp; Live Tracking
            </h2>
            <span className="rounded-full bg-[#E55A2B]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#FF7F50] uppercase">
              Last 5 Orders
            </span>
          </div>
          {authUser?.uid && (
            <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-[#CFC4B2]">
              <User size={12} className="text-[#E8C468]" />
              User ID: <span className="font-mono font-semibold text-[#E8C468]">{authUser.uid}</span>
            </p>
          )}
        </div>

        {/* Search / Track by Order ID or Tracking ID + Dedicated Tracker Link */}
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search size={14} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-[#E8C468]" />
            <input
              type="text"
              value={trackQuery}
              onChange={(e) => setTrackQuery(e.target.value)}
              placeholder="Find by Order / Tracking ID..."
              className="w-full rounded-full border border-[#3B5C4B] bg-[#16261E] py-2 pr-4 pl-9 text-xs text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <Link
            href="/track-order"
            className="shrink-0 rounded-full border border-[#D4AF37]/50 bg-[#16261E] px-3.5 py-2 text-xs font-semibold text-[#E8C468] hover:border-[#FF7F50] hover:text-white"
          >
            All Orders / Track
          </Link>
        </div>
      </div>

      {ordersLoading ? (
        <div className="py-10 text-center text-xs text-[#CFC4B2]">Loading your recent orders...</div>
      ) : displayedOrders.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-[#3B5C4B] bg-[#16261E] p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1F352A] text-[#FF7F50]">
            <ShoppingBag size={20} />
          </div>
          <p className="mt-3 font-display text-xl font-semibold text-[#F3EADB]">
            {trackQuery ? 'No matching order found' : 'No orders placed yet'}
          </p>
          <p className="mt-1 text-xs text-[#CFC4B2]">
            {trackQuery
              ? 'Check your Order ID (EYZ-...) or Tracking ID (EYZTRK...) and try again.'
              : 'Add frames to your optical bag and checkout to generate your Order ID & Tracking ID.'}
          </p>
          {!trackQuery && (
            <Link
              href="/shop"
              className="mt-4 inline-block rounded-full bg-[#E55A2B] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#FF7F50]"
            >
              Browse Eyewear
            </Link>
          )}
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {displayedOrders.map((order, idx) => {
            const isCancelled = order.status === 'Cancelled';
            const currentStepIdx = ORDER_STEPS.indexOf(order.status);
            const isExpanded = expandedId ? expandedId === order.id : idx === 0;

            return (
              <div key={order.id} className="rounded-2xl border border-[#355545] bg-[#16261E] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-bold text-[#E8C468]">{order.id}</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(order.id)}
                        className="text-[#9BB0A3] hover:text-white"
                        aria-label="Copy Order ID"
                      >
                        {copiedId === order.id ? <Check size={12} className="text-[#FF7F50]" /> : <Copy size={12} />}
                      </button>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          isCancelled
                            ? 'bg-red-950/70 text-red-300 border border-red-400/40'
                            : order.status === 'Delivered'
                              ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-400/40'
                              : 'bg-[#2D493B] text-[#E8C468]'
                        }`}
                      >
                        {order.status}
                      </span>
                      <span className="text-[11px] text-[#CFC4B2]">{order.date}</span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[#F3EADB]">{order.itemsSummary}</p>
                    {order.trackingId && (
                      <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#FF7F50]">
                        <Truck size={12} /> Track: {order.trackingId}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-base font-bold text-[#F3EADB]">{formatPrice(order.total)}</span>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : order.id)}
                      className="rounded-full border border-[#3B5C4B] bg-[#1F352A] px-3.5 py-1.5 text-xs font-semibold text-[#F3EADB] hover:border-[#D4AF37]"
                    >
                      {isExpanded ? 'Hide Tracking' : 'Track Order'}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-4 space-y-4 border-t border-[#355545] pt-4">
                    {/* 5-Step Live Tracking Progress */}
                    {!isCancelled && (
                      <div>
                        <p className="mb-2 text-[11px] font-bold tracking-wider text-[#E8C468] uppercase">
                          Live Order Tracking Progress
                        </p>
                        <div className="grid grid-cols-5 gap-1.5">
                          {ORDER_STEPS.map((step, stepIdx) => {
                            const done = currentStepIdx >= stepIdx;
                            return (
                              <div key={step} className="text-center">
                                <div
                                  className={`h-1.5 rounded-full ${
                                    done ? 'bg-gradient-to-r from-[#FF7F50] to-[#D4AF37]' : 'bg-[#2C4639]'
                                  }`}
                                />
                                <p
                                  className={`mt-1.5 text-[10px] font-semibold ${
                                    done ? 'text-[#F3EADB]' : 'text-[#7F988A]'
                                  }`}
                                >
                                  {step}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="grid gap-3 rounded-xl bg-[#1F352A] p-3.5 text-xs sm:grid-cols-2">
                      <div>
                        <p className="font-semibold text-[#E8C468]">Order &amp; User Metadata</p>
                        <p className="mt-0.5 text-[#F3EADB]">
                          Order ID: <span className="font-mono">{order.id}</span>
                        </p>
                        <p className="mt-0.5 truncate text-[#CFC4B2]">
                          User ID: <span className="font-mono">{order.userId || authUser?.uid}</span>
                        </p>
                        <p className="mt-0.5 text-[#F3EADB]">Rx: {order.prescriptionSnapshot || 'Standard Frame'}</p>
                        <p className="mt-0.5 text-[#CFC4B2]">Payment: {order.paymentMethod || 'COD'}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-[#E8C468]">Delivery &amp; Courier Tracking</p>
                        <p className="mt-0.5 text-[#F3EADB]">{order.shippingAddress || 'Saved Address'}</p>
                        {order.trackingId && (
                          <div className="mt-1.5 flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#16261E] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#FF7F50]">
                              <Truck size={12} /> {order.trackingId}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopy(order.trackingId)}
                              className="text-[11px] text-[#CFC4B2] underline hover:text-white"
                            >
                              {copiedId === order.trackingId ? 'Copied!' : 'Copy'}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {!isCancelled && order.status !== 'Delivered' && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => cancelOrder(order.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-red-400/50 bg-[#1F352A] px-4 py-1.5 text-xs font-semibold text-red-300 hover:bg-red-950/60"
                        >
                          <XCircle size={13} /> Cancel Order
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
