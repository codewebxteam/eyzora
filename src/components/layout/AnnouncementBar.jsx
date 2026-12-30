import Link from 'next/link';
import { Sparkles, Globe2 } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="border-b border-[#FF7F50]/30 bg-[#2D493B] px-3 py-1.5 text-center text-[11px] text-[#F3EADB] sm:px-4 sm:py-2 sm:text-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-x-3">
        <span className="inline-flex items-center gap-1.5 truncate font-medium">
          <Sparkles size={12} className="shrink-0 text-[#FF7F50]" />
          <span>
            Code <strong className="text-[#FF7F50]">EYZORA20</strong> · 20% Off
          </span>
        </span>
        <span className="text-[#F3EADB]/40">·</span>
        <span className="inline-flex items-center gap-1 truncate font-medium text-[#F3EADB]">
          <Globe2 size={12} className="shrink-0 text-[#FF7F50]" />
          <span>India &amp; Global Delivery · ₹ / $</span>
        </span>
        <span className="hidden text-[#F3EADB]/40 md:inline">|</span>
        <Link href="/account?tab=orders" className="hidden font-semibold text-[#FF7F50] underline-offset-4 hover:underline md:inline">
          Track Your Order →
        </Link>
      </div>
    </div>
  );
}
