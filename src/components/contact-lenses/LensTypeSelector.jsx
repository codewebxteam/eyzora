'use client';

import Badge from '../common/Badge';
import StarRating from '../common/StarRating';
import EyewearVisual from '../common/EyewearVisual';
import { formatPrice } from '../../utils/formatPrice';
import { useStore } from '../../context/StoreContext';

export default function LensTypeSelector({ products, selectedId, onSelect }) {
  useStore();
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {products.map((item) => {
        const active = item.id === selectedId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className={`flex flex-col justify-between rounded-3xl border p-5 text-left transition ${
              active
                ? 'border-[#2D493B] bg-[#16261E] ring-1 ring-[#2D493B]'
                : 'border-[#355545] bg-[#1F352A] hover:border-[#2D493B]/50'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="clinical">{item.wearType}</Badge>
                <StarRating rating={item.rating} size={12} />
              </div>

              <div className="my-4 flex h-32 items-center justify-center overflow-hidden rounded-2xl bg-[#F3EADB]">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover object-center" />
                ) : (
                  <div className="p-3">
                    <EyewearVisual shape="contact" className="h-full max-w-[180px]" showShadow={false} />
                  </div>
                )}
              </div>

              <h3 className="text-base font-bold text-[#F3EADB]">{item.name}</h3>
              <p className="mt-1 text-xs font-medium text-[#F3EADB]">
                {item.packSize} · {item.waterContent}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#CFC4B2]">{item.description}</p>
            </div>

            <div className="mt-4 flex items-baseline justify-between border-t border-[#355545] pt-3">
              <span className="text-lg font-bold text-[#F3EADB]">{formatPrice(item.price)}</span>
              <span className="text-xs font-semibold text-[#F3EADB]">{active ? 'Selected ✓' : 'Select Box'}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
