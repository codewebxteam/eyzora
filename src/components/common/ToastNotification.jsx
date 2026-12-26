'use client';

import { CheckCircle2, Info } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function ToastNotification() {
  const { toast } = useStore();
  if (!toast) return null;

  return (
    <div className="fixed top-20 right-4 z-50 flex max-w-[90vw] items-center gap-2.5 rounded-full border border-[#FF7F50]/60 bg-[#1F352A] px-4 py-2.5 text-xs font-semibold text-[#F3EADB] shadow-xl sm:top-24 sm:right-5 sm:py-3">
      {toast.type === 'info' ? (
        <Info size={16} className="shrink-0 text-[#FF7F50]" />
      ) : (
        <CheckCircle2 size={16} className="shrink-0 text-[#F3EADB]" />
      )}
      <span className="truncate">{toast.message}</span>
    </div>
  );
}
