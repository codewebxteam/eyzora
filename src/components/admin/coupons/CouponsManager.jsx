'use client';

import { useState, useEffect, useMemo } from 'react';
import { Tag, Plus, Pencil, Trash2, X, CheckCircle2, AlertCircle, Search, Upload, Loader2 } from 'lucide-react';
import { adminFetchCoupons, adminSaveCoupon, adminDeleteCoupon } from '../../../lib/adminStore';
import { uploadToImageKit } from '../../../lib/imagekit';
import { formatPrice, formatUsdApprox } from '../../../utils/formatPrice';

const EMPTY_COUPON = {
  code: '',
  title: '',
  description: '',
  type: 'percent',
  value: 15,
  minOrder: 2000,
  tag: 'Store Promo',
  image: '/home-images/posters/offer-eyzora20.jpg',
  targetHref: '/shop',
  active: true,
};

export default function CouponsManager() {
  const [coupons, setCoupons] = useState([]);
  const [form, setForm] = useState(EMPTY_COUPON);
  const [editingCode, setEditingCode] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [confirmDeleteCode, setConfirmDeleteCode] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [notice, setNotice] = useState(null);

  const notify = (text, type = 'success') => {
    setNotice({ text, type });
    setTimeout(() => setNotice(null), 2800);
  };

  useEffect(() => {
    adminFetchCoupons()
      .then(setCoupons)
      .catch((err) => notify(err?.message || 'Failed to load coupons.', 'error'));
  }, []);

  const visibleCoupons = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return coupons;
    return coupons.filter((c) =>
      `${c.code} ${c.title} ${c.tag || ''} ${c.description || ''}`.toLowerCase().includes(q)
    );
  }, [coupons, search]);

  const openAdd = () => {
    setEditingCode('');
    setForm(EMPTY_COUPON);
    setModalOpen(true);
  };

  const openEdit = (c) => {
    setEditingCode(c.code);
    setForm({ ...EMPTY_COUPON, ...c });
    setModalOpen(true);
  };

  const handleUploadOfferImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const res = await uploadToImageKit(file, '/eyzora/posters');
      if (res?.url) {
        setForm((prev) => ({ ...prev, image: res.url }));
      }
    } catch (err) {
      notify(err?.message || 'ImageKit upload failed — paste URL directly.', 'error');
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const nextList = await adminSaveCoupon(
        {
          ...form,
          tag: form.tag?.trim() || 'Store Promo',
          value: Number(form.value) || 0,
          minOrder: Number(form.minOrder) || 0,
        },
        coupons
      );
      setCoupons(nextList);
      setModalOpen(false);
      notify(`Coupon ${form.code.toUpperCase()} saved & synced to Offers Deck!`);
    } catch (err) {
      notify(err?.message || 'Could not save coupon.', 'error');
    }
  };

  const handleDelete = async (code) => {
    try {
      const nextList = await adminDeleteCoupon(code, coupons);
      setCoupons(nextList);
      setConfirmDeleteCode('');
      notify(`Coupon ${code} removed.`);
    } catch (err) {
      notify(err?.message || `Could not delete ${code}.`, 'error');
    }
  };

  const toggleActive = async (c) => {
    try {
      const nextList = await adminSaveCoupon({ ...c, active: c.active === false }, coupons);
      setCoupons(nextList);
      notify(`${c.code} is now ${c.active === false ? 'Active' : 'Paused'}.`);
    } catch (err) {
      notify(err?.message || `Could not toggle ${c.code}.`, 'error');
    }
  };

  const activeCount = coupons.filter((c) => c.active !== false).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-luxury text-2xl font-semibold text-[#F3EADB] sm:text-3xl">Coupons &amp; Offers</h1>
          <p className="text-xs text-[#CFC4B2]">
            Create percentage or fixed discount codes synced live with checkout &amp; the Home Playing-Card Offers Deck ({activeCount} active / {coupons.length} total).
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#FF7F50]"
        >
          <Plus size={15} /> Create Coupon
        </button>
      </div>

      {notice && (
        <div
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold ${
            notice.type === 'error'
              ? 'border-red-400/50 bg-red-950/60 text-red-200'
              : 'border-[#D4AF37]/50 bg-[#2D493B] text-[#E8C468]'
          }`}
        >
          {notice.type === 'error' ? <AlertCircle size={14} /> : <CheckCircle2 size={14} />}
          <span>{notice.text}</span>
        </div>
      )}

      <div className="relative max-w-sm">
        <Search size={14} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-[#E8C468]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search promo code, badge tag, offer..."
          className="w-full rounded-full border border-[#3B5C4B] bg-[#1F352A] py-2.5 pr-4 pl-9 text-xs text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleCoupons.map((c) => (
          <div key={c.code} className="flex flex-col justify-between rounded-3xl border border-[#D4AF37]/40 bg-[#1F352A] p-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16261E] px-3 py-1 font-mono text-xs font-bold text-[#E8C468]">
                  <Tag size={12} className="text-[#FF7F50]" /> {c.code}
                </span>
                <div className="flex items-center gap-1.5">
                  {c.tag && (
                    <span className="rounded-full border border-[#D4AF37]/30 bg-[#16261E] px-2.5 py-0.5 text-[10px] font-semibold text-[#CFC4B2]">
                      {c.tag}
                    </span>
                  )}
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
              </div>
              <h2 className="mt-3 text-base font-bold text-[#F3EADB]">{c.title}</h2>
              <p className="mt-1 text-xs text-[#CFC4B2]">{c.description}</p>
              <p className="mt-2 text-xs font-semibold text-[#FF7F50]">
                {c.type === 'percent' ? `${c.value}% Off` : `${formatPrice(c.value)} Flat Off`} · Min{' '}
                {formatPrice(c.minOrder)} ({formatUsdApprox(c.minOrder)})
              </p>
            </div>

            <div className="mt-4 flex justify-end gap-2 border-t border-[#355545] pt-3">
              <button
                type="button"
                onClick={() => openEdit(c)}
                className="rounded-lg border border-[#3B5C4B] bg-[#16261E] p-2 text-[#E8C468]"
                aria-label={`Edit ${c.code}`}
              >
                <Pencil size={13} />
              </button>
              {confirmDeleteCode === c.code ? (
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleDelete(c.code)}
                    className="rounded-lg bg-red-600 px-2.5 py-1.5 text-[10px] font-bold text-white"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteCode('')}
                    className="rounded-lg border border-[#355545] px-2 py-1.5 text-[10px] text-[#CFC4B2]"
                  >
                    No
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDeleteCode(c.code)}
                  className="rounded-lg border border-red-400/30 bg-[#16261E] p-2 text-red-300"
                  aria-label={`Delete ${c.code}`}
                >
                  <Trash2 size={13} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <form onSubmit={handleSave} className="w-full max-w-md rounded-3xl border border-[#D4AF37]/45 bg-[#1F352A] p-6">
            <div className="flex items-center justify-between border-b border-[#355545] pb-3">
              <h3 className="font-display text-2xl font-semibold text-[#F3EADB]">
                {editingCode ? `Edit ${editingCode}` : 'Create Coupon'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-[#CFC4B2]">
                <X size={16} />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Coupon Code *</label>
                  <input
                    type="text"
                    required
                    disabled={Boolean(editingCode)}
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                    placeholder="EYZORA20"
                    className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 font-mono uppercase text-[#F3EADB] disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Offer Card Tag Badge</label>
                  <input
                    type="text"
                    value={form.tag || ''}
                    onChange={(e) => setForm({ ...form, tag: e.target.value })}
                    placeholder="Most Popular / New User"
                    className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
                  />
                </div>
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
                  <label className="font-semibold text-[#F3EADB]">
                    Min (₹ · ~{formatUsdApprox(form.minOrder)})
                  </label>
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
              <div>
                <label className="font-semibold text-[#F3EADB]">Target Link (On Claim Click)</label>
                <input
                  type="text"
                  value={form.targetHref || '/shop'}
                  onChange={(e) => setForm({ ...form, targetHref: e.target.value })}
                  placeholder="/shop or /sunglasses"
                  className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 font-mono text-[11px] text-[#F3EADB]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Offer Card Image (ImageKit / URL)</label>
                <div className="mt-1.5 flex items-center gap-2">
                  {form.image && (
                    <img
                      src={form.image}
                      alt={form.code || 'Offer'}
                      className="h-10 w-14 shrink-0 rounded-lg border border-[#D4AF37]/40 object-cover"
                    />
                  )}
                  <input
                    type="text"
                    value={form.image || ''}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="https://ik.imagekit.io/..."
                    className="min-w-0 flex-1 rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 font-mono text-[11px] text-[#F3EADB]"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#D4AF37]/50 bg-[#16261E] px-2.5 py-2 font-bold text-[#E8C468] hover:border-[#E55A2B]">
                    {uploadingImage ? <Loader2 size={12} className="animate-spin" /> : <Upload size={12} />}
                    <span>{uploadingImage ? '...' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploadingImage}
                      onChange={handleUploadOfferImage}
                      className="hidden"
                    />
                  </label>
                </div>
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
