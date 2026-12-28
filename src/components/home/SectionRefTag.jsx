'use client';

import { useState } from 'react';
import { Link2, Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function SectionRefTag({ num, label, sectionId, theme = 'dark' }) {
  const { showToast } = useStore();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof window === 'undefined') return;
    const url = `${window.location.origin}/#${sectionId}`;
    navigator.clipboard?.writeText(url);
    setCopied(true);
    showToast(`Copied link to ${label} (#${sectionId})`);
    setTimeout(() => setCopied(false), 1800);
  };

  const isLight = theme === 'light';

  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <div
        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-bold tracking-wider uppercase ${
          isLight
            ? 'border-[#D4AF37]/60 bg-white/85 text-[#16261E] shadow-xs'
            : 'border-[#D4AF37]/40 bg-[#16261E]/85 text-[#E8C468]'
        }`}
      >
        <span className="font-mono text-[#E55A2B]">SEC {num}</span>
        <span className={isLight ? 'text-[#9A6B16]' : 'text-[#CFC4B2]'}>·</span>
        <span>{label}</span>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold transition ${
          isLight
            ? 'border-[#D4AF37]/50 bg-white/80 text-[#2D493B] hover:border-[#E55A2B] hover:text-[#E55A2B]'
            : 'border-[#355545] bg-[#16261E]/80 text-[#CFC4B2] hover:border-[#D4AF37] hover:text-[#E8C468]'
        }`}
      >
        {copied ? <Check size={11} className="text-[#E55A2B]" /> : <Link2 size={11} />}
        <span>{copied ? 'Link Copied' : `#${sectionId}`}</span>
      </button>
    </div>
  );
}
