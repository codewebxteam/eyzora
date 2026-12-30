'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  Package,
  ArrowUpRight,
  Eye,
  SunMedium,
  Droplets,
} from 'lucide-react';
import { HEADER_NAV_LINKS, FRAME_GLASS_DROPDOWN_GROUPS } from '../../data/navigation';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [framesMenuOpen, setFramesMenuOpen] = useState(false);
  const [mobileFramesOpen, setMobileFramesOpen] = useState(false);
  const [currentSearch, setCurrentSearch] = useState('');
  const dropdownRef = useRef(null);

  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen, currency, setCurrency } = useStore();
  const { user } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    setCurrentSearch(typeof window !== 'undefined' ? window.location.search : '');
    setFramesMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setFramesMenuOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setFramesMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const isLinkActive = (item) => {
    if (item.hasDropdown) {
      return pathname === '/shop';
    }
    const path = item.path;
    if (path === '/') return pathname === '/';
    const [base, query] = path.split('?');
    if (query) {
      return pathname === base && currentSearch.includes(query);
    }
    return pathname.startsWith(base);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/45 bg-[#F3EADB]/95 text-[#1E3328] shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:h-16 sm:gap-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu + Compact Boxed Logo & Editorial Serif Wordmark */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-white/80 text-[#2D493B] transition hover:border-[#2D493B] lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>

          <Link
            href="/"
            className="group flex items-center gap-2 py-0.5 sm:gap-2.5"
            aria-label="Eyzora International Home"
          >
            {/* Dark Architectural Box with Compact Emblem Logo */}
            <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#D4AF37]/65 bg-[#16261E] p-1 shadow-xs transition group-hover:border-[#E55A2B] sm:h-9 sm:w-9">
              <img
                src="/logo.png"
                alt="Eyzora Logo"
                className="h-full w-full object-contain"
              />
            </span>

            {/* Solid Editorial Serif Brand Name (Zero Gradients) */}
            <div className="flex flex-col leading-none">
              <span className="font-serif text-[21px] font-bold tracking-[0.06em] text-[#16261E] sm:text-[24px]">
                Eyzora
              </span>
              <span className="mt-0.5 font-sans text-[7.5px] font-bold tracking-[0.34em] text-[#9A6B16] uppercase sm:text-[8px]">
                International
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Cream/White Architectural Pill Dock + Frames/Glass Mega Dropdown */}
        <nav
          ref={dropdownRef}
          className="relative hidden items-center gap-1 rounded-full border border-[#D4AF37]/35 bg-white/75 p-1 shadow-xs lg:flex"
          aria-label="Main Navigation"
        >
          {HEADER_NAV_LINKS.map((item) => {
            const active = isLinkActive(item);

            if (item.hasDropdown) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setFramesMenuOpen(true)}
                  onMouseLeave={() => setFramesMenuOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={framesMenuOpen}
                    onClick={() => setFramesMenuOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold transition xl:px-3.5 ${
                      active || framesMenuOpen
                        ? 'bg-[#2D493B] font-bold text-[#F3EADB] shadow-sm'
                        : 'text-[#1E3328]/85 hover:bg-[#F3EADB] hover:text-[#2D493B]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      size={13}
                      className={`transition-transform duration-200 ${framesMenuOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {/* Sleek Minimal Cream & Emerald Optical Lens Dropdown */}
                  {framesMenuOpen && (
                    <div className="absolute top-full right-0 z-50 w-[560px] pt-2.5">
                      <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/65 bg-[#FAF6EE]/98 p-4 text-[#16261E] shadow-[0_24px_60px_rgba(12,24,18,0.38)] backdrop-blur-xl">
                        {/* Minimal Top Strip */}
                        <div className="mb-3 flex items-center justify-between border-b border-[#D4AF37]/30 pb-2.5">
                          <span className="font-luxury text-[10px] font-bold tracking-[0.22em] text-[#9A6B16] uppercase">
                            Select Lens Type
                          </span>
                          <Link
                            href="/shop"
                            onClick={() => setFramesMenuOpen(false)}
                            className="inline-flex items-center gap-1 rounded-full bg-[#E55A2B] px-3 py-1 text-[11px] font-bold text-white transition hover:bg-[#FF7F50]"
                          >
                            All Optics <ArrowUpRight size={12} />
                          </Link>
                        </div>

                        {/* 3 Clean Columns — Zero Extra Text */}
                        <div className="grid grid-cols-3 gap-3.5">
                          {FRAME_GLASS_DROPDOWN_GROUPS.map((group, gIdx) => {
                            const GroupIcon = gIdx === 0 ? Eye : gIdx === 1 ? SunMedium : Droplets;
                            return (
                              <div
                                key={group.title}
                                className="rounded-xl border border-[#D4AF37]/25 bg-white/80 p-2.5 shadow-xs"
                              >
                                <div className="mb-2 flex items-center gap-1.5 border-b border-[#E8DFCF] pb-1.5">
                                  <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#16261E] text-[#E8C468]">
                                    <GroupIcon size={11} />
                                  </span>
                                  <p className="font-luxury text-[10px] font-bold tracking-wider text-[#16261E] uppercase">
                                    {group.title}
                                  </p>
                                </div>

                                <ul className="space-y-0.5">
                                  {group.items.map((sub) => (
                                    <li key={sub.label}>
                                      <Link
                                        href={sub.path}
                                        onClick={() => setFramesMenuOpen(false)}
                                        className="group flex items-center justify-between gap-1 rounded-lg px-2 py-1.5 text-[11.5px] font-semibold text-[#23392E] transition hover:bg-[#16261E] hover:text-[#F3EADB]"
                                      >
                                        <span className="truncate">{sub.label}</span>
                                        <ArrowUpRight
                                          size={11}
                                          className="shrink-0 opacity-0 transition group-hover:text-[#FF7F50] group-hover:opacity-100"
                                        />
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.path}
                className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold transition xl:px-3.5 ${
                  active
                    ? 'bg-[#2D493B] font-bold text-[#F3EADB] shadow-sm'
                    : 'text-[#1E3328]/85 hover:bg-[#F3EADB] hover:text-[#2D493B]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Currency Toggle + Utilities + Role-Based Account / Admin + Coral Bag CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Currency Switcher: INR Default + USD Toggle */}
          <div
            role="group"
            aria-label="Currency selector"
            className="inline-flex h-8 items-center rounded-full border border-[#D4AF37]/55 bg-white/85 p-0.5 text-[10px] font-bold shadow-xs sm:h-9 sm:text-[11px]"
          >
            <button
              type="button"
              onClick={() => setCurrency('INR')}
              className={`rounded-full px-2 py-1 transition sm:px-2.5 ${
                currency !== 'USD'
                  ? 'bg-[#16261E] text-[#E8C468] shadow-xs'
                  : 'text-[#2D493B] hover:text-[#E55A2B]'
              }`}
            >
              ₹ <span className="hidden md:inline">INR</span>
            </button>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={`rounded-full px-2 py-1 transition sm:px-2.5 ${
                currency === 'USD'
                  ? 'bg-[#16261E] text-[#E8C468] shadow-xs'
                  : 'text-[#2D493B] hover:text-[#E55A2B]'
              }`}
            >
              $ <span className="hidden md:inline">USD</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search eyewear"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-white/85 text-[#2D493B] transition hover:border-[#2D493B] hover:text-[#E55A2B] sm:h-9 sm:w-9"
          >
            <Search size={15} />
          </button>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-white/85 text-[#2D493B] transition hover:border-[#2D493B] hover:text-[#E55A2B] sm:h-9 sm:w-9"
          >
            <Heart size={15} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E55A2B] px-1 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          {user ? (
            <div className="hidden items-center gap-1.5 sm:flex">
              <Link
                href="/account?tab=orders"
                aria-label="My Orders"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-white/85 px-3 text-xs font-semibold text-[#2D493B] transition hover:border-[#2D493B] hover:text-[#E55A2B]"
              >
                <Package size={14} />
                <span className="hidden xl:inline">My Orders</span>
              </Link>
              <Link
                href="/account"
                aria-label="Customer Account"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-white/85 px-3 text-xs font-semibold text-[#2D493B] transition hover:border-[#2D493B]"
              >
                <User size={14} />
                <span className="max-w-[70px] truncate">{user.name.split(' ')[0]}</span>
              </Link>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden h-9 items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-white/85 px-3 text-xs font-semibold text-[#2D493B] transition hover:border-[#2D493B] sm:inline-flex"
            >
              <User size={14} /> Login
            </Link>
          )}

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open Optical Bag"
            className="relative flex h-8 items-center gap-1.5 rounded-full bg-[#E55A2B] px-2.5 text-xs font-bold text-white shadow-md shadow-[#E55A2B]/25 transition hover:bg-[#FF7F50] sm:h-9 sm:px-3.5"
          >
            <ShoppingBag size={14} />
            <span className="hidden sm:inline">Bag</span>
            <span className="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#16261E] px-1 text-[10px] font-bold text-[#F3EADB]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Cream Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[82vh] overflow-y-auto border-t border-[#D4AF37]/35 bg-[#FAF6EE] px-4 py-4 shadow-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {HEADER_NAV_LINKS.map((item) => {
              const active = isLinkActive(item);

              if (item.hasDropdown) {
                return (
                  <div key={item.label} className="rounded-xl border border-[#D4AF37]/35 bg-white/60">
                    <button
                      type="button"
                      onClick={() => setMobileFramesOpen((prev) => !prev)}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                        active || mobileFramesOpen ? 'bg-[#2D493B] text-[#F3EADB]' : 'text-[#1E3328]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${mobileFramesOpen ? 'rotate-180 text-[#E8C468]' : 'text-[#9A6B16]'}`}
                      />
                    </button>

                    {mobileFramesOpen && (
                      <div className="space-y-3 p-3">
                        {FRAME_GLASS_DROPDOWN_GROUPS.map((group) => (
                          <div key={group.title}>
                            <p className="mb-1.5 font-luxury text-[10px] font-bold tracking-wider text-[#9A6B16] uppercase">
                              {group.title}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {group.items.map((sub) => (
                                <Link
                                  key={sub.label}
                                  href={sub.path}
                                  onClick={() => {
                                    setMobileOpen(false);
                                    setMobileFramesOpen(false);
                                  }}
                                  className="rounded-full border border-[#D4AF37]/45 bg-[#FAF6EE] px-3 py-1 text-[11px] font-semibold text-[#16261E] hover:border-[#E55A2B] hover:text-[#E55A2B]"
                                >
                                  {sub.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                    active ? 'bg-[#2D493B] text-[#F3EADB]' : 'text-[#1E3328] hover:bg-[#F3EADB]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight size={15} className={active ? 'text-[#E8C468]' : 'text-[#9A6B16]'} />
                </Link>
              );
            })}
            <div className="mt-3 flex gap-2 border-t border-[#D4AF37]/30 pt-3">
              {user ? (
                <>
                  <Link
                    href="/account?tab=orders"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-full border border-[#D4AF37]/60 bg-[#FAF6EE] py-2.5 text-center text-xs font-semibold text-[#16261E]"
                  >
                    My Orders
                  </Link>
                  <Link
                    href="/account"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-full border border-[#2D493B] bg-white py-2.5 text-center text-xs font-semibold text-[#2D493B]"
                  >
                    Account ({user.name.split(' ')[0]})
                  </Link>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full border border-[#2D493B] bg-white py-2.5 text-center text-xs font-semibold text-[#2D493B]"
                >
                  Login / Sign Up
                </Link>
              )}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full bg-[#E55A2B] py-2.5 text-center text-xs font-bold text-white"
              >
                Support
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
