'use client';

import { Plus, Minus, Trash2, ShieldCheck, Paperclip } from 'lucide-react';
import Link from 'next/link';
import { formatPrice } from '../../utils/formatPrice';
import { useStore } from '../../context/StoreContext';
import EyewearVisual from '../common/EyewearVisual';

export default function CartItemCard({ item, onUpdateQty, onRemove }) {
  useStore();
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-[#355545] bg-[#1F352A] p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <div className="flex h-24 w-32 shrink-0 items-center justify-center rounded-2xl bg-[#F3EADB] p-3">
          <EyewearVisual
            shape={item.shape || 'Square'}
            frameColor={item.colorHex || '#2D493B'}
            lensTint={item.lensTint}
            showShadow={false}
          />
        </div>
        <div>
          <Link href={`/product/${item.slug}`} className="text-base font-bold text-[#F3EADB] hover:text-[#F3EADB]">
            {item.name}
          </Link>
          <p className="mt-0.5 text-xs text-[#CFC4B2]">
            Finish: {item.colorName} · Lens: {item.lensName}
          </p>
          {item.power && <p className="mt-1 text-xs font-semibold text-[#F3EADB]">Rx: {item.power}</p>}
          {item.rxFileName && (
            <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[#F3EADB]">
              <Paperclip size={11} /> Rx File: {item.rxFileName}
            </p>
          )}
          {item.verificationStatus && item.verificationStatus !== 'Not Required' && (
            <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#CFC4B2]">
              <ShieldCheck size={12} className="text-[#F3EADB]" /> {item.verificationStatus}
            </p>
          )}
          <p className="mt-1 text-xs font-medium text-[#CFC4B2]">Unit: {formatPrice(item.unitPrice)}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-5 sm:justify-end">
        <div className="inline-flex items-center rounded-full border border-[#355545] bg-[#16261E] px-1">
          <button
            type="button"
            onClick={() => onUpdateQty(item.lineKey, -1)}
            className="p-2 text-[#F3EADB] hover:text-[#F3EADB]"
            aria-label="Decrease quantity"
          >
            <Minus size={14} />
          </button>
          <span className="px-3 text-sm font-semibold">{item.quantity}</span>
          <button
            type="button"
            onClick={() => onUpdateQty(item.lineKey, 1)}
            className="p-2 text-[#F3EADB] hover:text-[#F3EADB]"
            aria-label="Increase quantity"
          >
            <Plus size={14} />
          </button>
        </div>

        <span className="min-w-[80px] text-right text-base font-bold text-[#F3EADB]">
          {formatPrice(item.unitPrice * item.quantity)}
        </span>

        <button
          type="button"
          onClick={() => onRemove(item.lineKey)}
          className="rounded-full p-2 text-[#9BB0A3] transition hover:bg-red-50 hover:text-red-600"
          aria-label="Remove item"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
