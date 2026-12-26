import Link from 'next/link';
import { CalendarCheck, ScanEye, MapPin, ArrowRight } from 'lucide-react';

const CLINIC_METRICS = [
  { value: '0.01D', label: 'Wavefront Accuracy' },
  { value: '25 Min', label: '12-Step Eye Exam' },
  { value: '₹0 Fee', label: 'With Any Frame' },
];

export default function EyeExamBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-gradient-to-br from-[#233D30] via-[#1B2F25] to-[#16261E] p-7 text-[#F3EADB] shadow-2xl sm:p-12">
        {/* Decorative Clinical Optical Reticle SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 260 260"
          className="pointer-events-none absolute -top-12 -right-12 h-72 w-72 text-[#D4AF37]/12"
        >
          <circle cx="130" cy="130" r="110" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="130" cy="130" r="75" fill="none" stroke="currentColor" strokeWidth="1" />
          <line x1="20" y1="130" x2="240" y2="130" stroke="currentColor" strokeWidth="1" />
          <line x1="130" y1="20" x2="130" y2="240" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-3.5 py-1 font-luxury text-[11px] font-bold tracking-wider text-[#E8C468] uppercase">
              <ScanEye size={14} /> 12-Step Clinical Refraction
            </span>
            <h2 className="mt-4 font-luxury text-3xl font-semibold text-gold-gradient sm:text-4xl">
              Complimentary 3D Digital Eye Exam
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#D8CEBC]">
              Experience ultra-accurate wavefront autorefraction, intraocular pressure screening, and digital pupillary mapping in 25 minutes—walk out with your verified prescription.
            </p>

            {/* Studio City Pills */}
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#E8C468]">
                <MapPin size={14} /> Studios:
              </span>
              {['Mumbai', 'Bengaluru', 'New Delhi'].map((city) => (
                <span
                  key={city}
                  className="rounded-full border border-[#3B5C4B] bg-[#16261E] px-3 py-1 text-[11px] font-medium text-[#F3EADB]"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>

          {/* Right Clinical Metrics Grid + CTA */}
          <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end">
            <div className="grid w-full grid-cols-3 gap-2.5">
              {CLINIC_METRICS.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-[#D4AF37]/30 bg-[#16261E]/90 p-3.5 text-center"
                >
                  <p className="font-display text-2xl font-bold text-[#FF7F50]">{m.value}</p>
                  <p className="mt-0.5 text-[10px] font-medium text-[#CFC4B2]">{m.label}</p>
                </div>
              ))}
            </div>

            <div className="flex w-full flex-col items-start gap-2 sm:flex-row sm:items-center lg:justify-end">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#E8C468]">
                <CalendarCheck size={14} /> Open 7 Days
              </span>
              <Link
                href="/eye-exam"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E55A2B] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50]"
              >
                Reserve Your Slot <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
