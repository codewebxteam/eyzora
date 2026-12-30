'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice, formatUsdApprox } from '../../utils/formatPrice';
import EyewearVisual from './EyewearVisual';
import Badge from './Badge';
import StarRating from './StarRating';

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart, setQuickViewProduct, currency } = useStore();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const isWishlisted = wishlist.includes(product.id);
  const outOfStock = product.stock === 0;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (outOfStock) return;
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
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#355545] bg-[#1F352A] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-xl">
      {/* Studio Photo Stage / Warm Cream Fallback */}
      <div
        className={`relative aspect-[4/3] overflow-hidden border-b border-[#D4AF37]/25 ${
          product.images?.[0] ? 'bg-white' : 'bg-[#F3EADB] p-6'
        }`}
      >
        <div className="absolute top-3.5 left-3.5 z-10 flex flex-wrap items-center gap-1.5">
          {product.discountPercent && (
            <span className="rounded-full bg-[#E55A2B] px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
              {product.discountPercent}% OFF
            </span>
          )}
          {product.badge && <Badge variant="dark">{product.badge}</Badge>}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3.5 right-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD4C0] bg-white text-[#2D493B] transition hover:scale-105 hover:border-[#FF7F50]"
        >
          <Heart size={15} className={isWishlisted ? 'fill-[#FF7F50] text-[#FF7F50]' : ''} />
        </button>

        <Link href={`/product/${product.slug}`} className="flex h-full w-full items-center justify-center">
          {product.images?.[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <EyewearVisual
              shape={product.shape}
              frameColor={activeColor.hex}
              lensTint={activeColor.lensTint}
              className="h-full w-full max-w-[240px] transition-transform duration-300 group-hover:scale-105"
            />
          )}
        </Link>

        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-center gap-2 opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#2D493B] bg-[#16261E] px-3.5 py-1.5 text-xs font-medium text-[#F3EADB] shadow-md transition hover:bg-[#E55A2B] hover:border-[#E55A2B] hover:text-white"
          >
            <Eye size={13} /> Quick View
          </button>
        </div>
      </div>

      {/* Dark Forest Details */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-luxury text-[10px] font-bold tracking-widest text-[#E8C468] uppercase">
              {product.brand} · {product.gender}
            </span>
            <StarRating rating={product.rating} count={product.reviewCount} size={12} />
          </div>

          <Link href={`/product/${product.slug}`} className="mt-1.5 block">
            <h3 className="text-base font-semibold text-[#F3EADB] transition group-hover:text-[#FF7F50]">
              {product.name}
            </h3>
          </Link>
          <p className="mt-0.5 text-xs text-[#CFC4B2]">
            {product.frameType} · {product.material}
          </p>

          <div className="mt-3 flex items-center gap-2">
            {product.colors.map((color, idx) => (
              <button
                key={color.name}
                type="button"
                title={color.name}
                onClick={() => setSelectedColorIdx(idx)}
                className={`h-4 w-4 rounded-full border transition ${
                  idx === selectedColorIdx
                    ? 'scale-110 ring-2 ring-[#FF7F50] ring-offset-2 ring-offset-[#1F352A]'
                    : 'border-white/30 hover:scale-105'
                }`}
                style={{ backgroundColor: color.hex }}
                aria-label={`Select ${color.name}`}
              />
            ))}
            <span className="ml-1 text-[11px] text-[#CFC4B2]">{activeColor.name}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#355545] pt-3.5">
          <div>
            <div className="flex flex-wrap items-baseline gap-1.5">
              <span className="text-base font-bold text-[#F3EADB]">{formatPrice(product.price)}</span>
              {product.mrp && (
                <span className="text-xs text-[#9BB0A3] line-through">{formatPrice(product.mrp)}</span>
              )}
              {currency !== 'USD' && (
                <span className="rounded bg-[#16261E] px-1.5 py-0.5 text-[10px] font-semibold text-[#E8C468]">
                  {formatUsdApprox(product.price)}
                </span>
              )}
            </div>
            <p className={`text-[10px] font-semibold ${outOfStock ? 'text-[#FF7F50]' : 'text-[#A6D3BA]'}`}>
              {outOfStock ? 'Out of Stock' : `In Stock (${product.stock})`}
            </p>
          </div>

          <button
            type="button"
            disabled={outOfStock}
            onClick={handleQuickAdd}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#FF7F50] disabled:cursor-not-allowed disabled:bg-[#2D493B] disabled:text-[#8CA094]"
          >
            <ShoppingBag size={13} /> {outOfStock ? 'Sold Out' : 'Add'}
          </button>
        </div>
      </div>
    </article>
  );
}
