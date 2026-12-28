'use client';

import { useState, useEffect, useMemo } from 'react';
import { Boxes, Plus, Minus, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';
import { adminFetchProducts, adminSaveProduct } from '../../../lib/adminStore';

export default function InventoryManager() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all' | 'low' | 'out' | 'ok'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminFetchProducts()
      .then(setProducts)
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
    if (filter === 'low') return products.filter((p) => p.stock > 0 && p.stock <= 5);
    if (filter === 'out') return products.filter((p) => Number(p.stock) === 0);
    if (filter === 'ok') return products.filter((p) => p.stock > 5);
    return products;
  }, [products, filter]);

  const adjustStock = async (product, nextQty) => {
    const qty = Math.max(0, Number(nextQty) || 0);
    const nextList = await adminSaveProduct({ ...product, stock: qty }, products);
    setProducts(nextList);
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
          visible.map((p) => (
            <div
              key={p.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#355545] bg-[#1F352A] p-4"
            >
              <div>
                <p className="text-sm font-bold text-[#F3EADB]">{p.name}</p>
                <p className="text-[11px] text-[#CFC4B2]">
                  {p.brand} · <span className="capitalize">{p.category}</span> · {p.shape}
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
                    onClick={() => adjustStock(p, p.stock - 1)}
                    className="rounded-full p-1.5 text-[#CFC4B2] hover:bg-[#233D30] hover:text-white"
                    aria-label="Decrease stock"
                  >
                    <Minus size={12} />
                  </button>
                  <input
                    type="number"
                    min={0}
                    value={p.stock}
                    onChange={(e) => adjustStock(p, e.target.value)}
                    className="w-12 bg-transparent text-center font-mono text-xs font-bold text-[#F3EADB] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => adjustStock(p, p.stock + 1)}
                    className="rounded-full p-1.5 text-[#CFC4B2] hover:bg-[#233D30] hover:text-white"
                    aria-label="Increase stock"
                  >
                    <Plus size={12} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => adjustStock(p, p.stock + 10)}
                  className="rounded-full bg-[#2D493B] px-3 py-1.5 text-[11px] font-semibold text-[#E8C468] hover:bg-[#E55A2B] hover:text-white"
                >
                  +10 Restock
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
