import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#CFC4B2]">
      <Link href="/" className="transition hover:text-[#FF7F50]">
        Home
      </Link>
      {items.map((item, idx) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          <ChevronRight size={13} className="text-[#6F8E7D]" />
          {item.path && idx !== items.length - 1 ? (
            <Link href={item.path} className="transition hover:text-[#FF7F50]">
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-[#F3EADB]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
