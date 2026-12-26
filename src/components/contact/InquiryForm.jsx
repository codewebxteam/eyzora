'use client';

import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function InquiryForm() {
  const { showToast } = useStore();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', topic: 'Prescription Reading Help', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    showToast('Inquiry received! An optometrist will reply shortly.');
  };

  if (sent) {
    return (
      <div className="rounded-3xl border border-[#2D493B]/30 bg-[#1F352A] p-8 text-center">
        <CheckCircle2 size={32} className="mx-auto text-[#F3EADB]" />
        <h3 className="mt-3 font-display text-2xl font-semibold text-[#F3EADB]">Message Sent</h3>
        <p className="mt-1 text-sm text-[#CFC4B2]">Our optical concierge team will respond to {form.email} within 4 hours.</p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setForm({ name: '', email: '', topic: 'Prescription Reading Help', message: '' });
          }}
          className="mt-5 rounded-full bg-[#2D493B] px-5 py-2.5 text-xs font-semibold text-white"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-[#355545] bg-[#1F352A] p-6 sm:p-8">
      <h2 className="font-display text-2xl font-semibold text-[#F3EADB]">Ask an Optician</h2>
      <div className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#F3EADB]">Your Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm focus:border-[#2D493B] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#F3EADB]">Email Address *</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm focus:border-[#2D493B] focus:outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#F3EADB]">Topic</label>
          <select
            value={form.topic}
            onChange={(e) => setForm({ ...form, topic: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm focus:border-[#2D493B] focus:outline-none"
          >
            <option>Prescription Reading Help</option>
            <option>Frame Sizing & PD Question</option>
            <option>Order Status / Lens Warranty</option>
            <option>Corporate Eye Care</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#F3EADB]">Message *</label>
          <textarea
            rows={4}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Share your SPH/CYL query or order ID..."
            className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm focus:border-[#2D493B] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-[#2D493B] px-7 py-3 text-xs font-semibold text-white transition hover:bg-[#21372C]"
        >
          <Send size={14} /> Send Inquiry
        </button>
      </div>
    </form>
  );
}
