'use client';

import { useState } from 'react';
import { CalendarCheck, CheckCircle2 } from 'lucide-react';
import { EYE_EXAM_CLINICS } from '../../data/stores';
import { useStore } from '../../context/StoreContext';

const TIME_SLOTS = ['10:30 AM', '11:30 AM', '01:00 PM', '03:30 PM', '05:00 PM', '06:30 PM'];

export default function AppointmentBookingForm({ selectedClinicId }) {
  const { bookAppointment } = useStore();
  const clinic = EYE_EXAM_CLINICS.find((s) => s.id === selectedClinicId) || EYE_EXAM_CLINICS[0];

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    date: '2026-12-28',
    slot: TIME_SLOTS[1],
    examType: 'Comprehensive 3D Refraction (Free)',
  });
  const [confirmed, setConfirmed] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const record = bookAppointment({
      ...form,
      clinicName: clinic.name,
      city: clinic.city,
    });
    setConfirmed(record);
  };

  if (confirmed) {
    return (
      <div className="rounded-3xl border border-[#D4AF37]/45 bg-[#1F352A] p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#2D493B] text-[#E8C468]">
          <CheckCircle2 size={28} />
        </div>
        <h3 className="mt-4 font-luxury text-2xl font-semibold text-gold-gradient">Appointment Confirmed!</h3>
        <p className="mt-2 text-sm text-[#CFC4B2]">
          Booking Reference <span className="font-bold text-[#F3EADB]">{confirmed.id}</span>
        </p>
        <div className="mt-5 rounded-2xl border border-[#355545] bg-[#16261E] p-4 text-left text-xs text-[#F3EADB]">
          <p><strong>Studio:</strong> {confirmed.clinicName}</p>
          <p className="mt-1"><strong>Date &amp; Time:</strong> {confirmed.date} at {confirmed.slot}</p>
          <p className="mt-1"><strong>Exam Type:</strong> {confirmed.examType}</p>
        </div>
        <button
          type="button"
          onClick={() => setConfirmed(null)}
          className="mt-6 rounded-full bg-[#E55A2B] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#FF7F50]"
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-[#D4AF37]/35 bg-[#1F352A] p-6 sm:p-8">
      <h2 className="font-luxury text-xl font-semibold text-[#F3EADB] sm:text-2xl">2. Patient &amp; Slot Details</h2>
      <p className="mt-1 text-xs text-[#CFC4B2]">
        Selected Studio: <strong className="text-[#E8C468]">{clinic.name}</strong>
      </p>

      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#F3EADB]">Full Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Aarav Sharma"
              className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#F3EADB]">Phone Number *</label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 98200 12345"
              className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#F3EADB]">Preferred Date *</label>
            <input
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm text-[#F3EADB] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#F3EADB]">Exam Service</label>
            <select
              value={form.examType}
              onChange={(e) => setForm({ ...form, examType: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-4 py-2.5 text-sm text-[#F3EADB] focus:border-[#D4AF37] focus:outline-none"
            >
              <option>Comprehensive 3D Refraction (Free)</option>
              <option>Contact Lens Fitting &amp; Trial</option>
              <option>Retinal OCT &amp; Pressure Screening</option>
              <option>Progressive Lens Consultation</option>
            </select>
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold text-[#F3EADB]">Select Time Slot</span>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {TIME_SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setForm({ ...form, slot })}
                className={`rounded-xl border py-2 text-xs font-semibold transition ${
                  form.slot === slot
                    ? 'border-[#E55A2B] bg-[#E55A2B] text-white shadow-sm'
                    : 'border-[#355545] bg-[#16261E] text-[#F3EADB] hover:border-[#D4AF37]'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E55A2B] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50]"
        >
          <CalendarCheck size={17} /> Confirm Free Eye Exam
        </button>
      </div>
    </form>
  );
}
