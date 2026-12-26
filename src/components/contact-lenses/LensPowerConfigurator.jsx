'use client';

import { useState } from 'react';
import { ShoppingBag, Eye } from 'lucide-react';
import { formatPrice } from '../../utils/formatPrice';
import { useStore } from '../../context/StoreContext';

export default function LensPowerConfigurator({ product }) {
  const { addToCart } = useStore();
  const [rightPower, setRightPower] = useState(product.powers[2] || '-1.25');
  const [leftPower, setLeftPower] = useState(product.powers[2] || '-1.25');
  const [boxes, setBoxes] = useState(2);

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart({
      id: product.id,
      slug: product.slug,
      name: product.name,
      shape: 'contact',
      colorName: product.packSize,
      colorHex: '#2D493B',
      lensName: product.wearType,
      power: `OD ${rightPower} / OS ${leftPower}`,
      unitPrice: product.price,
      quantity: boxes,
    });
  };

  return (
    <form onSubmit={handleAdd} className="rounded-3xl border border-[#355545] bg-[#1F352A] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#325040] pb-4">
        <div className="flex items-center gap-2">
          <Eye size={18} className="text-[#F3EADB]" />
          <h2 className="font-display text-2xl font-semibold text-[#F3EADB]">Select Your Contact Lens Power</h2>
        </div>
        <span className="text-xs font-medium text-[#CFC4B2]">
          Base Curve: {product.baseCurve} · Diameter: {product.diameter}
        </span>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="od-power" className="block text-xs font-semibold text-[#F3EADB] uppercase">
            Right Eye (OD) SPH
          </label>
          <select
            id="od-power"
            value={rightPower}
            onChange={(e) => setRightPower(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-3 text-sm font-semibold text-[#F3EADB]"
          >
            {product.powers.map((pwr) => (
              <option key={`od-${pwr}`} value={pwr}>
                {pwr} D
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="os-power" className="block text-xs font-semibold text-[#F3EADB] uppercase">
            Left Eye (OS) SPH
          </label>
          <select
            id="os-power"
            value={leftPower}
            onChange={(e) => setLeftPower(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-3 text-sm font-semibold text-[#F3EADB]"
          >
            {product.powers.map((pwr) => (
              <option key={`os-${pwr}`} value={pwr}>
                {pwr} D
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="box-count" className="block text-xs font-semibold text-[#F3EADB] uppercase">
            Total Boxes
          </label>
          <select
            id="box-count"
            value={boxes}
            onChange={(e) => setBoxes(Number(e.target.value))}
            className="mt-2 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-3 text-sm font-semibold text-[#F3EADB]"
          >
            {[1, 2, 4, 6].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'Box' : 'Boxes'} ({formatPrice(product.price * n)})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#325040] pt-5">
        <p className="text-xs text-[#CFC4B2]">
          Tip: Contact lens power often differs slightly from spectacle prescription. Need a trial? Book an exam!
        </p>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-[#2D493B] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#21372C]"
        >
          <ShoppingBag size={16} /> Add {boxes} {boxes === 1 ? 'Box' : 'Boxes'} — {formatPrice(product.price * boxes)}
        </button>
      </div>
    </form>
  );
}
