'use client';

import { LayoutDashboard, Glasses, ClipboardList, Boxes, Tag, Users, Globe, Truck, Bell, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const PLANNED_MODULES = [
  { icon: LayoutDashboard, title: 'Admin Dashboard', desc: 'Revenue summary, COD vs Prepaid orders, low-stock alerts & Rx queue.' },
  { icon: Glasses, title: 'Product Management', desc: 'Add/edit/delete frames, multi-photos, MRP, discount, sizes, colors, brands & specs.' },
  { icon: ClipboardList, title: 'Order & Prescription Management', desc: 'View Rx orders, verify uploaded prescriptions, change status, print/download invoices & refunds.' },
  { icon: Boxes, title: 'Inventory Management', desc: 'Live stock quantity tracking, out-of-stock & low-stock updates.' },
  { icon: Tag, title: 'Coupons & Offers', desc: 'Create/edit/delete percentage or fixed discount coupon codes.' },
  { icon: Users, title: 'Customer Management', desc: 'Customer directory, order history, contact info & saved prescriptions.' },
  { icon: Globe, title: 'Website Content Management', desc: 'Manage Home Page banners, featured products, offers & categories.' },
  { icon: Truck, title: 'Delivery & Pincode Management', desc: 'Shipping charges, pincode serviceability, tracking IDs & COD order flow.' },
  { icon: Bell, title: 'Notifications Engine', desc: 'Order Placed, Confirmed, Shipped, Delivered & Cancelled SMS/Email/WhatsApp triggers.' },
];

export default function AdminPlaceholder() {
  const { user, logout } = useAuth();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#D4AF37]/45 bg-gradient-to-r from-[#233D30] via-[#1B2F25] to-[#16261E] p-8 text-[#F3EADB] shadow-xl">
        <div>
          <span className="rounded-full bg-[#E55A2B] px-3 py-1 text-[11px] font-bold text-white uppercase">
            Authenticated Admin · {user?.email}
          </span>
          <h1 className="mt-3 font-luxury text-3xl font-semibold text-gold-gradient">
            Eyzora International Admin Panel
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#CFC4B2]">
            Role-based Firebase protection active (`role: &quot;admin&quot;`). Ab yeh dashboard Phase 2 modules ke liye ready hai.
          </p>
        </div>

        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#16261E] px-5 py-2.5 text-xs font-semibold text-[#E8C468] hover:border-[#FF7F50] hover:text-white"
        >
          <LogOut size={14} /> Sign Out
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PLANNED_MODULES.map((mod) => {
          const Icon = mod.icon;
          return (
            <div key={mod.title} className="rounded-2xl border border-[#355545] bg-[#1F352A] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#16261E] text-[#E8C468]">
                <Icon size={18} />
              </div>
              <h2 className="mt-4 font-luxury text-base font-bold text-[#F3EADB]">{mod.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#CFC4B2]">{mod.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
