'use client';

import { useState } from 'react';
import { MapPin, Plus, Trash2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function SavedAddresses() {
  const { addresses, addAddress, removeAddress } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    label: 'Work',
    fullName: '',
    phone: '',
    street: '',
    city: '',
    pincode: '',
  });

  const handleSave = (e) => {
    e.preventDefault();
    addAddress({ ...form, isDefault: addresses.length === 0 });
    setShowForm(false);
    setForm({ label: 'Work', fullName: '', phone: '', street: '', city: '', pincode: '' });
  };

  return (
    <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MapPin size={18} className="text-[#FF7F50]" />
          <h2 className="font-display text-2xl font-semibold text-[#F3EADB]">Saved Delivery Addresses</h2>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#2D493B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#21372C]"
        >
          <Plus size={14} /> Add Address
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className="mt-5 grid gap-3 rounded-2xl border border-[#355545] bg-[#16261E] p-4 sm:grid-cols-3">
          <input
            type="text"
            required
            placeholder="Label (Home / Office)"
            value={form.label}
            onChange={(e) => setForm({ ...form, label: e.target.value })}
            className="rounded-xl border border-[#3B5C4B] bg-[#1F352A] px-3 py-2 text-xs"
          />
          <input
            type="text"
            required
            placeholder="Full Name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="rounded-xl border border-[#3B5C4B] bg-[#1F352A] px-3 py-2 text-xs"
          />
          <input
            type="tel"
            required
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="rounded-xl border border-[#3B5C4B] bg-[#1F352A] px-3 py-2 text-xs"
          />
          <input
            type="text"
            required
            placeholder="Street Address"
            value={form.street}
            onChange={(e) => setForm({ ...form, street: e.target.value })}
            className="rounded-xl border border-[#3B5C4B] bg-[#1F352A] px-3 py-2 text-xs sm:col-span-2"
          />
          <div className="flex gap-2">
            <input
              type="text"
              required
              placeholder="City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="w-1/2 rounded-xl border border-[#3B5C4B] bg-[#1F352A] px-3 py-2 text-xs"
            />
            <input
              type="text"
              required
              maxLength={6}
              placeholder="Pincode"
              value={form.pincode}
              onChange={(e) => setForm({ ...form, pincode: e.target.value })}
              className="w-1/2 rounded-xl border border-[#3B5C4B] bg-[#1F352A] px-3 py-2 text-xs"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-[#2D493B] px-4 py-2 text-xs font-semibold text-white sm:col-span-3 sm:w-fit"
          >
            Save Address
          </button>
        </form>
      )}

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {addresses.map((addr) => (
          <div key={addr.id} className="flex items-start justify-between rounded-2xl border border-[#355545] bg-[#16261E] p-4">
            <div className="text-xs">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#264033] border border-[#E5D3A8] px-2.5 py-0.5 text-[10px] font-bold text-[#F3EADB]">
                  {addr.label}
                </span>
                {addr.isDefault && <span className="text-[10px] font-semibold text-[#F3EADB]">Default</span>}
              </div>
              <p className="mt-2 font-bold text-[#F3EADB]">{addr.fullName}</p>
              <p className="mt-0.5 text-[#CFC4B2]">{addr.street}</p>
              <p className="text-[#CFC4B2]">
                {addr.city} — {addr.pincode} · {addr.phone}
              </p>
            </div>
            <button
              type="button"
              onClick={() => removeAddress(addr.id)}
              aria-label="Delete address"
              className="text-[#9BB0A3] hover:text-red-600"
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
