'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import {
  IndianRupee,
  ClipboardList,
  AlertTriangle,
  Glasses,
  ArrowRight,
  Clock,
  CheckCircle2,
  Users,
  Tag,
  Truck,
  Globe,
  RefreshCw,
} from 'lucide-react';
import {
  adminFetchOrders,
  adminFetchProducts,
  adminFetchCustomers,
  adminFetchCoupons,
  ORDER_STATUS_OPTIONS,
} from '../../../lib/adminStore';
import { formatPrice } from '../../../utils/formatPrice';

export default function DashboardOverview() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const [o, p, c, cp] = await Promise.all([
        adminFetchOrders(),
        adminFetchProducts(),
        adminFetchCustomers(),
        adminFetchCoupons(),
      ]);
      setOrders(o);
      setProducts(p);
      setCustomers(c);
      setCoupons(cp);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const stats = useMemo(() => {
    const activeOrders = orders.filter((o) => o.status !== 'Cancelled');
    const revenue = activeOrders.reduce((sum, o) => sum + Number(o.total || 0), 0);
    const newOrders = orders.filter((o) => o.status === 'Placed').length;
    const rxOrders = orders.filter(
      (o) => o.prescriptionSnapshot && !o.prescriptionSnapshot.toLowerCase().includes('zero power')
    ).length;
    const lowStock = products.filter((p) => Number(p.stock || 0) <= 5).length;
    const codOrders = activeOrders.filter((o) => (o.paymentMethod || 'COD').toUpperCase().includes('COD')).length;
    const activeCoupons = coupons.filter((c) => c.active !== false).length;

    const statusCounts = {};
    ORDER_STATUS_OPTIONS.forEach((st) => {
      statusCounts[st] = orders.filter((o) => o.status === st).length;
    });

    return { revenue, totalOrders: orders.length, newOrders, rxOrders, lowStock, codOrders, activeCoupons, statusCounts };
  }, [orders, products, coupons]);

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#233D30] via-[#1B2F25] to-[#16261E] p-6 shadow-xl sm:p-8">
        <div>
          <span className="rounded-full bg-[#E55A2B] px-3 py-1 text-[10px] font-bold text-white uppercase">
            Live Storefront &amp; Operations Sync
          </span>
          <h1 className="mt-3 font-luxury text-2xl font-semibold text-gold-gradient sm:text-3xl">
            Eyzora International Admin
          </h1>
          <p className="mt-1 text-xs text-[#CFC4B2] sm:text-sm">
            Upload products, track &amp; update all customer orders, verify Rx, manage coupons, and control storefront banners live.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={loadDashboard}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#16261E] px-4 py-2.5 text-xs font-semibold text-[#E8C468] hover:border-[#D4AF37]"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#FF7F50]"
          >
            Manage Orders ({stats.newOrders} New) <ArrowRight size={14} />
          </Link>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#16261E] px-5 py-2.5 text-xs font-semibold text-[#E8C468] hover:border-[#D4AF37]"
          >
            + Upload Frame
          </Link>
        </div>
      </div>

      {/* 4 Core KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#1F352A] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#CFC4B2]">Gross Sales</span>
            <IndianRupee size={16} className="text-[#E8C468]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[#F3EADB]">
            {loading ? '...' : formatPrice(stats.revenue)}
          </p>
          <p className="mt-1 text-[11px] text-[#A6D3BA]">{stats.codOrders} COD orders active</p>
        </div>

        <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#1F352A] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#CFC4B2]">Total Orders</span>
            <ClipboardList size={16} className="text-[#FF7F50]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[#F3EADB]">
            {loading ? '...' : stats.totalOrders}
          </p>
          <p className="mt-1 text-[11px] text-[#E8C468]">
            {stats.newOrders} awaiting confirmation · {stats.rxOrders} Rx
          </p>
        </div>

        <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#1F352A] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#CFC4B2]">Catalog &amp; Stock Alerts</span>
            <AlertTriangle size={16} className="text-[#FF7F50]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[#F3EADB]">
            {loading ? '...' : products.length} Frames
          </p>
          <p className="mt-1 text-[11px] text-[#FF7F50]">
            {stats.lowStock} low/out-of-stock · {stats.activeCoupons} active coupons
          </p>
        </div>

        <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#1F352A] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#CFC4B2]">Registered Accounts</span>
            <Users size={16} className="text-[#E8C468]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[#F3EADB]">
            {loading ? '...' : customers.length}
          </p>
          <p className="mt-1 text-[11px] text-[#CFC4B2]">Synced with Firestore users</p>
        </div>
      </div>

      {/* Live Order Pipeline Bar */}
      <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="font-luxury text-xs font-bold tracking-widest text-[#E8C468] uppercase">
            Order Fulfillment Pipeline
          </p>
          <Link href="/admin/orders" className="text-xs font-semibold text-[#FF7F50] hover:underline">
            Open All Orders →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {ORDER_STATUS_OPTIONS.map((status) => (
            <Link
              key={status}
              href="/admin/orders"
              className="rounded-2xl border border-[#355545] bg-[#16261E] px-3.5 py-2.5 transition hover:border-[#D4AF37]"
            >
              <p className="text-[11px] text-[#CFC4B2]">{status}</p>
              <p className="mt-0.5 font-display text-xl font-bold text-[#F3EADB]">
                {loading ? '...' : stats.statusCounts[status] || 0}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Orders Preview + Module Shortcuts */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-6 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#355545] pb-3">
            <h2 className="font-display text-xl font-semibold text-[#F3EADB]">Recent Orders Queue</h2>
            <Link href="/admin/orders" className="text-xs font-semibold text-[#E8C468] hover:underline">
              Manage &amp; Update Status →
            </Link>
          </div>

          {orders.length === 0 ? (
            <p className="py-10 text-center text-xs text-[#CFC4B2]">
              No orders found yet. New customer orders appear here automatically.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {orders.slice(0, 6).map((o) => (
                <div
                  key={o.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#355545] bg-[#16261E] p-3.5 text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[#E8C468]">{o.id}</span>
                      <span className="rounded-full bg-[#2D493B] px-2.5 py-0.5 text-[10px] font-bold text-[#F3EADB]">
                        {o.status}
                      </span>
                    </div>
                    <p className="mt-1 text-[#CFC4B2]">
                      {o.customerName || o.userName || 'Customer'} · {o.itemsSummary}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#F3EADB]">{formatPrice(o.total)}</p>
                    <p className="font-mono text-[10px] text-[#FF7F50]">{o.trackingId}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
          {[
            { href: '/admin/products', icon: Glasses, title: 'Products', desc: 'Upload frames, photos & pricing' },
            { href: '/admin/inventory', icon: Clock, title: 'Inventory', desc: 'Restock & monitor low-stock SKUs' },
            { href: '/admin/coupons', icon: Tag, title: 'Coupons', desc: 'Manage EYZORA20 & promo rules' },
            { href: '/admin/delivery', icon: Truck, title: 'Delivery & Alerts', desc: 'Shipping fees, COD & pincodes' },
            { href: '/admin/website', icon: Globe, title: 'Web UI', desc: 'Paginated editor for all home sections' },
            { href: '/admin/customers', icon: CheckCircle2, title: 'Customers & Rx', desc: 'User directory & Rx records' },
          ].map((tile) => {
            const Icon = tile.icon;
            return (
              <Link
                key={tile.href}
                href={tile.href}
                className="flex flex-col justify-between rounded-2xl border border-[#355545] bg-[#1F352A] p-4 transition hover:-translate-y-0.5 hover:border-[#D4AF37]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#16261E] text-[#E8C468]">
                  <Icon size={17} />
                </span>
                <div className="mt-3">
                  <p className="text-sm font-bold text-[#F3EADB]">{tile.title}</p>
                  <p className="mt-0.5 text-[11px] text-[#CFC4B2]">{tile.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
