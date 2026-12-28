'use client';

import { useState, useEffect } from 'react';
import { Truck, Bell, CheckCircle2 } from 'lucide-react';
import {
  adminFetchSetting,
  adminSaveSetting,
  DEFAULT_DELIVERY_CONFIG,
  DEFAULT_NOTIFICATIONS,
} from '../../../lib/adminStore';

export default function DeliverySettingsManager() {
  const [delivery, setDelivery] = useState(DEFAULT_DELIVERY_CONFIG);
  const [notifications, setNotifications] = useState(DEFAULT_NOTIFICATIONS);
  const [testPin, setTestPin] = useState('');
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    adminFetchSetting('delivery', DEFAULT_DELIVERY_CONFIG).then(setDelivery);
    adminFetchSetting('notifications', { list: DEFAULT_NOTIFICATIONS }).then((d) => {
      if (Array.isArray(d?.list)) setNotifications(d.list);
    });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    await Promise.all([
      adminSaveSetting('delivery', delivery),
      adminSaveSetting('notifications', { list: notifications }),
    ]);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  const toggleNotify = (idx) => {
    setNotifications((prev) =>
      prev.map((n, i) => (i === idx ? { ...n, enabled: !n.enabled } : n))
    );
  };

  const pinMatched =
    testPin.length === 6 &&
    delivery.serviceablePincodes
      .split(',')
      .map((s) => s.trim())
      .includes(testPin);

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
          className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#FF7F50]"
        >
          <Truck size={14} /> Save Delivery &amp; Alerts
        </button>
      </div>

      {savedToast && (
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#2D493B] px-4 py-2 text-xs font-semibold text-[#E8C468]">
          <CheckCircle2 size={14} /> Delivery &amp; notification settings saved!
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Delivery & Pincode Controls */}
        <div className="space-y-4 rounded-3xl border border-[#355545] bg-[#1F352A] p-6 text-xs lg:col-span-6">
          <h2 className="font-display text-xl font-semibold text-[#F3EADB]">Shipping &amp; Pincode Rules</h2>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="font-semibold text-[#F3EADB]">Free Shipping Min Order (₹)</label>
              <input
                type="number"
                value={delivery.freeShippingThreshold}
                onChange={(e) => setDelivery({ ...delivery, freeShippingThreshold: Number(e.target.value) })}
                className="mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-[#F3EADB]"
              />
            </div>
            <div>
              <label className="font-semibold text-[#F3EADB]">Standard Shipping Fee (₹)</label>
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
            <div className="mt-2 flex items-center gap-2">
              <input
                type="text"
                maxLength={6}
                value={testPin}
                onChange={(e) => setTestPin(e.target.value.replace(/\D/g, ''))}
                placeholder="Test 6-digit pincode (e.g. 274204)"
                className="rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-1.5 font-mono text-[#F3EADB]"
              />
              {testPin.length === 6 && (
                <span className={`font-semibold ${pinMatched ? 'text-[#A6D3BA]' : 'text-[#FF7F50]'}`}>
                  {pinMatched ? 'Priority COD Listed ✓' : 'Standard Pan-India Courier'}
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
              <p className="mt-1.5 text-[11px] text-[#CFC4B2]">{n.template}</p>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
