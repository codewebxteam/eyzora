'use client';

import Link from 'next/link';
import { CheckCircle2, Info, LogIn } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function ToastNotification() {
  const { toast, dismissToast } = useStore();
  if (!toast) return null;

  return (
    <div className="fixed top-16 right-4 z-50 flex max-w-[92vw] items-center gap-2.5 rounded-full border border-[#D4AF37]/60 bg-[#1F352A] px-4 py-2 text-xs font-semibold text-[#F3EADB] shadow-xl sm:top-20 sm:right-5 sm:py-2.5">
      {toast.type === 'info' ? (
        <Info size={16} className="shrink-0 text-[#FF7F50]" />
      ) : (
        <CheckCircle2 size={16} className="shrink-0 text-[#E8C468]" />
      )}
      <span className="truncate">{toast.message}</span>
      {toast.actionHref && (
        <Link
          href={toast.actionHref}
          onClick={dismissToast}
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#E55A2B] px-3 py-1 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#FF7F50]"
        >
          <LogIn size={11} /> {toast.actionLabel || 'Login'}
        </Link>
      )}
    </div>
  );
}
