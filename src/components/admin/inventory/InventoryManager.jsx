'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  Boxes,
  Plus,
  Minus,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Search,
  AlertCircle,
} from 'lucide-react';
import {
  adminFetchProducts,
  adminSaveProduct,
  PRODUCT_SECTION_OPTIONS,
  getProductDisplaySections,
} from '../../../lib/adminStore';
import { formatPrice, formatUsdApprox } from '../../../utils/formatPrice';
import PaginationControls from '../../common/PaginationControls';

const PAGE_SIZE = 25;

export default function InventoryManager() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all' | 'low' | 'out' | 'ok'
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState('');
  const [notice, setNotice] = useState(null);

  const notify = (text, type = 'success') => {
    setNotice({ text, type });
    setTimeout(() => setNotice(null), 2600);
  };

  useEffect(() => {
    adminFetchProducts()
      .then(setProducts)
      .catch((err) => notify(err?.message || 'Failed to load inventory.', 'error'))
      .finally(() => setLoading(false));
  }, []);

  const counts = useMemo(
    () => ({
      all: products.length,
      low: products.filter((p) => p.stock > 0 && p.stock <= 5).length,
      out: products.filter((p) => Number(p.stock) === 0).length,
      ok: products.filter((p) => p.stock > 5).length,
    }),
    [products]
  );

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (filter === 'low' && !(p.stock > 0 && p.stock <= 5)) return false;
      if (filter === 'out' && Number(p.stock) !== 0) return false;
      if (filter === 'ok' && !(p.stock > 5)) return false;
      if (!q) return true;
      return `${p.name} ${p.brand} ${p.category} ${p.shape} ${p.frameType || ''}`.toLowerCase().includes(q);
    });
  }, [products, filter, search]);

  useEffect(() => {
    setPage(1);
  }, [filter, search]);

  const paginatedVisible = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return visible.slice(start, start + PAGE_SIZE);
  }, [visible, page]);

  const adjustStock = async (product, nextQty) => {
    const qty = Math.max(0, Number(nextQty) || 0);
    setSavingId(product.id);
    try {
      const nextList = await adminSaveProduct({ ...product, stock: qty }, products);
      setProducts(nextList);
      notify(`${product.name} stock updated to ${qty} unit(s).`);
    } catch (err) {
      notify(err?.message || `Could not update stock for ${product.name}.`, 'error');
    } finally {
      setSavingId('');
    }
  };

  const toggleProductSection = async (product, sectionId) => {
    const current = getProductDisplaySections(product);
    const exists = current.includes(sectionId);
    const nextSections = exists
      ? current.filter((s) => s !== sectionId)
      : [...current, sectionId];

    setSavingId(product.id);
    try {
      const nextList = await adminSaveProduct(
        {
          ...product,
          displaySections: nextSections,
          isFeatured: nextSections.includes('featured-carousel'),
          isNewArrival: nextSections.includes('new-arrivals'),
        },
        products
      );
      setProducts(nextList);
      notify(`${product.name} display sections updated live!`);
    } catch (err) {
      notify(err?.message || `Could not update placement for ${product.name}.`, 'error');
    } finally {
      setSavingId('');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-luxury text-2xl font-semibold text-[#F3EADB] sm:text-3xl">
          Inventory &amp; Stock Control
        </h1>
        <p className="text-xs text-[#CFC4B2]">
          Monitor stock quantities, spot low-stock frames early, and restock SKUs in 1 click.
        </p>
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

      {/* Search Bar */}
      <div className="relative max-w-sm">
        <Search size={14} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-[#E8C468]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter SKUs by frame name, shape, rim style..."
          className="w-full rounded-full border border-[#3B5C4B] bg-[#1F352A] py-2.5 pr-4 pl-9 text-xs text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
        />
      </div>

      {/* Summary Filter Cards */}
      <div className="grid gap-3 sm:grid-cols-4">
        {[
          { id: 'all', label: 'All SKUs', count: counts.all, icon: Boxes, color: 'text-[#E8C468]' },
          { id: 'ok', label: 'In Stock (>5)', count: counts.ok, icon: CheckCircle2, color: 'text-[#A6D3BA]' },
          { id: 'low', label: 'Low Stock (1–5)', count: counts.low, icon: AlertTriangle, color: 'text-[#FF7F50]' },
          { id: 'out', label: 'Out of Stock (0)', count: counts.out, icon: XCircle, color: 'text-red-400' },
        ].map((card) => {
          const Icon = card.icon;
          const active = filter === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setFilter(card.id)}
              className={`rounded-2xl border p-4 text-left transition ${
                active
                  ? 'border-[#D4AF37] bg-[#2D493B] ring-1 ring-[#D4AF37]'
                  : 'border-[#355545] bg-[#1F352A] hover:border-[#D4AF37]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#CFC4B2]">{card.label}</span>
                <Icon size={16} className={card.color} />
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-[#F3EADB]">{card.count}</p>
            </button>
          );
        })}
      </div>

      {/* Stock List */}
      <div className="space-y-2.5">
        {loading ? (
          <div className="rounded-2xl border border-[#355545] bg-[#1F352A] p-8 text-center text-xs text-[#CFC4B2]">
            Loading inventory...
          </div>
        ) : visible.length === 0 ? (
          <div className="rounded-2xl border border-[#355545] bg-[#1F352A] p-8 text-center text-xs text-[#CFC4B2]">
            No items in this stock bucket.
          </div>
        ) : (
          paginatedVisible.map((p) => {
            const activeSections = getProductDisplaySections(p);
            return (
              <div
                key={p.id}
                className="space-y-3 rounded-2xl border border-[#355545] bg-[#1F352A] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-[#F3EADB]">{p.name}</p>
                    <p className="text-[11px] text-[#CFC4B2]">
                      {p.brand} · <span className="capitalize">{p.category}</span> · {p.shape} ·{' '}
                      {p.frameType || 'Full Rim'} · {formatPrice(p.price)}{' '}
                      <span className="text-[#A6D3BA]">(~{formatUsdApprox(p.price)})</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                        p.stock === 0
                          ? 'bg-red-950/70 text-red-300'
                          : p.stock <= 5
                            ? 'bg-[#E55A2B]/25 text-[#FF7F50]'
                            : 'bg-[#16261E] text-[#A6D3BA]'
                      }`}
                    >
                      {p.stock === 0 ? 'Out of Stock' : p.stock <= 5 ? 'Low Stock' : 'Healthy'}
                    </span>

                    <div className="inline-flex items-center gap-1 rounded-full border border-[#3B5C4B] bg-[#16261E] p-1">
                      <button
                        type="button"
                        disabled={savingId === p.id}
                        onClick={() => adjustStock(p, p.stock - 1)}
                        className="rounded-full p-1.5 text-[#CFC4B2] hover:bg-[#233D30] hover:text-white disabled:opacity-45"
                        aria-label="Decrease stock"
                      >
                        <Minus size={12} />
                      </button>
                      <input
                        type="number"
                        min={0}
                        disabled={savingId === p.id}
                        value={p.stock}
                        onChange={(e) => adjustStock(p, e.target.value)}
                        className="w-12 bg-transparent text-center font-mono text-xs font-bold text-[#F3EADB] focus:outline-none"
                      />
                      <button
                        type="button"
                        disabled={savingId === p.id}
                        onClick={() => adjustStock(p, p.stock + 1)}
                        className="rounded-full p-1.5 text-[#CFC4B2] hover:bg-[#233D30] hover:text-white disabled:opacity-45"
                        aria-label="Increase stock"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <button
                      type="button"
                      disabled={savingId === p.id}
                      onClick={() => adjustStock(p, p.stock + 10)}
                      className="rounded-full bg-[#2D493B] px-3 py-1.5 text-[11px] font-semibold text-[#E8C468] hover:bg-[#E55A2B] hover:text-white disabled:opacity-45"
                    >
                      {savingId === p.id ? 'Saving...' : '+10 Restock'}
                    </button>
                  </div>
                </div>

                {/* Quick Storefront Section Placement Toggles While Updating Stock */}
                <div className="flex flex-wrap items-center gap-1.5 border-t border-[#355545]/70 pt-2.5">
                  <span className="mr-1 font-luxury text-[10px] font-bold tracking-wider text-[#E8C468] uppercase">
                    Show In Sections:
                  </span>
                  {PRODUCT_SECTION_OPTIONS.map((sec) => {
                    const enabled = activeSections.includes(sec.id);
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        disabled={savingId === p.id}
                        onClick={() => toggleProductSection(p, sec.id)}
                        title={sec.label}
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition disabled:opacity-45 ${
                          enabled
                            ? 'bg-[#E55A2B] text-white shadow-xs'
                            : 'border border-[#3B5C4B] bg-[#16261E] text-[#9BB0A3] hover:border-[#D4AF37] hover:text-[#F3EADB]'
                        }`}
                      >
                        {enabled ? '✓ ' : '+ '}
                        {sec.short}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>

      <PaginationControls
        page={page}
        totalItems={visible.length}
        pageSize={PAGE_SIZE}
        onPageChange={setPage}
        itemLabel="SKUs"
      />
    </div>
  );
}
