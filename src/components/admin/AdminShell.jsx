'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Glasses,
  Layers,
  ClipboardList,
  Boxes,
  Tag,
  Users,
  Globe,
  Truck,
  ArrowLeft,
  LogOut,
  Menu,
  X,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ADMIN_NAV = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Products', href: '/admin/products', icon: Glasses },
  { label: 'Categories', href: '/admin/categories', icon: Layers },
  { label: 'Orders & Rx', href: '/admin/orders', icon: ClipboardList },
  { label: 'Inventory', href: '/admin/inventory', icon: Boxes },
  { label: 'Coupons & Offers', href: '/admin/coupons', icon: Tag },
  { label: 'Customers', href: '/admin/customers', icon: Users },
  { label: 'Web UI', href: '/admin/website', icon: Globe },
  { label: 'Delivery & Alerts', href: '/admin/delivery', icon: Truck },
];

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (href) => (href === '/admin' ? pathname === '/admin' : pathname.startsWith(href));

  return (
    <div className="min-h-screen bg-[#16261E] text-[#F3EADB]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#D4AF37]/35 bg-[#1B2F25]/95 px-4 py-3 backdrop-blur-md sm:px-6">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((p) => !p)}
              aria-label="Toggle admin menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#16261E] text-[#E8C468] lg:hidden"
            >
              {sidebarOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
            <Link href="/admin" className="flex items-center gap-2.5">
              <img src="/logo-eyzora.png?v=3" alt="Eyzora International" className="h-8 w-auto object-contain" />
              <span className="hidden rounded-full border border-[#D4AF37]/50 bg-[#2D493B] px-3 py-0.5 font-luxury text-[10px] font-bold tracking-wider text-[#E8C468] uppercase sm:inline-block">
                Admin Panel
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {user?.email && (
              <span className="hidden items-center gap-1.5 rounded-full border border-[#355545] bg-[#16261E] px-3 py-1.5 text-[11px] text-[#CFC4B2] md:inline-flex">
                <ShieldCheck size={13} className="text-[#FF7F50]" />
                {user.email}
              </span>
            )}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 px-3.5 py-1.5 text-xs font-semibold text-[#E8C468] transition hover:border-[#E55A2B] hover:bg-[#E55A2B] hover:text-white"
            >
              <ArrowLeft size={13} /> <span className="hidden sm:inline">Storefront</span>
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#FF7F50]"
            >
              <LogOut size={13} /> <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px]">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-[#D4AF37]/25 bg-[#192C23] p-4 lg:block">
          <p className="px-3 pb-2 font-luxury text-[10px] font-bold tracking-[0.22em] text-[#9BB0A3] uppercase">
            Store Management
          </p>
          <nav className="space-y-1">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#E55A2B] text-white shadow-md shadow-[#E55A2B]/25'
                      : 'text-[#CFC4B2] hover:bg-[#233D30] hover:text-[#E8C468]'
                  }`}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Mobile Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex bg-black/60 backdrop-blur-xs lg:hidden">
            <aside className="flex h-full w-64 flex-col border-r border-[#D4AF37]/35 bg-[#192C23] p-4">
              <div className="mb-4 flex items-center justify-between border-b border-[#355545] pb-3">
                <span className="font-luxury text-xs font-bold tracking-widest text-[#E8C468] uppercase">
                  Admin Menu
                </span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="rounded-lg border border-[#355545] p-1 text-[#CFC4B2]"
                >
                  <X size={16} />
                </button>
              </div>
              <nav className="space-y-1">
                {ADMIN_NAV.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                        active
                          ? 'bg-[#E55A2B] text-white'
                          : 'text-[#CFC4B2] hover:bg-[#233D30] hover:text-[#E8C468]'
                      }`}
                    >
                      <Icon size={16} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </aside>
            <div className="flex-1" onClick={() => setSidebarOpen(false)} />
          </div>
        )}

        {/* Main Workspace */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
