import { ScanEye, ShieldCheck, Sparkles, MapPin } from 'lucide-react';

export default function ExamHeroBanner() {
  return (
    <section className="overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-gradient-to-br from-[#233D30] via-[#1B2F25] to-[#16261E] shadow-2xl">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        {/* Left Copy */}
        <div className="p-6 sm:p-10 lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-3.5 py-1 font-luxury text-[10px] font-bold tracking-widest text-[#E8C468] uppercase">
            <ScanEye size={13} className="text-[#FF7F50]" /> Clinical Optometry
          </span>

          <h1 className="mt-4 font-luxury text-3xl leading-tight font-semibold text-[#F3EADB] sm:text-4xl lg:text-5xl">
            Schedule Your 12-Step{' '}
            <span className="font-display italic font-semibold text-gold-gradient text-4xl sm:text-5xl">
              Digital Eye Exam
            </span>
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-[#CFC4B2] sm:text-base">
            Conducted by certified optometrists using German wavefront autorefractors and non-contact retinal scanners. Zero exam fee with any frame purchase.
          </p>

          {/* HIGHLIGHTED LOCATION NOTICE */}
          <div className="mt-5 rounded-2xl border-2 border-[#E55A2B]/85 bg-gradient-to-r from-[#2D1F18] via-[#242E23] to-[#192D23] p-4 shadow-lg shadow-[#E55A2B]/15">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E55A2B] text-white shadow-md">
                <MapPin size={16} />
              </span>
              <div>
                <span className="inline-block rounded-full bg-[#F3EADB] px-2.5 py-0.5 font-luxury text-[10px] font-bold tracking-wider text-[#16261E] uppercase">
                  Clinic Availability Notice
                </span>
                <p className="mt-1.5 text-sm font-extrabold text-[#FFD79A] sm:text-base">
                  Only available in Rudrapur, Deoria, Uttar Pradesh
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#E7DED0]">
                  In-person eye exams &amp; walk-in vision checkups are exclusively offered at our Rudrapur (Deoria), U.P. studio.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B5C4B] bg-[#16261E] px-3.5 py-1.5 text-xs font-semibold text-[#E8C468]">
              <ShieldCheck size={14} className="text-[#FF7F50]" /> 0.01D Rx Precision
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B5C4B] bg-[#16261E] px-3.5 py-1.5 text-xs font-semibold text-[#F3EADB]">
              <Sparkles size={14} className="text-[#E8C468]" /> 25-Min In-Studio Session
            </span>
          </div>
        </div>

        {/* Right /home-images/test.png Visual */}
        <div className="relative aspect-[4/3] w-full overflow-hidden lg:col-span-6 lg:aspect-auto lg:h-full lg:min-h-[380px]">
          <img
            src="/home-images/test.png"
            alt="Optometrist performing 3D digital eye exam at Eyzora Rudrapur Deoria studio"
            className="h-full w-full object-cover object-top"
          />
          <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#1B2F25]/70 via-transparent to-transparent lg:block" />
        </div>
      </div>
    </section>
  );
}
