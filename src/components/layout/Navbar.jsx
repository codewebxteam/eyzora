'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Heart, ShoppingBag, User, Menu, X, ChevronRight, Shield } from 'lucide-react';
import { HEADER_NAV_LINKS } from '../../data/navigation';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentSearch, setCurrentSearch] = useState('');
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen } = useStore();
  const { user, isAdmin } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    setCurrentSearch(typeof window !== 'undefined' ? window.location.search : '');
  }, [pathname]);

  const isLinkActive = (path) => {
    if (path === '/') return pathname === '/';
    const [base, query] = path.split('?');
    if (query) {
      return pathname === base && currentSearch.includes(query);
    }
    return pathname.startsWith(base);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/45 bg-[#F3EADB]/95 text-[#1E3328] shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:h-20 sm:gap-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu + Gold Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-white/80 text-[#2D493B] transition hover:border-[#2D493B] lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>

          <Link href="/" className="flex items-center py-1" aria-label="Eyzora International Home">
            <img src="/logo.png" alt="Eyzora International" className="h-10 w-auto object-contain sm:h-13" />
          </Link>
        </div>

        {/* Center: Cream/White Architectural Pill Dock */}
        <nav
          className="hidden items-center gap-1 rounded-full border border-[#D4AF37]/35 bg-white/75 p-1 shadow-xs lg:flex"
          aria-label="Main Navigation"
        >
          {HEADER_NAV_LINKS.map((item) => {
            const active = isLinkActive(item.path);
            return (
              <Link
                key={item.label}
                href={item.path}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition xl:px-4 ${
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

        {/* Right: Utilities + Role-Based Account / Admin + Coral Bag CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search eyewear"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-white/85 text-[#2D493B] transition hover:border-[#2D493B] hover:text-[#E55A2B] sm:h-10 sm:w-10"
          >
            <Search size={16} />
          </button>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-white/85 text-[#2D493B] transition hover:border-[#2D493B] hover:text-[#E55A2B] sm:h-10 sm:w-10"
          >
            <Heart size={16} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E55A2B] px-1 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          {user ? (
            <div className="hidden items-center gap-1.5 sm:flex">
              {isAdmin && (
                <Link
                  href="/admin"
                  className="inline-flex h-10 items-center gap-1 rounded-full bg-[#2D493B] px-3 text-xs font-bold text-[#E8C468] shadow-xs transition hover:bg-[#1E3328]"
                >
                  <Shield size={13} /> Admin
                </Link>
              )}
              <Link
                href="/account"
                aria-label="Customer Account"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-white/85 px-3.5 text-xs font-semibold text-[#2D493B] transition hover:border-[#2D493B]"
              >
                <User size={15} />
                <span className="max-w-[70px] truncate">{user.name.split(' ')[0]}</span>
              </Link>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden h-10 items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-white/85 px-3.5 text-xs font-semibold text-[#2D493B] transition hover:border-[#2D493B] sm:inline-flex"
            >
              <User size={15} /> Login
            </Link>
          )}

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open Optical Bag"
            className="relative flex h-9 items-center gap-1.5 rounded-full bg-[#E55A2B] px-3 text-xs font-bold text-white shadow-md shadow-[#E55A2B]/25 transition hover:bg-[#FF7F50] sm:h-10 sm:px-4"
          >
            <ShoppingBag size={15} />
            <span className="hidden sm:inline">Bag</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#16261E] px-1 text-[10px] font-bold text-[#F3EADB]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Cream Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D4AF37]/35 bg-[#FAF6EE] px-4 py-4 shadow-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {HEADER_NAV_LINKS.map((item) => {
              const active = isLinkActive(item.path);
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
                    href="/account"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-full border border-[#2D493B] bg-white py-2.5 text-center text-xs font-semibold text-[#2D493B]"
                  >
                    Account ({user.name.split(' ')[0]})
                  </Link>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 rounded-full bg-[#2D493B] py-2.5 text-center text-xs font-bold text-[#E8C468]"
                    >
                      Admin Panel
                    </Link>
                  )}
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
