'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  Search,
  Printer,
  ShieldCheck,
  Truck,
  XCircle,
  CheckCircle2,
  X,
  FileText,
  RefreshCw,
  ArrowRight,
  Trash2,
} from 'lucide-react';
import {
  adminFetchOrders,
  adminUpdateOrder,
  adminDeleteOrder,
  ORDER_STATUS_OPTIONS,
} from '../../../lib/adminStore';
import { formatPrice } from '../../../utils/formatPrice';

const NEXT_STAGE = {
  Placed: 'Confirmed',
  Confirmed: 'Processing',
  Processing: 'Shipped',
  Shipped: 'Delivered',
};

export default function OrdersManager() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [trackingEdits, setTrackingEdits] = useState({});
  const [noteEdits, setNoteEdits] = useState({});
  const [invoiceOrder, setInvoiceOrder] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState('');

  const notify = (msg) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 2800);
  };

  const loadOrders = async () => {
    setLoading(true);
    try {
      const list = await adminFetchOrders();
      setOrders(list);
      const tMap = {};
      const nMap = {};
      list.forEach((o) => {
        tMap[o.id] = o.trackingId || '';
        nMap[o.id] = o.adminNote || '';
      });
      setTrackingEdits(tMap);
      setNoteEdits(nMap);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const counts = useMemo(() => {
    const map = { all: orders.length, rx: 0 };
    ORDER_STATUS_OPTIONS.forEach((st) => {
      map[st] = 0;
    });
    orders.forEach((o) => {
      if (map[o.status] !== undefined) map[o.status] += 1;
      const hasRx = o.prescriptionSnapshot && !o.prescriptionSnapshot.toLowerCase().includes('zero power');
      if (hasRx) map.rx += 1;
    });
    return map;
  }, [orders]);

  const orderTabs = [
    { id: 'all', label: `All (${counts.all})` },
    { id: 'Placed', label: `New Placed (${counts.Placed})` },
    { id: 'Confirmed', label: `Confirmed (${counts.Confirmed})` },
    { id: 'Processing', label: `Processing (${counts.Processing})` },
    { id: 'Shipped', label: `Shipped (${counts.Shipped})` },
    { id: 'Delivered', label: `Delivered (${counts.Delivered})` },
    { id: 'rx', label: `Rx Orders (${counts.rx})` },
    { id: 'Cancelled', label: `Cancelled (${counts.Cancelled})` },
  ];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      const hasRx = o.prescriptionSnapshot && !o.prescriptionSnapshot.toLowerCase().includes('zero power');
      if (tab === 'rx') {
        if (!hasRx) return false;
      } else if (tab !== 'all' && o.status !== tab) {
        return false;
      }
      if (!q) return true;
      return `${o.id} ${o.userId} ${o.trackingId} ${o.customerName} ${o.userName} ${o.customerPhone} ${o.itemsSummary}`
        .toLowerCase()
        .includes(q);
    });
  }, [orders, tab, search]);

  const mutateOrder = async (order, patch, label = 'Order updated') => {
    const updated = { ...order, ...patch };
    setOrders((prev) => prev.map((o) => (o.id === order.id ? updated : o)));
    await adminUpdateOrder(updated);
    notify(`${order.id}: ${label}`);
  };

  const handleDeleteOrder = async (order) => {
    await adminDeleteOrder(order);
    setOrders((prev) => prev.filter((o) => o.id !== order.id));
    setConfirmDeleteId('');
    notify(`${order.id} deleted permanently.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-luxury text-2xl font-semibold text-[#F3EADB] sm:text-3xl">
            Order &amp; Prescription Management
          </h1>
          <p className="text-xs text-[#CFC4B2]">
            View all customer orders, advance fulfilment statuses, verify prescriptions, update tracking IDs &amp; print invoices.
          </p>
        </div>

        <button
          type="button"
          onClick={loadOrders}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#1F352A] px-4 py-2 text-xs font-bold text-[#E8C468] hover:border-[#D4AF37]"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Refresh Live Orders
        </button>
      </div>

      {feedback && (
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#2D493B] px-4 py-2 text-xs font-semibold text-[#E8C468]">
          <CheckCircle2 size={14} /> {feedback}
        </div>
      )}

      {/* Tabs + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#355545] bg-[#1F352A] p-4">
        <div className="flex flex-wrap gap-1.5">
          {orderTabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                tab === t.id ? 'bg-[#E55A2B] text-white' : 'bg-[#16261E] text-[#CFC4B2] hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search size={14} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-[#E8C468]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Order ID, User ID, Customer, Tracking..."
            className="w-full rounded-full border border-[#3B5C4B] bg-[#16261E] py-2 pr-4 pl-9 text-xs text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
      </div>

      {/* Orders List */}
      {loading ? (
        <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-10 text-center text-xs text-[#CFC4B2]">
          Loading customer orders...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-10 text-center text-xs text-[#CFC4B2]">
          No orders in this filter yet.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => {
            const isRx =
              order.prescriptionSnapshot && !order.prescriptionSnapshot.toLowerCase().includes('zero power');
            const isCancelled = order.status === 'Cancelled';
            const nextStage = NEXT_STAGE[order.status];

            return (
              <div key={order.id} className="rounded-3xl border border-[#355545] bg-[#1F352A] p-5 shadow-lg">
                {/* Header Row */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#355545] pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-bold text-[#E8C468]">{order.id}</span>
                      <span className="rounded-full bg-[#16261E] px-2.5 py-0.5 text-[10px] font-semibold text-[#CFC4B2]">
                        {order.date}
                      </span>
                      {isRx && (
                        <span className="rounded-full bg-[#E55A2B]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#FF7F50]">
                          Rx Order
                        </span>
                      )}
                      {order.rxVerified && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-950/70 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                          <CheckCircle2 size={10} /> Rx Verified
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-[#F3EADB]">{order.itemsSummary}</p>
                    <p className="mt-0.5 text-[11px] text-[#CFC4B2]">
                      Customer: <strong className="text-white">{order.customerName || order.userName || 'Guest'}</strong>{' '}
                      {order.customerPhone ? `· ${order.customerPhone}` : ''} · User ID:{' '}
                      <span className="font-mono text-[#E8C468]">{order.userId || 'N/A'}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-lg font-bold text-[#F3EADB]">{formatPrice(order.total)}</span>

                    {nextStage && (
                      <button
                        type="button"
                        onClick={() => mutateOrder(order, { status: nextStage }, `Advanced to ${nextStage}`)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#E55A2B] px-3.5 py-1.5 text-[11px] font-bold text-white shadow-sm hover:bg-[#FF7F50]"
                      >
                        Mark {nextStage} <ArrowRight size={12} />
                      </button>
                    )}

                    <select
                      value={order.status}
                      onChange={(e) =>
                        mutateOrder(
                          order,
                          {
                            status: e.target.value,
                            refundStatus:
                              e.target.value === 'Cancelled'
                                ? order.refundStatus || 'Pending Review'
                                : order.refundStatus,
                          },
                          `Status updated to ${e.target.value}`
                        )
                      }
                      className="rounded-full border border-[#D4AF37]/50 bg-[#16261E] px-3.5 py-1.5 text-xs font-bold text-[#E8C468] focus:outline-none"
                    >
                      {ORDER_STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          Status: {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Details Grid: Rx + Shipping + Tracking Update + Actions */}
                <div className="mt-4 grid gap-4 text-xs md:grid-cols-12">
                  <div className="rounded-2xl bg-[#16261E] p-3.5 md:col-span-4">
                    <p className="font-semibold text-[#E8C468]">Prescription &amp; Payment</p>
                    <p className="mt-1 text-[#F3EADB]">{order.prescriptionSnapshot || 'Zero Power (Plano)'}</p>
                    <p className="mt-1 text-[#CFC4B2]">Payment: {order.paymentMethod || 'COD'}</p>
                    {isRx && !order.rxVerified && (
                      <button
                        type="button"
                        onClick={() => mutateOrder(order, { rxVerified: true }, 'Prescription verified')}
                        className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-[#2D493B] px-3 py-1 text-[11px] font-bold text-[#E8C468] hover:bg-[#E55A2B] hover:text-white"
                      >
                        <ShieldCheck size={12} /> Mark Rx Verified
                      </button>
                    )}
                  </div>

                  <div className="rounded-2xl bg-[#16261E] p-3.5 md:col-span-4">
                    <p className="font-semibold text-[#E8C468]">Shipping Address &amp; Internal Note</p>
                    <p className="mt-1 text-[#F3EADB]">{order.shippingAddress || 'Address not provided'}</p>

                    <div className="mt-2.5 flex gap-1.5">
                      <input
                        type="text"
                        value={noteEdits[order.id] ?? order.adminNote ?? ''}
                        onChange={(e) => setNoteEdits((prev) => ({ ...prev, [order.id]: e.target.value }))}
                        placeholder="Add optician / dispatch note..."
                        className="w-full rounded-lg border border-[#3B5C4B] bg-[#1F352A] px-2.5 py-1 text-[11px] text-[#F3EADB]"
                      />
                      <button
                        type="button"
                        onClick={() => mutateOrder(order, { adminNote: noteEdits[order.id] || '' }, 'Note saved')}
                        className="shrink-0 rounded-lg bg-[#2D493B] px-2.5 py-1 text-[11px] font-bold text-[#E8C468] hover:bg-[#E55A2B] hover:text-white"
                      >
                        Save
                      </button>
                    </div>

                    {isCancelled && (
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-[#FF7F50]">Refund:</span>
                        <select
                          value={order.refundStatus || 'Pending Review'}
                          onChange={(e) =>
                            mutateOrder(order, { refundStatus: e.target.value }, `Refund: ${e.target.value}`)
                          }
                          className="rounded-lg border border-[#3B5C4B] bg-[#1F352A] px-2 py-1 text-[11px] text-[#F3EADB]"
                        >
                          <option>Not Applicable (COD)</option>
                          <option>Pending Review</option>
                          <option>Refund Initiated</option>
                          <option>Refund Completed</option>
                        </select>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-between rounded-2xl bg-[#16261E] p-3.5 md:col-span-4">
                    <div>
                      <p className="font-semibold text-[#E8C468]">Tracking ID &amp; Actions</p>
                      <div className="mt-1.5 flex gap-1.5">
                        <input
                          type="text"
                          value={trackingEdits[order.id] ?? order.trackingId ?? ''}
                          onChange={(e) =>
                            setTrackingEdits((prev) => ({ ...prev, [order.id]: e.target.value }))
                          }
                          placeholder="EYZTRK..."
                          className="w-full rounded-lg border border-[#3B5C4B] bg-[#1F352A] px-2.5 py-1.5 font-mono text-[11px] text-[#F3EADB]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            mutateOrder(
                              order,
                              { trackingId: trackingEdits[order.id] || order.trackingId },
                              'Tracking ID updated'
                            )
                          }
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#2D493B] px-3 py-1.5 text-[11px] font-bold text-[#E8C468] hover:bg-[#E55A2B] hover:text-white"
                        >
                          <Truck size={12} /> Save
                        </button>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setInvoiceOrder(order)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/45 bg-[#1F352A] px-3 py-1.5 text-[11px] font-semibold text-[#E8C468] hover:border-[#D4AF37]"
                      >
                        <Printer size={12} /> Invoice
                      </button>
                      {!isCancelled && order.status !== 'Delivered' && (
                        <button
                          type="button"
                          onClick={() =>
                            mutateOrder(
                              order,
                              { status: 'Cancelled', refundStatus: 'Pending Review' },
                              'Marked Cancelled'
                            )
                          }
                          className="inline-flex items-center gap-1 rounded-full border border-red-400/40 px-3 py-1.5 text-[11px] font-semibold text-red-300 hover:bg-red-950/50"
                        >
                          <XCircle size={12} /> Cancel
                        </button>
                      )}
                      {confirmDeleteId === order.id ? (
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleDeleteOrder(order)}
                            className="rounded-full bg-red-600 px-2.5 py-1 text-[10px] font-bold text-white"
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId('')}
                            className="rounded-full border border-[#355545] px-2 py-1 text-[10px] text-[#CFC4B2]"
                          >
                            No
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(order.id)}
                          aria-label={`Delete order ${order.id}`}
                          className="inline-flex items-center gap-1 rounded-full border border-[#355545] px-2.5 py-1.5 text-[11px] text-[#9BB0A3] hover:border-red-400/50 hover:text-red-300"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Printable Invoice Modal */}
      {invoiceOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-[#D4AF37] bg-[#FAF6EE] p-6 text-[#16261E] shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#D9CCB3] pb-4">
              <div>
                <p className="font-luxury text-xs font-bold tracking-widest text-[#9A6B16] uppercase">
                  Eyzora International · Tax Invoice
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold">{invoiceOrder.id}</h3>
              </div>
              <button
                type="button"
                onClick={() => setInvoiceOrder(null)}
                className="rounded-full border border-[#D9CCB3] p-1.5 text-[#16261E] print:hidden"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-4 space-y-2 text-xs">
              <p><strong>Date:</strong> {invoiceOrder.date}</p>
              <p><strong>Customer:</strong> {invoiceOrder.customerName || invoiceOrder.userName || 'Customer'}</p>
              <p><strong>User ID:</strong> <span className="font-mono">{invoiceOrder.userId}</span></p>
              <p><strong>Address:</strong> {invoiceOrder.shippingAddress}</p>
              <p><strong>Tracking ID:</strong> <span className="font-mono">{invoiceOrder.trackingId}</span></p>
              <div className="mt-3 rounded-xl border border-[#D9CCB3] bg-white p-3">
                <p className="flex items-center gap-1 font-bold">
                  <FileText size={13} /> Items &amp; Prescription
                </p>
                <p className="mt-1">{invoiceOrder.itemsSummary}</p>
                <p className="mt-1 text-[#4C5E54]">Rx: {invoiceOrder.prescriptionSnapshot || 'Plano'}</p>
              </div>
              <div className="flex items-center justify-between pt-3 text-base font-bold">
                <span>Total ({invoiceOrder.paymentMethod || 'COD'})</span>
                <span>{formatPrice(invoiceOrder.total)}</span>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#16261E] px-5 py-2 text-xs font-bold text-[#F3EADB]"
              >
                <Printer size={13} /> Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
