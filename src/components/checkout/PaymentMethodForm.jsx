'use client';

import { Banknote, Smartphone, CreditCard, Lock, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function PaymentMethodForm({ method, onChange }) {
  const { deliveryConfig } = useStore();
  const codEnabled = deliveryConfig?.codEnabled !== false;
  const onlineEnabled = Boolean(deliveryConfig?.onlinePaymentsEnabled);

  return (
    <div className="rounded-3xl border border-[#D4AF37]/35 bg-[#1F352A] p-6">
      <h2 className="font-display text-2xl font-semibold text-[#F3EADB]">2. Payment Mode</h2>
      <p className="mt-1 text-xs text-[#CFC4B2]">
        Simple, zero-risk checkout — pay when your eyewear is delivered to your doorstep.
      </p>

      <div className="mt-4 space-y-3">
        {/* Active Available Option: Cash on Delivery (COD) */}
        {codEnabled && (
          <button
            type="button"
            onClick={() => onChange('cod')}
            className={`flex w-full items-center justify-between gap-3.5 rounded-2xl border p-4 text-left transition ${
              method === 'cod'
                ? 'border-[#D4AF37] bg-[#16261E] ring-2 ring-[#E55A2B]/80 shadow-lg'
                : 'border-[#355545] bg-[#16261E]/70 hover:border-[#D4AF37]/60'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E55A2B] text-white shadow-sm">
                <Banknote size={18} />
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-sm font-bold text-[#F3EADB]">
                  Cash on Delivery (COD) <CheckCircle2 size={14} className="text-[#E8C468]" />
                </p>
                <p className="mt-0.5 text-xs text-[#CFC4B2]">
                  Pay via Cash or UPI at your doorstep after checking your eyewear package
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-[#E8C468] px-3 py-1 text-[10px] font-bold text-[#16261E] uppercase">
              Available
            </span>
          </button>
        )}

        {/* Online Payments: Controlled from Admin Delivery Settings */}
        {onlineEnabled ? (
          <button
            type="button"
            onClick={() => onChange('online')}
            className={`flex w-full items-center justify-between gap-3.5 rounded-2xl border p-4 text-left transition ${
              method === 'online'
                ? 'border-[#D4AF37] bg-[#16261E] ring-2 ring-[#E55A2B]/80 shadow-lg'
                : 'border-[#355545] bg-[#16261E]/70 hover:border-[#D4AF37]/60'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/50 bg-[#1F352A] text-[#E8C468]">
                <div className="flex items-center gap-0.5">
                  <Smartphone size={14} />
                  <CreditCard size={14} />
                </div>
              </div>
              <div>
                <p className="text-sm font-bold text-[#F3EADB]">Online Payment (UPI / Cards / NetBanking)</p>
                <p className="mt-0.5 text-xs text-[#CFC4B2]">Instant prepaid checkout enabled via Store Admin</p>
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-[#E8C468] px-3 py-1 text-[10px] font-bold text-[#16261E] uppercase">
              Active
            </span>
          </button>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#3B5C4B] bg-[#16261E]/55 p-4 opacity-75">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#355545] bg-[#1F352A] text-[#9BB0A3]">
                  <div className="flex items-center gap-0.5">
                    <Smartphone size={14} />
                    <CreditCard size={14} />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#CFC4B2]">
                    Online Payment (UPI / Cards / NetBanking)
                  </p>
                  <p className="mt-0.5 text-xs text-[#9BB0A3]">
                    Instant online gateway is launching soon. Use COD for hassle-free ordering today.
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#D4AF37]/40 bg-[#1F352A] px-3 py-1 text-[10px] font-bold tracking-wider text-[#E8C468] uppercase">
                <Lock size={10} /> Coming Soon
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
