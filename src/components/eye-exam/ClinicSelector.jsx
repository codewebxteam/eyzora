'use client';

import { MapPin, Clock, Phone, UserCheck, Sparkles } from 'lucide-react';
import { EYE_EXAM_CLINICS } from '../../data/stores';

export default function ClinicSelector({ selectedClinicId, onSelect }) {
  return (
    <div className="space-y-3">
      <h2 className="font-luxury text-xl font-semibold text-[#F3EADB] sm:text-2xl">1. Eye Exam Studio Location</h2>
      <div className="rounded-2xl border border-[#FF7F50]/60 bg-[#2A1E19] px-4 py-3 text-xs text-[#FFD79A]">
        <p className="inline-flex items-center gap-1.5 font-bold">
          <Sparkles size={13} className="text-[#FF7F50]" /> Only available in Rudrapur, Deoria, Uttar Pradesh
        </p>
      </div>
      <div className="space-y-3">
        {EYE_EXAM_CLINICS.map((store) => {
          const active = store.id === selectedClinicId;
          return (
            <button
              key={store.id}
              type="button"
              onClick={() => onSelect(store.id)}
              className={`w-full rounded-2xl border p-5 text-left transition ${
                active
                  ? 'border-[#D4AF37] bg-[#2D493B] ring-1 ring-[#D4AF37] shadow-lg'
                  : 'border-[#355545] bg-[#1F352A] hover:border-[#D4AF37]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#E55A2B] px-3 py-0.5 text-[11px] font-bold text-white">
                  {store.city}
                </span>
                <span className={`text-xs font-bold ${active ? 'text-[#E8C468]' : 'text-[#CFC4B2]'}`}>
                  {active ? 'Selected Studio ✓' : 'Select Studio'}
                </span>
              </div>
              <h3 className="mt-2.5 text-base font-bold text-[#F3EADB]">{store.name}</h3>
              <div className="mt-2 space-y-1 text-xs text-[#CFC4B2]">
                <p className="flex items-center gap-1.5">
                  <MapPin size={13} className="text-[#E8C468]" /> {store.address}
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock size={13} className="text-[#E8C468]" /> {store.hours}
                </p>
                <p className="flex items-center gap-1.5">
                  <UserCheck size={13} className="text-[#FF7F50]" /> {store.leadOptometrist}
                </p>
                <p className="flex items-center gap-1.5">
                  <Phone size={13} className="text-[#E8C468]" /> {store.phone}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
