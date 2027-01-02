'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Layers,
  Plus,
  Pencil,
  Trash2,
  X,
  CheckCircle2,
  AlertCircle,
  Search,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';
import {
  adminFetchCategories,
  adminSaveCategory,
  adminDeleteCategory,
  adminFetchProducts,
  adminFetchMediaLibrary,
} from '../../../lib/adminStore';
import { SectionImageControl, adminInputClass } from '../website/SectionEditors';
import PaginationControls from '../../common/PaginationControls';

const CATEGORIES_PER_PAGE = 24;

const EMPTY_CATEGORY = {
  id: '',
  name: '',
  tagline: '',
  badge: 'Curated Drop',
  href: '',
  image: '/products/fl-eyewear.jpg',
  accentColor: '#2D493B',
  active: true,
  showOnHome: true,
  order: 5,
};

export default function CategoriesManager() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [mediaLib, setMediaLib] = useState({ items: {} });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState('');
  const [form, setForm] = useState(EMPTY_CATEGORY);
  const [confirmDeleteId, setConfirmDeleteId] = useState('');
  const [saving, setSaving] = useState(false);
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState(null);

  const notify = (text, type = 'success') => {
    setNotice({ text, type });
    setTimeout(() => setNotice(null), 3000);
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const [cats, prods, lib] = await Promise.all([
        adminFetchCategories(),
        adminFetchProducts(),
        adminFetchMediaLibrary(),
      ]);
      setCategories(cats);
      setProducts(prods);
      if (lib) setMediaLib(lib);
    } catch (err) {
      notify(err?.message || 'Failed to load categories.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const mediaItems = useMemo(
    () =>
      Object.values(mediaLib?.items || {}).filter((item) => item?.url?.startsWith('https://')),
    [mediaLib]
  );

  const skuCountByCategory = useMemo(() => {
    const map = {};
    products.forEach((p) => {
      const key = p.category || 'eyeglasses';
      map[key] = (map[key] || 0) + 1;
    });
    return map;
  }, [products]);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter((c) =>
      `${c.id} ${c.name} ${c.tagline} ${c.badge}`.toLowerCase().includes(q)
    );
  }, [categories, search]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  const paginatedCategories = useMemo(() => {
    const start = (page - 1) * CATEGORIES_PER_PAGE;
    return visible.slice(start, start + CATEGORIES_PER_PAGE);
  }, [visible, page]);

  const openAdd = () => {
    setEditingId('');
    setForm({ ...EMPTY_CATEGORY, order: categories.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditingId(cat.id);
    setForm({ ...EMPTY_CATEGORY, ...cat });
    setModalOpen(true);
  };

  const handleNameChange = (nextName) => {
    if (editingId) {
      setForm((prev) => ({ ...prev, name: nextName }));
      return;
    }
    const autoSlug = nextName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-|-$/g, '');
    setForm((prev) => ({
      ...prev,
      name: nextName,
      id: autoSlug,
      href: autoSlug ? `/shop?category=${autoSlug}` : '',
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const nextList = await adminSaveCategory(form, categories);
      setCategories(nextList);
      setModalOpen(false);
      notify(`Category "${form.name}" saved & synced live!`);
    } catch (err) {
      notify(err?.message || 'Could not save category.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleField = async (cat, field) => {
    try {
      const nextList = await adminSaveCategory({ ...cat, [field]: cat[field] === false }, categories);
      setCategories(nextList);
      notify(`${cat.name} updated.`);
    } catch (err) {
      notify(err?.message || `Could not update ${cat.name}.`, 'error');
    }
  };

  const handleDelete = async (cat) => {
    try {
      const nextList = await adminDeleteCategory(cat.id, categories);
      setCategories(nextList);
      setConfirmDeleteId('');
      notify(`Category "${cat.name}" removed.`);
    } catch (err) {
      notify(err?.message || `Could not delete ${cat.name}.`, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-luxury text-2xl font-semibold text-[#F3EADB] sm:text-3xl">
            Category Management
          </h1>
          <p className="text-xs text-[#CFC4B2]">
            Nayi eyewear categories create karein, images &amp; order set karein — Products, Shop filters aur Home Category directory mein live sync hota hai.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={loadData}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#1F352A] px-4 py-2 text-xs font-semibold text-[#E8C468] hover:border-[#D4AF37]"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Sync
          </button>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#FF7F50]"
          >
            <Plus size={15} /> Add New Category
          </button>
        </div>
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
          placeholder="Search category name, slug, badge..."
          className="w-full rounded-full border border-[#3B5C4B] bg-[#1F352A] py-2.5 pr-4 pl-9 text-xs text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
        />
      </div>

      {loading ? (
        <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-10 text-center text-xs text-[#CFC4B2]">
          Loading categories...
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {paginatedCategories.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-[#1F352A] shadow-lg"
            >
              <div>
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#355545] bg-[#16261E]">
                  {cat.image ? (
                    <img src={cat.image} alt={cat.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[#E8C468]">
                      <Layers size={28} />
                    </div>
                  )}
                  <span className="absolute top-3 left-3 rounded-full bg-[#16261E]/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#E8C468]">
                    #{cat.order || 1} · {cat.id}
                  </span>
                  <span className="absolute top-3 right-3 rounded-full bg-[#E55A2B] px-2.5 py-0.5 text-[10px] font-bold text-white">
                    {skuCountByCategory[cat.id] || 0} SKUs
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-display text-xl font-semibold text-[#F3EADB]">{cat.name}</h2>
                      <p className="mt-0.5 text-[11px] font-semibold text-[#E8C468]">{cat.badge}</p>
                    </div>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs text-[#CFC4B2]">{cat.tagline}</p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleField(cat, 'active')}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        cat.active !== false
                          ? 'bg-emerald-950/70 text-emerald-300'
                          : 'bg-[#16261E] text-[#9BB0A3]'
                      }`}
                    >
                      {cat.active !== false ? 'Active' : 'Hidden'}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleField(cat, 'showOnHome')}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        cat.showOnHome !== false
                          ? 'bg-[#D4AF37]/20 text-[#E8C468]'
                          : 'bg-[#16261E] text-[#9BB0A3]'
                      }`}
                    >
                      {cat.showOnHome !== false ? 'On Home ✓' : 'Shop Only'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#355545] px-5 py-3">
                <Link
                  href={cat.href || `/shop?category=${cat.id}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#A6D3BA] hover:text-[#E8C468]"
                >
                  <ExternalLink size={12} /> View Live
                </Link>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEdit(cat)}
                    className="rounded-lg border border-[#3B5C4B] bg-[#16261E] p-2 text-[#E8C468]"
                    aria-label={`Edit ${cat.name}`}
                  >
                    <Pencil size={13} />
                  </button>
                  {confirmDeleteId === cat.id ? (
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleDelete(cat)}
                        className="rounded-lg bg-red-600 px-2.5 py-1.5 text-[10px] font-bold text-white"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId('')}
                        className="rounded-lg border border-[#355545] px-2 py-1.5 text-[10px] text-[#CFC4B2]"
                      >
                        No
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(cat.id)}
                      className="rounded-lg border border-red-400/30 bg-[#16261E] p-2 text-red-300"
                      aria-label={`Delete ${cat.name}`}
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <PaginationControls
        page={page}
        totalItems={visible.length}
        pageSize={CATEGORIES_PER_PAGE}
        onPageChange={setPage}
        itemLabel="categories"
      />

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSave}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#D4AF37]/45 bg-[#1F352A] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#355545] pb-3">
              <h3 className="font-display text-2xl font-semibold text-[#F3EADB]">
                {editingId ? `Edit Category: ${form.name}` : 'Create New Category'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-[#CFC4B2]">
                <X size={16} />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Category Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="e.g. Reading Glasses"
                    className={adminInputClass}
                  />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Slug / ID *</label>
                  <input
                    type="text"
                    required
                    disabled={Boolean(editingId)}
                    value={form.id}
                    onChange={(e) => setForm({ ...form, id: e.target.value.toLowerCase() })}
                    placeholder="reading-glasses"
                    className={`${adminInputClass} font-mono disabled:opacity-60`}
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Badge Label</label>
                  <input
                    type="text"
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    placeholder="45+ Styles"
                    className={adminInputClass}
                  />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Display Order</label>
                  <input
                    type="number"
                    min={1}
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                    className={adminInputClass}
                  />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Target Link</label>
                  <input
                    type="text"
                    value={form.href}
                    onChange={(e) => setForm({ ...form, href: e.target.value })}
                    placeholder="/shop?category=..."
                    className={`${adminInputClass} font-mono text-[11px]`}
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-[#F3EADB]">Tagline / Subtitle</label>
                <input
                  type="text"
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  placeholder="Lightweight reading powers & progressive clarity"
                  className={adminInputClass}
                />
              </div>

              <SectionImageControl
                label="Category Image (ImageKit / Library / URL)"
                value={form.image}
                onChange={(url) => setForm({ ...form, image: url })}
                folder="/eyzora/categories"
                mediaItems={mediaItems}
              />

              <div className="flex flex-wrap gap-5 pt-2">
                <label className="flex items-center gap-2 text-[#F3EADB]">
                  <input
                    type="checkbox"
                    checked={form.active !== false}
                    onChange={(e) => setForm({ ...form, active: e.target.checked })}
                    className="accent-[#E55A2B]"
                  />
                  Active on Storefront
                </label>
                <label className="flex items-center gap-2 text-[#F3EADB]">
                  <input
                    type="checkbox"
                    checked={form.showOnHome !== false}
                    onChange={(e) => setForm({ ...form, showOnHome: e.target.checked })}
                    className="accent-[#E55A2B]"
                  />
                  Show in Home Directory (`04 Categories`)
                </label>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2 border-t border-[#355545] pt-4">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full border border-[#3B5C4B] px-5 py-2 text-xs text-[#CFC4B2]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-full bg-[#E55A2B] px-6 py-2 text-xs font-bold text-white hover:bg-[#FF7F50] disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Save Category'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
