'use client';

import { useState } from 'react';
import { ScanFace, Weight } from 'lucide-react';
import EyewearVisual from '../common/EyewearVisual';
import Badge from '../common/Badge';

const GALLERY_VIEWS = [
  { id: 'front', label: 'Front View' },
  { id: 'side', label: 'Side / Temple' },
  { id: 'case', label: 'Eyzora Case' },
];

export default function ProductGallery({ product, activeColor, onOpenTryOn }) {
  const [activeAngle, setActiveAngle] = useState('front');

  return (
    <div className="space-y-4">
      <div className="relative flex aspect-[4/3] items-center justify-center rounded-3xl border border-[#355545] bg-[#F3EADB] p-8 sm:p-12">
        <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2">
          {product.discountPercent && (
            <span className="rounded-full bg-[#E55A2B] px-3 py-1 text-[11px] font-bold text-white">
              {product.discountPercent}% OFF
            </span>
          )}
          {product.badge && <Badge variant="dark">{product.badge}</Badge>}
          <span className="inline-flex items-center gap-1 rounded-full bg-[#16261E] px-3 py-1 text-[11px] font-semibold text-[#F3EADB]">
            <Weight size={12} className="text-[#FF7F50]" /> {product.weightGrams}g
          </span>
        </div>

        <EyewearVisual
          shape={product.shape}
          frameColor={activeColor.hex}
          lensTint={activeColor.lensTint}
          angle={activeAngle}
          className="w-full max-w-[380px]"
        />

        <button
          type="button"
          onClick={onOpenTryOn}
          className="absolute right-5 bottom-5 inline-flex items-center gap-2 rounded-full border border-[#FF7F50]/60 bg-[#1F352A] px-4 py-2 text-xs font-semibold text-[#F3EADB] shadow-sm transition hover:bg-[#2D493B] hover:border-[#2D493B] hover:text-white"
        >
          <ScanFace size={15} /> Virtual Fit Preview
        </button>
      </div>

      {/* Multiple Product Photos Switcher */}
      <div className="grid grid-cols-3 gap-3">
        {GALLERY_VIEWS.map((view) => {
          const active = activeAngle === view.id;
          return (
            <button
              key={view.id}
              type="button"
              onClick={() => setActiveAngle(view.id)}
              className={`flex flex-col items-center rounded-2xl border p-3 transition ${
                active
                  ? 'border-[#FF7F50] bg-[#2D493B] ring-1 ring-[#FF7F50]'
                  : 'border-[#355545] bg-[#1F352A] hover:border-[#FF7F50]/50'
              }`}
            >
              <div className="h-14 w-24 rounded-xl bg-[#F3EADB] p-1">
                <EyewearVisual
                  shape={product.shape}
                  frameColor={activeColor.hex}
                  lensTint={activeColor.lensTint}
                  angle={view.id}
                  showShadow={false}
                />
              </div>
              <span className="mt-1 text-[11px] font-semibold text-[#F3EADB]">{view.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
