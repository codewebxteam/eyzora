'use client';

import { useState } from 'react';
import { Package, Truck, XCircle, ExternalLink } from 'lucide-react';
import { formatPrice } from '../../utils/formatPrice';
import { useStore } from '../../context/StoreContext';

const ORDER_STEPS = ['Placed', 'Confirmed', 'Processing', 'Shipped', 'Delivered'];

export default function OrderHistoryList({ orders }) {
  const { cancelOrder } = useStore();
  const [expandedId, setExpandedId] = useState(orders[0]?.id || null);

  return (
    <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-6">
      <div className="flex items-center gap-2">
        <Package size={18} className="text-[#FF7F50]" />
        <h2 className="font-display text-2xl font-semibold text-[#F3EADB]">My Orders & Live Tracking</h2>
      </div>

      <div className="mt-5 space-y-4">
        {orders.map((order) => {
          const isCancelled = order.status === 'Cancelled';
          const currentStepIdx = ORDER_STEPS.indexOf(order.status);
          const isExpanded = expandedId === order.id;

          return (
            <div key={order.id} className="rounded-2xl border border-[#355545] bg-[#16261E] p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-sm font-bold text-[#F3EADB]">{order.id}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        isCancelled
                          ? 'bg-red-100 text-red-700'
                          : order.status === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-[#264033] text-[#F3EADB]'
                      }`}
                    >
                      {order.status}
                    </span>
                    <span className="text-[11px] text-[#CFC4B2]">{order.date}</span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#F3EADB]">{order.itemsSummary}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-base font-bold text-[#F3EADB]">{formatPrice(order.total)}</span>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : order.id)}
                    className="rounded-full border border-[#3B5C4B] bg-[#1F352A] px-3.5 py-1.5 text-xs font-semibold text-[#F3EADB] hover:border-[#2D493B]"
                  >
                    {isExpanded ? 'Hide Details' : 'Track / Details'}
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="mt-4 space-y-4 border-t border-[#355545] pt-4">
                  {/* Status Pipeline */}
                  {!isCancelled && (
                    <div>
                      <p className="mb-2 text-[11px] font-bold text-[#CFC4B2] uppercase">Order Status Progress</p>
                      <div className="grid grid-cols-5 gap-1.5">
                        {ORDER_STEPS.map((step, idx) => {
                          const done = currentStepIdx >= idx;
                          return (
                            <div key={step} className="text-center">
                              <div
                                className={`h-1.5 rounded-full ${
                                  done ? 'bg-gradient-to-r from-[#FF7F50] to-[#2D493B]' : 'bg-[#E0D9C8]'
                                }`}
                              />
                              <p
                                className={`mt-1.5 text-[10px] font-semibold ${
                                  done ? 'text-[#F3EADB]' : 'text-[#9BB0A3]'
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
                      <p className="font-semibold text-[#F3EADB]">Prescription & Payment</p>
                      <p className="mt-0.5 text-[#F3EADB]">{order.prescriptionSnapshot || 'Standard Frame'}</p>
                      <p className="mt-0.5 text-[#CFC4B2]">Mode: {order.paymentMethod || 'COD'}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#F3EADB]">Delivery & Tracking</p>
                      <p className="mt-0.5 text-[#F3EADB]">{order.shippingAddress || 'Saved Address'}</p>
                      {order.trackingId && (
                        <p className="mt-1 inline-flex items-center gap-1 font-semibold text-[#F3EADB]">
                          <Truck size={12} /> Tracking ID: {order.trackingId} <ExternalLink size={11} />
                        </p>
                      )}
                    </div>
                  </div>

                  {!isCancelled && order.status !== 'Delivered' && (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => cancelOrder(order.id)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-red-300 bg-[#1F352A] px-4 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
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
    </div>
  );
}
