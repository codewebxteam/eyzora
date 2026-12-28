'use client';

import { useState, useEffect } from 'react';
import { Tag, Plus, Pencil, Trash2, X } from 'lucide-react';
import { adminFetchCoupons, adminSaveCoupon, adminDeleteCoupon } from '../../../lib/adminStore';

const EMPTY_COUPON = {
  code: '',
  title: '',
  description: '',
  type: 'percent',
  value: 15,
  minOrder: 2000,
  tag: 'Store Promo',
  active: true,
};

export default function CouponsManager() {
  const [coupons, setCoupons] = useState([]);
  const [form, setForm] = useState(EMPTY_COUPON);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    adminFetchCoupons().then(setCoupons);
  }, []);

  const openAdd = () => {
    setForm(EMPTY_COUPON);
    setModalOpen(true);
  };

  const openEdit = (c) => {
    setForm({ ...EMPTY_COUPON, ...c });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const nextList = await adminSaveCoupon(
      {
        ...form,
        value: Number(form.value) || 0,
        minOrder: Number(form.minOrder) || 0,
      },
      coupons
    );
    setCoupons(nextList);
    setModalOpen(false);
  };

  const handleDelete = async (code) => {
    const nextList = await adminDeleteCoupon(code, coupons);
    setCoupons(nextList);
  };

  const toggleActive = async (c) => {
    const nextList = await adminSaveCoupon({ ...c, active: !c.active }, coupons);
    setCoupons(nextList);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-luxury text-2xl font-semibold text-[#F3EADB] sm:text-3xl">Coupons &amp; Offers</h1>
          <p className="text-xs text-[#CFC4B2]">Create percentage or fixed discount codes for storefront checkout.</p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#FF7F50]"
        >
          <Plus size={15} /> Create Coupon
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {coupons.map((c) => (
          <div key={c.code} className="flex flex-col justify-between rounded-3xl border border-[#D4AF37]/40 bg-[#1F352A] p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16261E] px-3 py-1 font-mono text-xs font-bold text-[#E8C468]">
                  <Tag size={12} className="text-[#FF7F50]" /> {c.code}
                </span>
                <button
                  type="button"
                  onClick={() => toggleActive(c)}
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    c.active !== false ? 'bg-emerald-950/70 text-emerald-300' : 'bg-[#16261E] text-[#9BB0A3]'
                  }`}
                >
                  {c.active !== false ? 'Active' : 'Paused'}
                </button>
              </div>
              <h2 className="mt-3 text-base font-bold text-[#F3EADB]">{c.title}</h2>
              <p className="mt-1 text-xs text-[#CFC4B2]">{c.description}</p>
              <p className="mt-2 text-xs font-semibold text-[#FF7F50]">
                {c.type === 'percent' ? `${c.value}% Off` : `₹${c.value} Flat Off`} · Min ₹{c.minOrder}
              </p>
            </div>

            <div className="mt-4 flex justify-end gap-2 border-t border-[#355545] pt-3">
              <button
                type="button"
                onClick={() => openEdit(c)}
                className="rounded-lg border border-[#3B5C4B] bg-[#16261E] p-2 text-[#E8C468]"
              >
                <Pencil size={13} />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(c.code)}
                className="rounded-lg border border-red-400/30 bg-[#16261E] p-2 text-red-300"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <form onSubmit={handleSave} className="w-full max-w-md rounded-3xl border border-[#D4AF37]/45 bg-[#1F352A] p-6">
            <div className="flex items-center justify-between border-b border-[#355545] pb-3">
              <h3 className="font-display text-2xl font-semibold text-[#F3EADB]">Coupon Details</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-[#CFC4B2]">
                <X size={16} />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="font-semibold text-[#F3EADB]">Coupon Code *</label>
                <input
                  type="text"
                  required
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                  placeholder="EYZORA20"
                  className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 font-mono uppercase text-[#F3EADB]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Title *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-2 py-2 text-[#F3EADB]"
                  >
                    <option value="percent">% Percent</option>
                    <option value="flat">₹ Fixed</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Value</label>
                  <input
                    type="number"
                    required
                    value={form.value}
                    onChange={(e) => setForm({ ...form, value: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-2 py-2 text-[#F3EADB]"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Min Order</label>
                  <input
                    type="number"
                    required
                    value={form.minOrder}
                    onChange={(e) => setForm({ ...form, minOrder: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-2 py-2 text-[#F3EADB]"
                  />
                </div>
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Description</label>
                <input
                  type="text"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
                />
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full border border-[#3B5C4B] px-4 py-2 text-xs text-[#CFC4B2]"
              >
                Cancel
              </button>
              <button type="submit" className="rounded-full bg-[#E55A2B] px-5 py-2 text-xs font-bold text-white">
                Save Coupon
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
