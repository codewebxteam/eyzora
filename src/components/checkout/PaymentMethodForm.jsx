'use client';

import { Banknote, Smartphone, CreditCard } from 'lucide-react';

const METHODS = [
  { id: 'cod', label: 'Cash on Delivery (COD)', note: 'Pay via Cash or UPI when your eyewear arrives', badge: 'Recommended', icon: Banknote },
  { id: 'upi', label: 'UPI / QR Instant Pay', note: 'GPay, PhonePe, Paytm, BHIM', icon: Smartphone },
  { id: 'card', label: 'Credit / Debit Card', note: 'Visa, Mastercard, RuPay', icon: CreditCard },
];

export default function PaymentMethodForm({ method, onChange }) {
  return (
    <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-6">
      <h2 className="font-display text-2xl font-semibold text-[#F3EADB]">2. Payment Mode</h2>
      <div className="mt-4 space-y-3">
        {METHODS.map((m) => {
          const Icon = m.icon;
          const active = method === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onChange(m.id)}
              className={`flex w-full items-center justify-between gap-3.5 rounded-2xl border p-4 text-left transition ${
                active ? 'border-[#2D493B] bg-[#FAF6EC] ring-1 ring-[#FF7F50]' : 'border-[#355545] hover:border-[#2D493B]'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#264033] text-[#F3EADB]">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#F3EADB]">{m.label}</p>
                  <p className="text-xs text-[#CFC4B2]">{m.note}</p>
                </div>
              </div>
              {m.badge && (
                <span className="rounded-full bg-[#2D493B] px-2.5 py-0.5 text-[10px] font-bold text-white">
                  {m.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
