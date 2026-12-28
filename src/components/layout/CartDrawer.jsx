'use client';

import Link from 'next/link';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck, LogIn } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import { formatPrice } from '../../utils/formatPrice';
import EyewearVisual from '../common/EyewearVisual';

export default function CartDrawer() {
  const { cart, cartSubtotal, isCartOpen, setIsCartOpen, updateCartQuantity, removeFromCart } = useStore();
  const { isAuthenticated, user } = useAuth();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#2D493B]/35 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-[#16261E] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#355545] bg-[#1F352A] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={18} className="text-[#FF7F50]" />
            <h2 className="font-display text-xl font-semibold text-[#F3EADB]">Your Optical Bag</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close bag"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#355545] text-[#F3EADB] hover:bg-[#16261E]"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FBF5E4] text-[#FF7F50]">
                <ShoppingBag size={26} />
              </div>
              <p className="mt-4 font-display text-xl font-semibold text-[#F3EADB]">Your bag is empty</p>
              <p className="mt-1 max-w-xs text-xs text-[#CFC4B2]">
                Explore frames for Men, Women & Kids, blue-cut lenses, or daily contact lenses.
              </p>
              <Link
                href="/shop"
                onClick={() => setIsCartOpen(false)}
                className="mt-5 rounded-full bg-[#E55A2B] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#FF7F50]"
              >
                Browse Frames
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.lineKey}
                  className="flex gap-4 rounded-2xl border border-[#355545] bg-[#1F352A] p-3.5"
                >
                  <div className="flex h-20 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F7F3EA] p-2">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="h-full w-full object-contain" />
                    ) : (
                      <EyewearVisual
                        shape={item.shape || 'Square'}
                        frameColor={item.colorHex || '#2D493B'}
                        lensTint={item.lensTint}
                        showShadow={false}
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#F3EADB]">{item.name}</p>
                        <p className="text-[11px] text-[#CFC4B2]">
                          {item.colorName} {item.lensName ? `· ${item.lensName}` : ''}
                        </p>
                        {item.power && <p className="text-[11px] font-medium text-[#F3EADB]">Rx: {item.power}</p>}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.lineKey)}
                        aria-label="Remove item"
                        className="text-[#9BB0A3] hover:text-red-600"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#355545] bg-[#16261E]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.lineKey, -1)}
                          className="p-1.5 text-[#F3EADB] hover:text-[#F3EADB]"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-2.5 text-xs font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.lineKey, 1)}
                          className="p-1.5 text-[#F3EADB] hover:text-[#F3EADB]"
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-[#F3EADB]">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#355545] bg-[#1F352A] p-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#CFC4B2]">Subtotal</span>
              <span className="text-lg font-bold text-[#F3EADB]">{formatPrice(cartSubtotal)}</span>
            </div>
            <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[#F3EADB]">
              <ShieldCheck size={13} className="text-[#E8C468]" />
              {isAuthenticated
                ? `Signed in (${user?.name}) · Ready for Order ID & Tracking`
                : 'Sign in required to place order & get live Order Tracking'}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={() => setIsCartOpen(false)}
                className="rounded-full border border-[#3B5C4B] py-3 text-center text-xs font-semibold text-[#F3EADB] transition hover:bg-[#16261E]"
              >
                View Bag
              </Link>
              {isAuthenticated ? (
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#E55A2B] py-3 text-xs font-bold text-white transition hover:bg-[#FF7F50]"
                >
                  Checkout <ArrowRight size={14} />
                </Link>
              ) : (
                <Link
                  href="/login?redirect=/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#E55A2B] py-3 text-xs font-bold text-white transition hover:bg-[#FF7F50]"
                >
                  <LogIn size={13} /> Login to Order
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
