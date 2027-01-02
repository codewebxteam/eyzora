'use client';

import { useState, useEffect } from 'react';
import { Truck, Bell, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  adminFetchSetting,
  adminSaveSetting,
  DEFAULT_DELIVERY_CONFIG,
  DEFAULT_NOTIFICATIONS,
} from '../../../lib/adminStore';
import { formatUsdApprox } from '../../../utils/formatPrice';

export default function DeliverySettingsManager() {
  const [delivery, setDelivery] = useState(DEFAULT_DELIVERY_CONFIG);
  const [notifications, setNotifications] = useState(DEFAULT_NOTIFICATIONS);
  const [testPin, setTestPin] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(null);

  useEffect(() => {
    adminFetchSetting('delivery', DEFAULT_DELIVERY_CONFIG).then(setDelivery);
    adminFetchSetting('notifications', { list: DEFAULT_NOTIFICATIONS }).then((d) => {
      if (Array.isArray(d?.list)) setNotifications(d.list);
    });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await Promise.all([
        adminSaveSetting('delivery', delivery),
        adminSaveSetting('notifications', { list: notifications }),
      ]);
      setSavedNotice({ text: 'Delivery, India/Global shipping & alert templates saved!', type: 'success' });
      setTimeout(() => setSavedNotice(null), 2800);
    } catch (err) {
      setSavedNotice({ text: err?.message || 'Failed to save settings.', type: 'error' });
      setTimeout(() => setSavedNotice(null), 3200);
    } finally {
      setSaving(false);
    }
  };

  const toggleNotify = (idx) => {
    setNotifications((prev) =>
      prev.map((n, i) => (i === idx ? { ...n, enabled: !n.enabled } : n))
    );
  };

  const updateTemplate = (idx, nextTemplate) => {
    setNotifications((prev) =>
      prev.map((n, i) => (i === idx ? { ...n, template: nextTemplate } : n))
    );
  };

  const trimmedTest = testPin.trim();
  const isSixDigitPin = /^\d{6}$/.test(trimmedTest);
  const pinMatched =
    isSixDigitPin &&
    delivery.serviceablePincodes
      .split(',')
      .map((s) => s.trim())
      .includes(trimmedTest);

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-luxury text-2xl font-semibold text-[#F3EADB] sm:text-3xl">
            Delivery, Pincodes &amp; Notifications
          </h1>
          <p className="text-xs text-[#CFC4B2]">
            Manage shipping fees, COD rules, courier partners, pincodes, and order status alert templates.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#FF7F50] disabled:opacity-60"
        >
          <Truck size={14} /> {saving ? 'Saving...' : 'Save Delivery & Alerts'}
        </button>
      </div>

      {savedNotice && (
        <div
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold ${
            savedNotice.type === 'error'
              ? 'border-red-400/50 bg-red-950/60 text-red-200'
              : 'border-[#D4AF37]/50 bg-[#2D493B] text-[#E8C468]'
          }`}
        >
          {savedNotice.type === 'error' ? <AlertCircle size={14} /> : <CheckCircle2 size={14} />}
          <span>{savedNotice.text}</span>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Delivery & Pincode Controls */}
        <div className="space-y-4 rounded-3xl border border-[#355545] bg-[#1F352A] p-6 text-xs lg:col-span-6">
          <h2 className="font-display text-xl font-semibold text-[#F3EADB]">India &amp; Global Shipping Rules</h2>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="font-semibold text-[#F3EADB]">
                Free Shipping Min Order (₹){' '}
                <span className="font-normal text-[#A6D3BA]">· ~{formatUsdApprox(delivery.freeShippingThreshold)}</span>
              </label>
              <input
                type="number"
                value={delivery.freeShippingThreshold}
                onChange={(e) => setDelivery({ ...delivery, freeShippingThreshold: Number(e.target.value) })}
                className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
              />
            </div>
            <div>
              <label className="font-semibold text-[#F3EADB]">
                Standard Shipping Fee (₹){' '}
                <span className="font-normal text-[#A6D3BA]">· ~{formatUsdApprox(delivery.standardShippingFee)}</span>
              </label>
              <input
                type="number"
                value={delivery.standardShippingFee}
                onChange={(e) => setDelivery({ ...delivery, standardShippingFee: Number(e.target.value) })}
                className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="font-semibold text-[#F3EADB]">Courier Partner</label>
              <input
                type="text"
                value={delivery.courierPartner}
                onChange={(e) => setDelivery({ ...delivery, courierPartner: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
              />
            </div>
            <div>
              <label className="font-semibold text-[#F3EADB]">Estimated Delivery Window</label>
              <input
                type="text"
                value={delivery.estimatedDeliveryDays}
                onChange={(e) => setDelivery({ ...delivery, estimatedDeliveryDays: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-[#F3EADB]">Priority Serviceable Pincodes (comma-separated)</label>
            <textarea
              rows={2}
              value={delivery.serviceablePincodes}
              onChange={(e) => setDelivery({ ...delivery, serviceablePincodes: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 font-mono text-[#F3EADB]"
            />
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <input
                type="text"
                maxLength={16}
                value={testPin}
                onChange={(e) => setTestPin(e.target.value)}
                placeholder="Test India PIN (274204) or Global Postal / Country"
                className="min-w-[230px] flex-1 rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-1.5 font-mono text-[#F3EADB]"
              />
              {trimmedTest.length >= 2 && (
                <span
                  className={`font-semibold ${
                    pinMatched ? 'text-[#A6D3BA]' : isSixDigitPin ? 'text-[#FF7F50]' : 'text-[#E8C468]'
                  }`}
                >
                  {pinMatched
                    ? 'Priority India COD Listed ✓'
                    : isSixDigitPin
                      ? 'Standard India COD & Express Courier ✓'
                      : 'International Express Tracked Dispatch ✓'}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-5 pt-2">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={delivery.codEnabled}
                onChange={(e) => setDelivery({ ...delivery, codEnabled: e.target.checked })}
                className="accent-[#E55A2B]"
              />
              Cash on Delivery (COD) Active
            </label>
            <label className="flex items-center gap-2 text-[#9BB0A3]">
              <input
                type="checkbox"
                checked={delivery.onlinePaymentsEnabled}
                onChange={(e) => setDelivery({ ...delivery, onlinePaymentsEnabled: e.target.checked })}
                className="accent-[#E55A2B]"
              />
              Online Payments (Coming Soon)
            </label>
          </div>
        </div>

        {/* Notifications Engine */}
        <div className="space-y-3 rounded-3xl border border-[#355545] bg-[#1F352A] p-6 text-xs lg:col-span-6">
          <div className="flex items-center gap-2">
            <Bell size={16} className="text-[#FF7F50]" />
            <h2 className="font-display text-xl font-semibold text-[#F3EADB]">Order Notification Triggers</h2>
          </div>

          {notifications.map((n, idx) => (
            <div key={n.event} className="rounded-2xl border border-[#355545] bg-[#16261E] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-[#E8C468]">{n.event}</span>
                  <span className="ml-2 text-[10px] text-[#9BB0A3]">({n.channel})</span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleNotify(idx)}
                  className={`rounded-full px-3 py-0.5 text-[10px] font-bold ${
                    n.enabled ? 'bg-[#2D493B] text-[#E8C468]' : 'bg-[#1F352A] text-[#9BB0A3]'
                  }`}
                >
                  {n.enabled ? 'Enabled' : 'Disabled'}
                </button>
              </div>
              <textarea
                rows={2}
                value={n.template}
                onChange={(e) => updateTemplate(idx, e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#355545] bg-[#1F352A] px-2.5 py-1.5 text-[11px] text-[#F3EADB] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
