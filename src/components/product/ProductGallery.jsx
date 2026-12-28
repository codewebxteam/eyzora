'use client';

import { useState, useEffect } from 'react';
import { ScanFace, Weight } from 'lucide-react';
import EyewearVisual from '../common/EyewearVisual';
import Badge from '../common/Badge';

const GALLERY_VIEWS = [
  { id: 'front', label: 'Front View' },
  { id: 'side', label: 'Side / Temple' },
  { id: 'case', label: 'Eyzora Case' },
];

export default function ProductGallery({ product, activeColor, onOpenTryOn }) {
  const uploadedImages = Array.isArray(product?.images) ? product.images.filter(Boolean) : [];
  const hasUploadedPhotos = uploadedImages.length > 0;
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [activeAngle, setActiveAngle] = useState('front');

  useEffect(() => {
    setActivePhotoIdx(0);
    setActiveAngle('front');
  }, [product?.id]);

  return (
    <div className="space-y-4">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl border border-[#355545] bg-[#F3EADB] p-6 sm:p-10">
        <div className="absolute top-5 left-5 z-10 flex flex-wrap items-center gap-2">
          {product.discountPercent > 0 && (
            <span className="rounded-full bg-[#E55A2B] px-3 py-1 text-[11px] font-bold text-white">
              {product.discountPercent}% OFF
            </span>
          )}
          {product.badge && <Badge variant="dark">{product.badge}</Badge>}
          <span className="inline-flex items-center gap-1 rounded-full bg-[#16261E] px-3 py-1 text-[11px] font-semibold text-[#F3EADB]">
            <Weight size={12} className="text-[#FF7F50]" /> {product.weightGrams}g
          </span>
        </div>

        {hasUploadedPhotos ? (
          <img
            src={uploadedImages[activePhotoIdx] || uploadedImages[0]}
            alt={product.name}
            className="h-full w-full object-contain transition-transform duration-300"
          />
        ) : (
          <EyewearVisual
            shape={product.shape}
            frameColor={activeColor.hex}
            lensTint={activeColor.lensTint}
            angle={activeAngle}
            className="w-full max-w-[380px]"
          />
        )}

        <button
          type="button"
          onClick={onOpenTryOn}
          className="absolute right-5 bottom-5 z-10 inline-flex items-center gap-2 rounded-full border border-[#FF7F50]/60 bg-[#1F352A] px-4 py-2 text-xs font-semibold text-[#F3EADB] shadow-sm transition hover:border-[#2D493B] hover:bg-[#2D493B] hover:text-white"
        >
          <ScanFace size={15} /> Virtual Fit Preview
        </button>
      </div>

      {/* Multiple Product Photos Switcher */}
      {hasUploadedPhotos ? (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {uploadedImages.map((url, idx) => {
            const active = activePhotoIdx === idx;
            return (
              <button
                key={`${url}-${idx}`}
                type="button"
                onClick={() => setActivePhotoIdx(idx)}
                className={`flex flex-col items-center rounded-2xl border p-2 transition ${
                  active
                    ? 'border-[#FF7F50] bg-[#2D493B] ring-1 ring-[#FF7F50]'
                    : 'border-[#355545] bg-[#1F352A] hover:border-[#FF7F50]/50'
                }`}
              >
                <div className="h-14 w-full overflow-hidden rounded-xl bg-[#F3EADB] p-1">
                  <img src={url} alt={`${product.name} ${idx + 1}`} className="h-full w-full object-contain" />
                </div>
                <span className="mt-1 text-[10px] font-semibold text-[#F3EADB]">Photo {idx + 1}</span>
              </button>
            );
          })}
        </div>
      ) : (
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
      )}
    </div>
  );
}
