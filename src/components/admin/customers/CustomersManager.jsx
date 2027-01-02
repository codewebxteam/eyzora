'use client';

import { useState, useEffect, useMemo } from 'react';
import { Users, Search, FileText, ShoppingBag, MessageCircle, RefreshCw } from 'lucide-react';
import {
  adminFetchCustomersPage,
  adminFetchCustomers,
  adminFetchOrders,
} from '../../../lib/adminStore';
import { formatPrice, formatUsdApprox } from '../../../utils/formatPrice';
import PaginationControls from '../../common/PaginationControls';

const CUSTOMERS_PER_PAGE = 25;

export default function CustomersManager() {
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedUid, setSelectedUid] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [cursorDoc, setCursorDoc] = useState(null);
  const [hasMoreRemote, setHasMoreRemote] = useState(false);
  const [page, setPage] = useState(1);

  const loadDirectory = async (forceRefresh = false) => {
    setLoading(true);
    try {
      const [custPage, ord] = await Promise.all([
        adminFetchCustomersPage({ pageSize: 100 }),
        adminFetchOrders({ maxDocs: 200, forceRefresh }),
      ]);
      if (custPage.items.length > 0) {
        setCustomers(custPage.items);
        setCursorDoc(custPage.lastDoc);
        setHasMoreRemote(custPage.hasMore);
      } else {
        const fallbackCust = await adminFetchCustomers({ maxDocs: 200, forceRefresh });
        setCustomers(fallbackCust);
        setCursorDoc(null);
        setHasMoreRemote(false);
      }
      setOrders(ord);
    } finally {
      setLoading(false);
    }
  };

  const loadMoreCustomers = async () => {
    if (!cursorDoc || loadingMore) return;
    setLoadingMore(true);
    try {
      const res = await adminFetchCustomersPage({ pageSize: 100, cursor: cursorDoc });
      if (res.items.length > 0) {
        setCustomers((prev) => {
          const seen = new Set(prev.map((c) => c.uid));
          return [...prev, ...res.items.filter((c) => !seen.has(c.uid))];
        });
      }
      setCursorDoc(res.lastDoc);
      setHasMoreRemote(res.hasMore);
    } finally {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    loadDirectory(false);
  }, []);

  useEffect(() => {
    setPage(1);
  }, [search]);

  const enriched = useMemo(() => {
    const byUid = new Map();
    customers.forEach((c) => {
      byUid.set(c.uid, { ...c, orders: [], totalSpent: 0, prescriptions: [] });
    });

    orders.forEach((o) => {
      const uid = o.userId || o.userEmail || 'guest';
      if (!byUid.has(uid)) {
        byUid.set(uid, {
          uid,
          name: o.customerName || o.userName || 'Customer',
          email: o.userEmail || '',
          phone: o.customerPhone || '',
          role: 'user',
          orders: [],
          totalSpent: 0,
          prescriptions: [],
        });
      }
      const entry = byUid.get(uid);
      if (o.customerPhone && !entry.phone) entry.phone = o.customerPhone;
      entry.orders.push(o);
      if (o.status !== 'Cancelled') entry.totalSpent += Number(o.total || 0);
      if (o.prescriptionSnapshot && !o.prescriptionSnapshot.toLowerCase().includes('zero power')) {
        entry.prescriptions.push({ orderId: o.id, rx: o.prescriptionSnapshot, date: o.date });
      }
    });

    const q = search.trim().toLowerCase();
    return Array.from(byUid.values()).filter((c) =>
      !q ? true : `${c.name} ${c.email} ${c.uid} ${c.phone || ''}`.toLowerCase().includes(q)
    );
  }, [customers, orders, search]);

  const activeCustomer = enriched.find((c) => c.uid === selectedUid) || enriched[0] || null;
  const paginatedCustomers = useMemo(() => {
    const start = (page - 1) * CUSTOMERS_PER_PAGE;
    return enriched.slice(start, start + CUSTOMERS_PER_PAGE);
  }, [enriched, page]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-luxury text-2xl font-semibold text-[#F3EADB] sm:text-3xl">Customer Management</h1>
          <p className="text-xs text-[#CFC4B2]">
            View registered user accounts ({enriched.length}), contact details, past order totals, and saved prescriptions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => loadDirectory(true)}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#1F352A] px-4 py-2 text-xs font-bold text-[#E8C468] hover:border-[#D4AF37]"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Sync Customers
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search size={14} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-[#E8C468]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search customer by name, email, or UID..."
          className="w-full rounded-full border border-[#3B5C4B] bg-[#1F352A] py-2.5 pr-4 pl-9 text-xs text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
        />
      </div>

      {loading ? (
        <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-10 text-center text-xs text-[#CFC4B2]">
          Loading customer directory...
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-5">
            {paginatedCustomers.map((c) => {
              const selected = activeCustomer?.uid === c.uid;
              return (
                <button
                  key={c.uid}
                  type="button"
                  onClick={() => setSelectedUid(c.uid)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition ${
                    selected
                      ? 'border-[#D4AF37] bg-[#2D493B] ring-1 ring-[#D4AF37]'
                      : 'border-[#355545] bg-[#1F352A] hover:border-[#D4AF37]/50'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-bold text-[#F3EADB]">{c.name}</p>
                      <span className="rounded-full bg-[#16261E] px-2 py-0.5 text-[10px] font-bold uppercase text-[#E8C468]">
                        {c.role}
                      </span>
                    </div>
                    <p className="truncate text-xs text-[#CFC4B2]">{c.email || c.phone || c.uid}</p>
                  </div>
                  <div className="shrink-0 text-right text-xs">
                    <p className="font-bold text-[#E8C468]">{c.orders.length} Orders</p>
                    <p className="text-[11px] text-[#CFC4B2]">{formatPrice(c.totalSpent)}</p>
                  </div>
                </button>
              );
            })}

            <PaginationControls
              page={page}
              totalItems={enriched.length}
              pageSize={CUSTOMERS_PER_PAGE}
              onPageChange={setPage}
              itemLabel="accounts"
            />

            {hasMoreRemote && (
              <button
                type="button"
                disabled={loadingMore}
                onClick={loadMoreCustomers}
                className="w-full rounded-2xl border border-[#D4AF37]/45 bg-[#16261E] py-2.5 text-xs font-bold text-[#E8C468] hover:border-[#FF7F50] disabled:opacity-50"
              >
                {loadingMore ? 'Loading more users...' : 'Load More Accounts from Database →'}
              </button>
            )}
          </div>

          <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-6 lg:col-span-7">
            {activeCustomer ? (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#355545] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16261E] text-[#E8C468]">
                      <Users size={18} />
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-[#F3EADB]">{activeCustomer.name}</h2>
                      <p className="text-xs text-[#CFC4B2]">
                        {activeCustomer.email} {activeCustomer.phone ? `· ${activeCustomer.phone}` : ''}
                      </p>
                      <p className="font-mono text-[10px] text-[#FF7F50]">UID: {activeCustomer.uid}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-[#CFC4B2]">Lifetime Spend</p>
                    <p className="font-display text-2xl font-bold text-[#E8C468]">
                      {formatPrice(activeCustomer.totalSpent)}
                    </p>
                    <p className="text-[10px] text-[#A6D3BA]">
                      ~{formatUsdApprox(activeCustomer.totalSpent)} USD
                    </p>
                    {activeCustomer.phone && (
                      <a
                        href={`https://wa.me/${activeCustomer.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                          `Hi ${activeCustomer.name}, reaching out from Eyzora International Optical Concierge regarding your eyewear profile.`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-950/40 px-3 py-1 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-900/50"
                      >
                        <MessageCircle size={12} /> WhatsApp
                      </a>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase text-[#E8C468]">
                    <ShoppingBag size={13} /> Customer Orders ({activeCustomer.orders.length})
                  </h3>
                  {activeCustomer.orders.length === 0 ? (
                    <p className="mt-2 text-xs text-[#CFC4B2]">No orders placed by this user yet.</p>
                  ) : (
                    <div className="mt-2 space-y-2">
                      {activeCustomer.orders.map((o) => (
                        <div key={o.id} className="flex justify-between rounded-xl bg-[#16261E] p-3 text-xs">
                          <div>
                            <span className="font-mono font-bold text-[#E8C468]">{o.id}</span> · {o.date}
                            <p className="mt-0.5 text-[#CFC4B2]">{o.itemsSummary}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-[#F3EADB]">{formatPrice(o.total)}</p>
                            <p className="text-[10px] text-[#FF7F50]">{o.status}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase text-[#E8C468]">
                    <FileText size={13} /> Prescription History ({activeCustomer.prescriptions.length})
                  </h3>
                  {activeCustomer.prescriptions.length === 0 ? (
                    <p className="mt-2 text-xs text-[#CFC4B2]">No saved Rx entries for this user.</p>
                  ) : (
                    <div className="mt-2 space-y-2">
                      {activeCustomer.prescriptions.map((item) => (
                        <div key={item.orderId} className="rounded-xl bg-[#16261E] p-3 text-xs">
                          <span className="font-mono text-[#E8C468]">{item.orderId}</span> ({item.date}):{' '}
                          <span className="text-[#F3EADB]">{item.rx}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-xs text-[#CFC4B2]">Select a customer to view profile details.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
