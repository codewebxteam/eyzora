'use client';

import { useState, useEffect, useMemo } from 'react';
import { Users, Search, FileText, ShoppingBag } from 'lucide-react';
import { adminFetchCustomers, adminFetchOrders } from '../../../lib/adminStore';
import { formatPrice } from '../../../utils/formatPrice';

export default function CustomersManager() {
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedUid, setSelectedUid] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([adminFetchCustomers(), adminFetchOrders()])
      .then(([cust, ord]) => {
        setCustomers(cust);
        setOrders(ord);
      })
      .finally(() => setLoading(false));
  }, []);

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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-luxury text-2xl font-semibold text-[#F3EADB] sm:text-3xl">Customer Management</h1>
        <p className="text-xs text-[#CFC4B2]">
          View registered user accounts, contact details, past order totals, and saved prescriptions.
        </p>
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
            {enriched.map((c) => {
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
