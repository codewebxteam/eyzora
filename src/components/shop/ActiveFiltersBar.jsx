'use client';

import { X } from 'lucide-react';

export default function ActiveFiltersBar({ filters, onRemove, onReset }) {
  const chips = [];
  if (filters.gender !== 'all') chips.push({ key: 'gender', label: `For: ${filters.gender}` });
  if (filters.category !== 'all') chips.push({ key: 'category', label: `Category: ${filters.category}` });
  if (filters.frameType !== 'all') chips.push({ key: 'frameType', label: `Rim: ${filters.frameType}` });
  if (filters.shape !== 'all') chips.push({ key: 'shape', label: `Shape: ${filters.shape}` });
  if (filters.color !== 'all') chips.push({ key: 'color', label: `Color: ${filters.color}` });
  if (filters.brand !== 'all') chips.push({ key: 'brand', label: `Brand: ${filters.brand}` });
  if (filters.material !== 'all') chips.push({ key: 'material', label: `Material: ${filters.material}` });
  if (filters.lensType !== 'all') chips.push({ key: 'lensType', label: `Lens: ${filters.lensType}` });
  if (filters.search) chips.push({ key: 'search', label: `Search: "${filters.search}"` });
  if (filters.maxPrice < 6500) chips.push({ key: 'maxPrice', label: `Under ₹${filters.maxPrice}` });

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={() => onRemove(chip.key)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD8CA] bg-[#1F352A] px-3 py-1 text-xs font-medium text-[#F3EADB] hover:border-[#2D493B]"
        >
          {chip.label} <X size={12} className="text-[#FF7F50]" />
        </button>
      ))}
      <button
        type="button"
        onClick={onReset}
        className="text-xs font-semibold text-[#F3EADB] underline-offset-4 hover:underline"
      >
        Clear all
      </button>
    </div>
  );
}
