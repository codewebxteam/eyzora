'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Heart, ShoppingBag, Sliders, Zap, MapPin, CheckCircle2, AlertCircle, LogIn } from 'lucide-react';
import { formatPrice, formatUsdApprox } from '../../utils/formatPrice';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import StarRating from '../common/StarRating';
import Badge from '../common/Badge';

export default function ProductInfoPanel({
  product,
  activeColorIdx,
  onSelectColor,
  selectedLens,
  rxSummary,
  onOpenLensModal,
  onAddToCart,
  onBuyNow,
  isWishlisted,
  onToggleWishlist,
}) {
  const { isAuthenticated } = useAuth();
  const { currency } = useStore();
  const [pincode, setPincode] = useState('400050');
  const [pincodeStatus, setPincodeStatus] = useState({
    checked: true,
    deliverable: true,
    message: 'India COD (2–4 days) & Worldwide Express (5–7 days) available',
  });

  const activeColor = product.colors[activeColorIdx] || product.colors[0];
  const totalUnitPrice = product.price + (selectedLens?.priceDelta || 0);
  const outOfStock = product.stock === 0;

  const handleCheckPincode = (e) => {
    e.preventDefault();
    const clean = pincode.trim();
    const isIndiaPin = /^\d{6}$/.test(clean);
    const isGlobalPostal = /^[A-Za-z0-9][A-Za-z0-9\s-]{2,9}$/.test(clean);
    if (!isIndiaPin && !isGlobalPostal) {
      setPincodeStatus({
        checked: true,
        deliverable: false,
        message: 'Enter a valid 6-digit Indian pincode or international postal/ZIP code.',
      });
      return;
    }
    if (!isIndiaPin) {
      setPincodeStatus({
        checked: true,
        deliverable: true,
        message: `Express International shipping in 5–7 business days to ${clean.toUpperCase()}`,
      });
      return;
    }
    const metroFast = ['400', '560', '110', '411', '500', '600'].some((p) => clean.startsWith(p));
    setPincodeStatus({
      checked: true,
      deliverable: true,
      message: metroFast
        ? `Express India delivery in 2–3 days · COD available for ${clean}`
        : `Standard India delivery in 4–6 days · COD available for ${clean}`,
    });
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="clinical">{product.brand}</Badge>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
              outOfStock
                ? 'bg-red-100 text-red-700'
                : product.stock <= 10
                ? 'bg-amber-100 text-amber-800'
                : 'bg-[#E7F4FC] text-[#F3EADB]'
            }`}
          >
            {outOfStock ? 'Out of Stock' : product.stock <= 10 ? `Low Stock (${product.stock} left)` : `In Stock (${product.stock} ready)`}
          </span>
          <StarRating rating={product.rating} count={product.reviewCount} />
        </div>

        <h1 className="mt-3 font-display text-3xl font-semibold text-[#F3EADB] sm:text-4xl">
          {product.name}
        </h1>
        <p className="mt-1 text-sm text-[#CFC4B2]">
          {product.subtitle} · {product.frameType} · For {product.gender}
        </p>

        <div className="mt-4 flex flex-wrap items-baseline gap-3">
          <span className="text-2xl font-bold text-[#F3EADB]">{formatPrice(totalUnitPrice)}</span>
          {product.mrp && (
            <span className="text-sm text-[#9BB0A3] line-through">
              {formatPrice(product.mrp + (selectedLens?.priceDelta || 0))}
            </span>
          )}
          <span className="rounded-full border border-[#D4AF37]/40 bg-[#1F352A] px-2.5 py-0.5 text-xs font-semibold text-[#E8C468]">
            {currency !== 'USD'
              ? `≈ ${formatUsdApprox(totalUnitPrice)} USD`
              : `≈ ${formatPrice(totalUnitPrice, 'INR')} INR`}
          </span>
          {product.discountPercent && (
            <span className="rounded-full bg-[#2D493B]/12 px-2.5 py-0.5 text-xs font-bold text-[#F3EADB]">
              Save {product.discountPercent}%
            </span>
          )}
        </div>
      </div>

      <p className="text-sm leading-relaxed text-[#CFC4B2]">{product.description}</p>

      {/* Color Picker */}
      <div>
        <p className="text-xs font-semibold text-[#F3EADB]">
          Available Color: <span className="font-normal text-[#CFC4B2]">{activeColor.name}</span>
        </p>
        <div className="mt-2.5 flex items-center gap-3">
          {product.colors.map((c, idx) => (
            <button
              key={c.name}
              type="button"
              onClick={() => onSelectColor(idx)}
              className={`h-8 w-8 rounded-full border transition ${
                idx === activeColorIdx ? 'ring-2 ring-[#FF7F50] ring-offset-2' : 'border-black/15 hover:scale-105'
              }`}
              style={{ backgroundColor: c.hex }}
              aria-label={`Choose ${c.name}`}
            />
          ))}
        </div>
      </div>

      {/* Buy with Prescription & Lens Package Selector */}
      <div className="rounded-2xl border border-[#FF7F50]/45 bg-[#1F352A] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold tracking-wider text-[#F3EADB] uppercase">
              Buy with Prescription & Lens Type
            </p>
            <p className="mt-0.5 text-sm font-bold text-[#F3EADB]">
              {selectedLens.name}{' '}
              <span className="font-normal text-[#CFC4B2]">
                ({selectedLens.priceDelta === 0 ? 'Included' : `+${formatPrice(selectedLens.priceDelta)}`})
              </span>
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#F3EADB]">{rxSummary}</p>
          </div>
          <button
            type="button"
            onClick={onOpenLensModal}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#FF7F50] bg-[#264033] px-4 py-2 text-xs font-semibold text-[#F3EADB] transition hover:bg-[#FF7F50] hover:text-white"
          >
            <Sliders size={13} /> Select Lens / Enter Rx
          </button>
        </div>
      </div>

      {/* Highlights */}
      <ul className="space-y-1.5 border-y border-[#355545] py-3.5">
        {product.highlights.map((item) => (
          <li key={item} className="flex items-center gap-2 text-xs font-medium text-[#F3EADB]">
            <Check size={15} className="text-[#F3EADB]" />
            {item}
          </li>
        ))}
      </ul>

      {/* Add to Cart + Buy Now + Wishlist */}
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          disabled={outOfStock}
          onClick={onAddToCart}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF7F50] to-[#2D493B] px-5 py-3.5 text-xs font-bold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500"
        >
          <ShoppingBag size={16} /> Add to Cart
        </button>

        <button
          type="button"
          disabled={outOfStock}
          onClick={onBuyNow}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FF7F50] px-5 py-3.5 text-xs font-bold text-white transition hover:bg-[#E56638] disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          <Zap size={16} /> Buy Now (COD)
        </button>

        <button
          type="button"
          onClick={onToggleWishlist}
          aria-label="Toggle wishlist"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#3B5C4B] bg-[#1F352A] text-[#F3EADB] transition hover:border-[#FF7F50]"
        >
          <Heart size={18} className={isWishlisted ? 'fill-[#FF7F50] text-[#FF7F50]' : ''} />
        </button>
      </div>

      {!isAuthenticated && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#D4AF37]/40 bg-[#1F352A] px-4 py-2.5 text-xs">
          <span className="text-[#CFC4B2]">Sign in to save your order &amp; get Order Tracking ID.</span>
          <Link
            href="/login?redirect=/cart"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EADB] px-3.5 py-1.5 text-[11px] font-bold text-[#16261E] transition hover:bg-[#E8C468]"
          >
            <LogIn size={12} /> Go to Login Page
          </Link>
        </div>
      )}

      {/* Delivery Availability / Pincode & Postal Code Check */}
      <div className="rounded-2xl border border-[#355545] bg-[#1F352A] p-4">
        <form onSubmit={handleCheckPincode} className="flex items-center gap-2">
          <MapPin size={16} className="shrink-0 text-[#FF7F50]" />
          <input
            type="text"
            maxLength={10}
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            placeholder="Pincode (e.g. 400050) or ZIP (10001)"
            className="w-full bg-transparent text-xs font-medium text-[#F3EADB] focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full border border-[#2D493B] px-3.5 py-1 text-[11px] font-bold text-[#F3EADB] hover:bg-[#2D493B] hover:text-white"
          >
            Check Delivery
          </button>
        </form>
        {pincodeStatus.checked && (
          <p
            className={`mt-2 flex items-center gap-1.5 text-[11px] font-medium ${
              pincodeStatus.deliverable ? 'text-[#F3EADB]' : 'text-red-600'
            }`}
          >
            {pincodeStatus.deliverable ? <CheckCircle2 size={13} /> : <AlertCircle size={13} />}
            {pincodeStatus.message}
          </p>
        )}
      </div>
    </div>
  );
}
