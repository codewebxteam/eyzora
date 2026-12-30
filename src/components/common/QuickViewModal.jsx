'use client';

import { useState } from 'react';
import Link from 'next/link';
import { X, Check, Ruler, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice, formatUsdApprox } from '../../utils/formatPrice';
import EyewearVisual from './EyewearVisual';
import StarRating from './StarRating';
import Badge from './Badge';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, currency } = useStore();
  const [colorIdx, setColorIdx] = useState(0);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const activeColor = product.colors[colorIdx] || product.colors[0];

  const handleAdd = () => {
    addToCart({
      id: product.id,
      slug: product.slug,
      name: product.name,
      shape: product.shape,
      image: product.images?.[0] || '',
      colorName: activeColor.name,
      colorHex: activeColor.hex,
      lensTint: activeColor.lensTint,
      lensName: product.category === 'sunglasses' ? 'Polarized UV400' : 'Single Vision',
      unitPrice: product.price,
      quantity: 1,
    });
    setQuickViewProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D493B]/70 p-4 backdrop-blur-sm">
      <div className="relative grid w-full max-w-3xl overflow-hidden rounded-3xl border border-[#FF7F50]/40 bg-[#1F352A] shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#355545] bg-[#1F352A] text-[#F3EADB] transition hover:bg-[#264033]"
        >
          <X size={18} />
        </button>

        <div className="flex flex-col items-center justify-center bg-[#F3EADB] p-8">
          {product.images?.[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="h-56 w-full max-w-[280px] object-contain"
            />
          ) : (
            <EyewearVisual
              shape={product.shape}
              frameColor={activeColor.hex}
              lensTint={activeColor.lensTint}
              className="w-full max-w-[280px]"
            />
          )}
          <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#2D493B]">
            <Ruler size={14} className="text-[#FF7F50]" />
            <span>
              {product.dimensions.lensWidth} □ {product.dimensions.bridge} — {product.dimensions.temple} mm ({product.fit} Fit)
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="amber">{product.shape}</Badge>
              <span className="text-xs text-[#CFC4B2]">{product.weightGrams}g</span>
            </div>

            <h3 className="mt-2 font-display text-2xl font-semibold text-[#F3EADB]">{product.name}</h3>
            <p className="text-xs text-[#CFC4B2]">{product.subtitle}</p>

            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-[#F3EADB]">{formatPrice(product.price)}</span>
                {product.mrp && (
                  <span className="text-xs text-[#9BB0A3] line-through">{formatPrice(product.mrp)}</span>
                )}
                {currency !== 'USD' && (
                  <span className="text-[11px] font-semibold text-[#E8C468]">
                    ({formatUsdApprox(product.price)})
                  </span>
                )}
              </div>
              <StarRating rating={product.rating} count={product.reviewCount} />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#CFC4B2]">{product.description}</p>

            <div className="mt-4">
              <p className="text-xs font-semibold text-[#F3EADB]">
                Frame Color: <span className="font-normal text-[#CFC4B2]">{activeColor.name}</span>
              </p>
              <div className="mt-2 flex gap-2">
                {product.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColorIdx(idx)}
                    className={`h-6 w-6 rounded-full border transition ${
                      idx === colorIdx ? 'ring-2 ring-[#FF7F50] ring-offset-2' : 'border-black/15'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    aria-label={c.name}
                  />
                ))}
              </div>
            </div>

            <ul className="mt-4 space-y-1.5">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-xs text-[#F3EADB]">
                  <Check size={14} className="text-[#F3EADB]" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 rounded-full bg-[#E55A2B] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#FF7F50]"
            >
              Add to Optical Bag
            </button>
            <Link
              href={`/product/${product.slug}`}
              onClick={() => setQuickViewProduct(null)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#3B5C4B] px-5 py-3 text-xs font-semibold text-[#F3EADB] transition hover:bg-[#264033]"
            >
              Full Specs <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
