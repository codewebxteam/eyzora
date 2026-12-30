'use client';

import { MapPin } from 'lucide-react';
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
    <div className="rounded-3xl border border-[#D4AF37]/35 bg-[#1F352A] p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-2xl font-semibold text-[#F3EADB]">1. Delivery Details</h2>
        {addresses.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {addresses.slice(0, 3).map((saved) => (
              <button
                key={saved.id}
                type="button"
                onClick={() => handleSelectSaved(saved)}
                className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/45 bg-[#16261E] px-3 py-1 text-[11px] font-semibold text-[#E8C468] transition hover:border-[#E55A2B] hover:text-white"
              >
                <MapPin size={11} /> Use {saved.label || 'Saved'} ({saved.pincode})
              </button>
            ))}
          </div>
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
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#F3EADB]">Mobile / Phone Number *</label>
          <input
            type="tel"
            required
            value={address.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            placeholder="+91 98XXXXXXXX / +1 555..."
            className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-[#F3EADB]">House / Street / Landmark *</label>
          <input
            type="text"
            required
            value={address.street}
            onChange={(e) => onChange('street', e.target.value)}
            placeholder="House no., street, nearby landmark"
            className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#F3EADB]">City / Town *</label>
          <input
            type="text"
            required
            value={address.city}
            onChange={(e) => onChange('city', e.target.value)}
            placeholder="City name"
            className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#F3EADB]">Pincode / Postal ZIP Code *</label>
          <input
            type="text"
            required
            maxLength={12}
            value={address.pincode}
            onChange={(e) => onChange('pincode', e.target.value.toUpperCase())}
            placeholder="274204 / 10001 / SW1A"
            className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
