'use client';

import { RotateCcw } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const GENDERS = ['all', 'Men', 'Women', 'Kids'];
const FRAME_TYPES = ['all', 'Full Rim', 'Half Rim', 'Rimless'];
const SHAPES = ['all', 'Round', 'Square', 'Rectangle', 'Aviator', 'Cat-Eye', 'Geometric'];
const BRANDS = ['all', 'Eyzora Atelier', 'Eyzora Studio', 'Eyzora Pro', 'Eyzora Sun', 'Eyzora Kids'];
const COLORS = [
  { id: 'all', label: 'All', hex: null },
  { id: 'Gold', label: 'Gold', hex: '#FF7F50' },
  { id: 'Black', label: 'Black', hex: '#161A20' },
  { id: 'Blue', label: 'Blue', hex: '#2D493B' },
  { id: 'Tortoise', label: 'Tortoise', hex: '#6B4226' },
];
const MATERIALS = ['all', 'Japanese Titanium', 'Italian Acetate', 'Bio-Acetate', 'Stainless Steel', 'TR90 & Titanium'];
const LENS_TYPES = ['all', 'Single Vision', 'Blue Cut', 'Anti-Glare HD', 'Photochromic + Progressive'];

export default function FilterSidebar({ filters, onChange, onReset }) {
  const { categories: liveCategories } = useStore();
  const dynamicCats = [
    { id: 'all', label: 'All' },
    ...(liveCategories || []).map((c) => ({ id: c.id, label: c.name })),
  ];

  return (
    <aside className="space-y-5 rounded-3xl border border-[#355545] bg-[#1F352A] p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-[#325040] pb-3.5">
        <h2 className="text-xs font-bold tracking-wider text-[#F3EADB] uppercase">Filter Eyewear</h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#F3EADB] hover:underline"
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {/* Wearer: Men / Women / Kids */}
      <div>
        <p className="mb-2 text-[11px] font-bold text-[#F3EADB] uppercase">Men / Women / Kids</p>
        <div className="grid grid-cols-2 gap-1.5">
          {GENDERS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => onChange('gender', g)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                filters.gender.toLowerCase() === g.toLowerCase()
                  ? 'bg-[#2D493B] text-white'
                  : 'bg-[#264033] text-[#CFC4B2] hover:text-[#F3EADB]'
              }`}
            >
              {g === 'all' ? 'All' : g}
            </button>
          ))}
        </div>
      </div>

      {/* Category */}
      <div>
        <p className="mb-2 text-[11px] font-bold text-[#F3EADB] uppercase">Category</p>
        <div className="flex flex-wrap gap-1.5">
          {dynamicCats.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onChange('category', c.id)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                filters.category === c.id
                  ? 'bg-[#2D493B] text-white'
                  : 'bg-[#264033] text-[#CFC4B2] hover:text-[#F3EADB]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Frame Type */}
      <div>
        <p className="mb-2 text-[11px] font-bold text-[#F3EADB] uppercase">Frame Type</p>
        <div className="flex flex-wrap gap-1.5">
          {FRAME_TYPES.map((ft) => (
            <button
              key={ft}
              type="button"
              onClick={() => onChange('frameType', ft)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                filters.frameType.toLowerCase() === ft.toLowerCase()
                  ? 'bg-[#2D493B] text-white'
                  : 'bg-[#264033] text-[#CFC4B2] hover:text-[#F3EADB]'
              }`}
            >
              {ft === 'all' ? 'All Types' : ft}
            </button>
          ))}
        </div>
      </div>

      {/* Shape */}
      <div>
        <p className="mb-2 text-[11px] font-bold text-[#F3EADB] uppercase">Shape</p>
        <div className="flex flex-wrap gap-1.5">
          {SHAPES.map((shape) => (
            <button
              key={shape}
              type="button"
              onClick={() => onChange('shape', shape)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                filters.shape.toLowerCase() === shape.toLowerCase()
                  ? 'bg-[#FF7F50] text-white font-bold'
                  : 'bg-[#264033] text-[#CFC4B2] hover:text-[#F3EADB]'
              }`}
            >
              {shape === 'all' ? 'All Shapes' : shape}
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <p className="mb-2 text-[11px] font-bold text-[#F3EADB] uppercase">Frame Color</p>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => onChange('color', col.id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                filters.color.toLowerCase() === col.id.toLowerCase()
                  ? 'border-[#2D493B] bg-[#264033] text-[#F3EADB] font-semibold'
                  : 'border-[#355545] bg-[#16261E] text-[#CFC4B2]'
              }`}
            >
              {col.hex && <span className="h-3 w-3 rounded-full" style={{ backgroundColor: col.hex }} />}
              {col.label}
            </button>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <label htmlFor="brand-select" className="mb-1.5 block text-[11px] font-bold text-[#F3EADB] uppercase">
          Brand
        </label>
        <select
          id="brand-select"
          value={filters.brand}
          onChange={(e) => onChange('brand', e.target.value)}
          className="w-full rounded-xl border border-[#355545] bg-[#16261E] px-3 py-2 text-xs font-medium text-[#F3EADB] focus:outline-none"
        >
          {BRANDS.map((b) => (
            <option key={b} value={b}>
              {b === 'all' ? 'All Brands' : b}
            </option>
          ))}
        </select>
      </div>

      {/* Material */}
      <div>
        <label htmlFor="material-select" className="mb-1.5 block text-[11px] font-bold text-[#F3EADB] uppercase">
          Material
        </label>
        <select
          id="material-select"
          value={filters.material}
          onChange={(e) => onChange('material', e.target.value)}
          className="w-full rounded-xl border border-[#355545] bg-[#16261E] px-3 py-2 text-xs font-medium text-[#F3EADB] focus:outline-none"
        >
          {MATERIALS.map((mat) => (
            <option key={mat} value={mat}>
              {mat === 'all' ? 'All Materials' : mat}
            </option>
          ))}
        </select>
      </div>

      {/* Lens Type */}
      <div>
        <label htmlFor="lens-select" className="mb-1.5 block text-[11px] font-bold text-[#F3EADB] uppercase">
          Supported Lens Type
        </label>
        <select
          id="lens-select"
          value={filters.lensType}
          onChange={(e) => onChange('lensType', e.target.value)}
          className="w-full rounded-xl border border-[#355545] bg-[#16261E] px-3 py-2 text-xs font-medium text-[#F3EADB] focus:outline-none"
        >
          {LENS_TYPES.map((lt) => (
            <option key={lt} value={lt}>
              {lt === 'all' ? 'All Lens Types' : lt}
            </option>
          ))}
        </select>
      </div>

      {/* Max Price */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-[11px] font-bold text-[#F3EADB] uppercase">Max Price</span>
          <span className="text-xs font-bold text-[#F3EADB]">₹{Number(filters.maxPrice).toLocaleString('en-IN')}</span>
        </div>
        <input
          type="range"
          min="1900"
          max="6500"
          step="200"
          value={filters.maxPrice}
          onChange={(e) => onChange('maxPrice', Number(e.target.value))}
          className="w-full accent-[#2D493B]"
        />
      </div>
    </aside>
  );
}
