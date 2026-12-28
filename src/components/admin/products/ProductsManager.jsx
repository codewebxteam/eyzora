'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Upload,
  Loader2,
  X,
  Star,
  RefreshCw,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Link2,
} from 'lucide-react';
import { adminFetchProducts, adminSaveProduct, adminDeleteProduct } from '../../../lib/adminStore';
import { uploadToImageKit } from '../../../lib/imagekit';
import { formatPrice } from '../../../utils/formatPrice';
import EyewearVisual from '../../common/EyewearVisual';

const EMPTY_FORM = {
  id: '',
  name: '',
  brand: 'Eyzora Atelier',
  subtitle: '',
  category: 'eyeglasses',
  frameType: 'Full Rim',
  shape: 'Square',
  material: 'Japanese Titanium',
  gender: 'Unisex',
  fit: 'Medium',
  price: 3490,
  mrp: 4490,
  stock: 15,
  weightGrams: 16,
  badge: 'New Arrival',
  isFeatured: true,
  isNewArrival: true,
  description: '',
  images: [],
  colorName: 'Royal Gold',
  colorHex: '#C9962B',
};

export default function ProductsManager() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusNotice, setStatusNotice] = useState(null);

  const notify = (text, type = 'success') => {
    setStatusNotice({ text, type });
    setTimeout(() => setStatusNotice(null), 3200);
  };

  const loadProducts = async () => {
    setLoading(true);
    try {
      const list = await adminFetchProducts();
      setProducts(list);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (!q) return true;
      return `${p.name} ${p.brand} ${p.shape} ${p.material} ${p.gender}`.toLowerCase().includes(q);
    });
  }, [products, search, categoryFilter]);

  const openAdd = () => {
    setForm(EMPTY_FORM);
    setImageUrlInput('');
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setForm({
      ...EMPTY_FORM,
      ...p,
      images: Array.isArray(p.images) ? p.images : [],
      colorName: p.colors?.[0]?.name || 'Royal Gold',
      colorHex: p.colors?.[0]?.hex || '#C9962B',
    });
    setImageUrlInput('');
    setModalOpen(true);
  };

  const handleUploadPhotos = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploading(true);
    try {
      const uploadedUrls = [];
      for (const file of files) {
        const res = await uploadToImageKit(file, '/eyzora/products');
        if (res?.url) uploadedUrls.push(res.url);
      }
      setForm((prev) => ({ ...prev, images: [...(prev.images || []), ...uploadedUrls] }));
      notify(`${uploadedUrls.length} product photo(s) uploaded!`);
    } catch (err) {
      notify(err?.message || 'ImageKit upload failed — you can also paste an image URL below.', 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAddImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    setForm((prev) => ({
      ...prev,
      images: [...(prev.images || []), trimmed],
    }));
    setImageUrlInput('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const price = Number(form.price) || 0;
      const mrp = Math.max(price, Number(form.mrp) || price);
      const discountPercent = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
      const slug =
        form.slug ||
        `${form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${Date.now().toString().slice(-4)}`;

      const nextColor = {
        name: form.colorName || 'Royal Gold',
        colorFamily: 'Gold',
        hex: form.colorHex || '#C9962B',
        lensTint: form.category === 'sunglasses' ? 'rgba(130, 80, 35, 0.68)' : 'rgba(218, 232, 240, 0.25)',
      };

      const existingColors = Array.isArray(form.colors) && form.colors.length > 0 ? form.colors : [nextColor];
      const mergedColors = [nextColor, ...existingColors.slice(1)];

      const payload = {
        id: form.id || `eyz-${Date.now()}`,
        slug,
        name: form.name,
        brand: form.brand,
        subtitle: form.subtitle || `${form.material} · ${form.frameType}`,
        category: form.category,
        frameType: form.frameType,
        shape: form.shape,
        material: form.material,
        gender: form.gender,
        fit: form.fit,
        price,
        mrp,
        discountPercent,
        stock: Math.max(0, Number(form.stock) || 0),
        rating: form.rating || 4.8,
        reviewCount: form.reviewCount || 12,
        badge: form.badge,
        isFeatured: Boolean(form.isFeatured),
        isNewArrival: Boolean(form.isNewArrival),
        supportedLensTypes: form.supportedLensTypes || ['Single Vision', 'Blue Cut', 'Anti-Glare HD'],
        weightGrams: Number(form.weightGrams) || 16,
        dimensions: form.dimensions || { lensWidth: 50, bridge: 19, temple: 145, totalWidth: 138 },
        colors: mergedColors,
        images: form.images || [],
        description: form.description || 'Crafted for everyday optical clarity.',
        highlights: form.highlights || ['1.60 thin index ready', 'Spring hinges', '1-year lens warranty'],
      };

      const nextList = await adminSaveProduct(payload, products);
      setProducts(nextList);
      setModalOpen(false);
      notify(`"${payload.name}" saved & synced live to Storefront!`);
    } finally {
      setSaving(false);
    }
  };

  const toggleFeatured = async (p) => {
    const nextList = await adminSaveProduct({ ...p, isFeatured: !p.isFeatured }, products);
    setProducts(nextList);
    notify(`${p.name} ${!p.isFeatured ? 'added to' : 'removed from'} Featured.`);
  };

  const handleDelete = async (product) => {
    const nextList = await adminDeleteProduct(product.id, products);
    setProducts(nextList);
    notify(`"${product.name}" deleted & removed from Storefront.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-luxury text-2xl font-semibold text-[#F3EADB] sm:text-3xl">
            Product Management
          </h1>
          <p className="text-xs text-[#CFC4B2]">
            Upload eyewear frames, photos (ImageKit / URL), pricing &amp; stock — synced live with Shop &amp; Home.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={loadProducts}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#1F352A] px-4 py-2.5 text-xs font-semibold text-[#E8C468] hover:border-[#D4AF37]"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Sync Catalog
          </button>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#FF7F50]"
          >
            <Plus size={15} /> Add New Frame
          </button>
        </div>
      </div>

      {statusNotice && (
        <div
          className={`flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-semibold ${
            statusNotice.type === 'error'
              ? 'border-red-400/50 bg-red-950/60 text-red-200'
              : 'border-[#D4AF37]/50 bg-[#2D493B] text-[#E8C468]'
          }`}
        >
          {statusNotice.type === 'error' ? <AlertCircle size={15} /> : <CheckCircle2 size={15} />}
          <span>{statusNotice.text}</span>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#355545] bg-[#1F352A] p-4">
        <div className="relative w-full sm:w-72">
          <Search size={14} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-[#E8C468]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search frames, brand, shape..."
            className="w-full rounded-full border border-[#3B5C4B] bg-[#16261E] py-2 pr-4 pl-9 text-xs text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['all', 'eyeglasses', 'sunglasses', 'blue-light'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                categoryFilter === cat
                  ? 'bg-[#E8C468] text-[#16261E]'
                  : 'bg-[#16261E] text-[#CFC4B2] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-3xl border border-[#355545] bg-[#1F352A]">
        <table className="w-full min-w-[780px] text-left text-xs">
          <thead className="border-b border-[#355545] bg-[#16261E] text-[11px] font-bold tracking-wider text-[#E8C468] uppercase">
            <tr>
              <th className="px-5 py-3.5">Frame ({filtered.length})</th>
              <th className="px-4 py-3.5">Category / Fit</th>
              <th className="px-4 py-3.5">Price / MRP</th>
              <th className="px-4 py-3.5">Stock</th>
              <th className="px-4 py-3.5">Storefront Flags</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#355545]/60">
            {loading ? (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-[#CFC4B2]">
                  Loading products...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-[#CFC4B2]">
                  No frames match your search.
                </td>
              </tr>
            ) : (
              filtered.map((p) => (
                <tr key={p.id} className="hover:bg-[#16261E]/40">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F3EADB] p-1">
                        {p.images?.[0] ? (
                          <img src={p.images[0]} alt={p.name} className="h-full w-full rounded-lg object-contain" />
                        ) : (
                          <EyewearVisual
                            shape={p.shape}
                            frameColor={p.colors?.[0]?.hex || '#16261E'}
                            showShadow={false}
                          />
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-[#F3EADB]">{p.name}</p>
                        <p className="text-[11px] text-[#CFC4B2]">
                          {p.brand} · {p.shape}
                          {p.images?.length > 0 ? ` · ${p.images.length} photo(s)` : ''}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="capitalize text-[#F3EADB]">{p.category}</span>
                    <p className="text-[11px] text-[#CFC4B2]">
                      {p.gender} · {p.fit}
                    </p>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="font-bold text-[#E8C468]">{formatPrice(p.price)}</span>
                    <p className="text-[11px] text-[#9BB0A3]">
                      MRP {formatPrice(p.mrp)} ({p.discountPercent || 0}% off)
                    </p>
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        p.stock === 0
                          ? 'bg-red-950/70 text-red-300'
                          : p.stock <= 5
                            ? 'bg-[#E55A2B]/25 text-[#FF7F50]'
                            : 'bg-[#16261E] text-[#A6D3BA]'
                      }`}
                    >
                      {p.stock} units
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleFeatured(p)}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition ${
                          p.isFeatured
                            ? 'bg-[#D4AF37]/25 text-[#E8C468]'
                            : 'border border-[#355545] bg-[#16261E] text-[#9BB0A3] hover:text-white'
                        }`}
                      >
                        <Star size={9} className={p.isFeatured ? 'fill-[#E8C468]' : ''} />{' '}
                        {p.isFeatured ? 'Featured' : 'Set Featured'}
                      </button>
                      {p.isNewArrival && (
                        <span className="rounded-full bg-[#16261E] px-2 py-0.5 text-[10px] text-[#CFC4B2]">
                          New
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex gap-1.5">
                      <Link
                        href={`/product/${p.slug}`}
                        target="_blank"
                        aria-label={`View ${p.name} on storefront`}
                        className="rounded-lg border border-[#3B5C4B] bg-[#16261E] p-2 text-[#A6D3BA] hover:border-[#D4AF37]"
                      >
                        <ExternalLink size={13} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="rounded-lg border border-[#3B5C4B] bg-[#16261E] p-2 text-[#E8C468] hover:border-[#D4AF37]"
                        aria-label={`Edit ${p.name}`}
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(p)}
                        className="rounded-lg border border-red-400/30 bg-[#16261E] p-2 text-red-300 hover:bg-red-950/50"
                        aria-label={`Delete ${p.name}`}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSave}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#D4AF37]/45 bg-[#1F352A] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#355545] pb-4">
              <h2 className="font-display text-2xl font-semibold text-[#F3EADB]">
                {form.id ? 'Edit Eyewear Product' : 'Add New Eyewear Product'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full border border-[#355545] p-1.5 text-[#CFC4B2]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-5 grid gap-4 text-xs sm:grid-cols-2">
              <div>
                <label className="font-semibold text-[#F3EADB]">Product Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Brand</label>
                <input
                  type="text"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
                >
                  <option value="eyeglasses">Eyeglasses</option>
                  <option value="sunglasses">Sunglasses</option>
                  <option value="blue-light">Blue-Cut</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Gender</label>
                <select
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
                >
                  <option>Unisex</option>
                  <option>Men</option>
                  <option>Women</option>
                  <option>Kids</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Shape</label>
                <select
                  value={form.shape}
                  onChange={(e) => setForm({ ...form, shape: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
                >
                  <option>Square</option>
                  <option>Round</option>
                  <option>Rectangle</option>
                  <option>Aviator</option>
                  <option>Cat-Eye</option>
                  <option>Geometric</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Fit / Size</label>
                <select
                  value={form.fit}
                  onChange={(e) => setForm({ ...form, fit: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
                >
                  <option>Narrow</option>
                  <option>Medium</option>
                  <option>Wide</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Selling Price (₹) *</label>
                <input
                  type="number"
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">MRP (₹) *</label>
                <input
                  type="number"
                  required
                  value={form.mrp}
                  onChange={(e) => setForm({ ...form, mrp: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Stock Quantity *</label>
                <input
                  type="number"
                  required
                  min={0}
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Material</label>
                <input
                  type="text"
                  value={form.material}
                  onChange={(e) => setForm({ ...form, material: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Primary Color Name</label>
                <input
                  type="text"
                  value={form.colorName}
                  onChange={(e) => setForm({ ...form, colorName: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Frame Color Hex</label>
                <div className="mt-1 flex items-center gap-2">
                  <input
                    type="color"
                    value={form.colorHex || '#C9962B'}
                    onChange={(e) => setForm({ ...form, colorHex: e.target.value })}
                    className="h-9 w-11 cursor-pointer rounded-lg border border-[#3B5C4B] bg-[#16261E] p-0.5"
                  />
                  <input
                    type="text"
                    value={form.colorHex}
                    onChange={(e) => setForm({ ...form, colorHex: e.target.value })}
                    className="flex-1 rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 font-mono text-[#F3EADB]"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="font-semibold text-[#F3EADB]">
                  Product Photos (Upload via ImageKit or Paste URL)
                </label>
                <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#D4AF37]/50 bg-[#16261E] px-4 py-3 font-semibold text-[#E8C468] hover:border-[#E55A2B]">
                  {uploading ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
                  <span>{uploading ? 'Uploading photos to ImageKit...' : 'Upload Product Photos (Multi-Angle)'}</span>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    disabled={uploading}
                    onChange={handleUploadPhotos}
                    className="hidden"
                  />
                </label>

                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={imageUrlInput}
                    onChange={(e) => setImageUrlInput(e.target.value)}
                    placeholder="Or paste image URL (https://ik.imagekit.io/... or /home-images/...)"
                    className="flex-1 rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
                  />
                  <button
                    type="button"
                    onClick={handleAddImageUrl}
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#D4AF37]/45 bg-[#16261E] px-3.5 py-2 font-semibold text-[#E8C468] hover:border-[#E55A2B]"
                  >
                    <Link2 size={13} /> Add URL
                  </button>
                </div>

                {form.images?.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {form.images.map((url, idx) => (
                      <div key={`${url}-${idx}`} className="relative h-14 w-14 overflow-hidden rounded-lg border border-[#D4AF37]/40 bg-[#F3EADB]">
                        <img src={url} alt={`Product ${idx + 1}`} className="h-full w-full object-contain p-0.5" />
                        <button
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              images: prev.images.filter((_, i) => i !== idx),
                            }))
                          }
                          className="absolute top-0.5 right-0.5 rounded-full bg-black/75 p-0.5 text-white"
                        >
                          <X size={10} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="font-semibold text-[#F3EADB]">Description</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
                />
              </div>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                  className="accent-[#E55A2B]"
                />
                Show in Featured Products
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.isNewArrival}
                  onChange={(e) => setForm({ ...form, isNewArrival: e.target.checked })}
                  className="accent-[#E55A2B]"
                />
                Mark as New Arrival
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-2.5 border-t border-[#355545] pt-4">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full border border-[#3B5C4B] px-5 py-2 text-xs font-semibold text-[#CFC4B2]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving || uploading}
                className="rounded-full bg-[#E55A2B] px-6 py-2 text-xs font-bold text-white hover:bg-[#FF7F50] disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Save & Sync Product'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
