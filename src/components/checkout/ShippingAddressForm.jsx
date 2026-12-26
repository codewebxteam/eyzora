'use client';

import { useStore } from '../../context/StoreContext';

export default function ShippingAddressForm({ address, onChange }) {
  const { addresses } = useStore();

  const handleSelectSaved = (saved) => {
    onChange('fullName', saved.fullName);
    onChange('phone', saved.phone);
    onChange('street', saved.street);
    onChange('city', saved.city);
    onChange('pincode', saved.pincode);
  };

  return (
    <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-2xl font-semibold text-[#F3EADB]">1. Customer Address & Pincode</h2>
        {addresses.length > 0 && (
          <button
            type="button"
            onClick={() => handleSelectSaved(addresses[0])}
            className="rounded-full border border-[#2D493B] px-3 py-1 text-[11px] font-semibold text-[#F3EADB] hover:bg-[#2D493B] hover:text-white"
          >
            Fill Saved ({addresses[0].label} - {addresses[0].pincode})
          </button>
        )}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-[#F3EADB]">Full Name *</label>
          <input
            type="text"
            required
            value={address.fullName}
            onChange={(e) => onChange('fullName', e.target.value)}
            placeholder="Rohan Malhotra"
            className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm focus:border-[#2D493B] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#F3EADB]">Mobile Number *</label>
          <input
            type="tel"
            required
            value={address.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            placeholder="+91 98200 12345"
            className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm focus:border-[#2D493B] focus:outline-none"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-[#F3EADB]">Street Address *</label>
          <input
            type="text"
            required
            value={address.street}
            onChange={(e) => onChange('street', e.target.value)}
            placeholder="402, Silver Crest Residency, Pali Hill"
            className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm focus:border-[#2D493B] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#F3EADB]">City *</label>
          <input
            type="text"
            required
            value={address.city}
            onChange={(e) => onChange('city', e.target.value)}
            placeholder="Mumbai"
            className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm focus:border-[#2D493B] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#F3EADB]">Pincode *</label>
          <input
            type="text"
            required
            maxLength={6}
            value={address.pincode}
            onChange={(e) => onChange('pincode', e.target.value)}
            placeholder="400050"
            className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm focus:border-[#2D493B] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
