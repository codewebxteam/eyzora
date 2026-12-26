'use client';

import { useState } from 'react';
import { X, SlidersHorizontal } from 'lucide-react';
import EyewearVisual from '../common/EyewearVisual';

const FACE_TONES = [
  { name: 'Porcelain', bg: '#F4D8C4' },
  { name: 'Warm Sand', bg: '#E1B999' },
  { name: 'Golden Olive', bg: '#C6956F' },
  { name: 'Deep Umber', bg: '#8B5E42' },
];

export default function VirtualTryOnModal({ isOpen, onClose, product, activeColor }) {
  const [toneIdx, setToneIdx] = useState(1);
  const [scale, setScale] = useState(100);
  const [bridgeY, setBridgeY] = useState(0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#141619]/65 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl overflow-hidden rounded-3xl bg-[#1F352A] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#325040] px-6 py-4">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#141619]">Virtual Proportion Studio</h3>
            <p className="text-xs text-[#CFC4B2]">
              Preview {product.name} ({product.dimensions.totalWidth} mm width) across skin tones.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E7E1D5] hover:bg-[#F2EFE9]"
          >
            <X size={16} />
          </button>
        </div>

        {/* Simulated Face Canvas */}
        <div className="relative flex h-80 items-center justify-center bg-[#F4F0E8]">
          {/* Stylized Head Silhouette */}
          <svg viewBox="0 0 240 280" className="h-72 w-60" aria-hidden="true">
            <path
              d="M65 110 C65 45, 175 45, 175 110 C175 170, 152 225, 120 225 C88 225, 65 170, 65 110Z"
              fill={FACE_TONES[toneIdx].bg}
            />
            {/* Hairline */}
            <path d="M62 96 C66 36, 174 36, 178 96 C158 66, 82 66, 62 96Z" fill="#23201E" />
            {/* Eyes */}
            <circle cx="96" cy="122" r="4" fill="#1F1D1B" />
            <circle cx="144" cy="122" r="4" fill="#1F1D1B" />
            {/* Nose & Mouth */}
            <path d="M120 124 L117 150 L124 152" stroke="#9C7156" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M104 176 Q120 184 136 176" stroke="#9C6B5B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </svg>

          <div
            className="pointer-events-none absolute w-40 transition-transform duration-150"
            style={{ transform: `translateY(${bridgeY - 12}px) scale(${scale / 100})` }}
          >
            <EyewearVisual
              shape={product.shape}
              frameColor={activeColor.hex}
              lensTint={activeColor.lensTint}
              showShadow={false}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-4 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[#141619]">Skin Tone</span>
            <div className="flex gap-2">
              {FACE_TONES.map((tone, idx) => (
                <button
                  key={tone.name}
                  type="button"
                  onClick={() => setToneIdx(idx)}
                  title={tone.name}
                  className={`h-6 w-6 rounded-full border ${
                    idx === toneIdx ? 'ring-2 ring-[#141619] ring-offset-2' : 'border-black/15'
                  }`}
                  style={{ backgroundColor: tone.bg }}
                />
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="flex items-center justify-between text-xs text-[#CFC4B2]">
                <span className="inline-flex items-center gap-1 font-medium text-[#141619]">
                  <SlidersHorizontal size={12} /> Frame Scale
                </span>
                <span>{scale}%</span>
              </label>
              <input
                type="range"
                min="85"
                max="115"
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#141619]"
              />
            </div>

            <div>
              <label className="flex items-center justify-between text-xs text-[#CFC4B2]">
                <span className="font-medium text-[#141619]">Nose Bridge Height</span>
                <span>{bridgeY > 0 ? `+${bridgeY}` : bridgeY}px</span>
              </label>
              <input
                type="range"
                min="-12"
                max="12"
                value={bridgeY}
                onChange={(e) => setBridgeY(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#141619]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
