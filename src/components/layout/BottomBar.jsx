'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Glasses, ShoppingBag, Package, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';

export default function BottomBar() {
  const pathname = usePathname();
  const { user, isAuthenticated } = useAuth();
  const { cartCount } = useStore();

  const items = [
    {
      label: 'Home',
      href: '/',
      icon: Home,
      active: pathname === '/',
      badge: 0,
    },
    {
      label: 'Shop',
      href: '/shop',
      icon: Glasses,
      active:
        pathname.startsWith('/shop') ||
        pathname.startsWith('/eyeglasses') ||
        pathname.startsWith('/sunglasses') ||
        pathname.startsWith('/blue-cut') ||
        pathname.startsWith('/kids') ||
        pathname.startsWith('/contact-lenses') ||
        pathname.startsWith('/product'),
      badge: 0,
    },
    {
      label: 'Cart',
      href: '/cart',
      icon: ShoppingBag,
      active: pathname.startsWith('/cart') || pathname.startsWith('/checkout'),
      badge: cartCount,
    },
    {
      label: 'Orders',
      href: isAuthenticated ? '/account?tab=orders' : '/track-order',
      icon: Package,
      active: pathname.startsWith('/track-order'),
      badge: 0,
    },
    {
      label: user ? 'Account' : 'Login',
      href: user ? '/account' : '/login',
      icon: User,
      active: pathname.startsWith('/account') || pathname.startsWith('/login'),
      badge: 0,
    },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 px-3 lg:hidden">
      <nav
        aria-label="Mobile Bottom Navigation"
        className="pointer-events-auto relative mx-auto max-w-md overflow-hidden rounded-2xl border border-[#D4AF37]/55 bg-[#121F18]/94 px-1.5 py-1.5 shadow-[0_14px_38px_rgba(0,0,0,0.5)] backdrop-blur-lg"
      >
        {/* Top subtle brass shimmer line */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-[#D4AF37]/45"
        />

        <div className="grid grid-cols-5 gap-1">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative flex flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold transition-all duration-200 ${
                  item.active
                    ? 'bg-[#E55A2B] text-white shadow-md shadow-[#E55A2B]/35'
                    : 'text-[#D8CEBC] hover:bg-[#1F352A] hover:text-[#E8C468]'
                }`}
              >
                <div className="relative">
                  <Icon size={17} strokeWidth={item.active ? 2.4 : 1.9} />
                  {item.badge > 0 && (
                    <span
                      className={`absolute -top-1.5 -right-2 flex h-3.5 min-w-3.5 items-center justify-center rounded-full px-1 text-[9px] font-bold ${
                        item.active ? 'bg-[#16261E] text-[#E8C468]' : 'bg-[#E55A2B] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="leading-none tracking-tight">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
