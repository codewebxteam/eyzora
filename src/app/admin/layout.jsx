import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import AdminGuard from '../../components/admin/AdminGuard';
import { requireAdminSession } from '../../lib/dal';

export const metadata = {
  title: 'Admin Panel',
};

export default async function AdminLayout({ children }) {
  await requireAdminSession();

  return (
    <div className="min-h-screen bg-[#16261E] text-[#F3EADB]">
      <header className="border-b border-[#D4AF37]/35 bg-[#1B2F25] px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Eyzora International" className="h-10 w-auto object-contain" />
            <span className="rounded-full border border-[#D4AF37]/50 bg-[#2D493B] px-3 py-0.5 text-[10px] font-bold tracking-wider text-[#E8C468] uppercase">
              Admin Panel
            </span>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 px-4 py-1.5 text-xs font-semibold text-[#E8C468] hover:bg-[#E55A2B] hover:border-[#E55A2B] hover:text-white"
          >
            <ArrowLeft size={14} /> Back to Storefront
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-6xl p-6">
        <AdminGuard>{children}</AdminGuard>
      </main>
    </div>
  );
}
