import { Sparkles, CheckCircle2 } from 'lucide-react';
import Breadcrumb from '../common/Breadcrumb';
import EyewearVisual from '../common/EyewearVisual';

export default function ContactLensHero() {
  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: 'Contact Lenses' }]} />

      <section className="overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-gradient-to-br from-[#233D30] via-[#1B2F25] to-[#16261E] shadow-2xl">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="p-6 sm:p-10 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-3.5 py-1 font-luxury text-[10px] font-bold tracking-widest text-[#E8C468] uppercase">
              <Sparkles size={12} className="text-[#FF7F50]" /> Breathable Silicone Hydrogel
            </span>

            <h1 className="mt-4 font-luxury text-3xl leading-tight font-semibold text-[#F3EADB] sm:text-4xl lg:text-5xl">
              Daily, Monthly &amp;{' '}
              <span className="font-display italic font-semibold text-gold-gradient text-4xl sm:text-5xl">
                Toric Contact Lenses
              </span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#CFC4B2] sm:text-base">
              High oxygen permeability (110+ Dk/t) engineered with hyaluronic moisture lock for 16-hour comfort in warm humid climates and AC office environments worldwide.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {['Separate Left & Right Power', '110–140 Dk/t Oxygen Flow', 'UV Class 1 Blockade'].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#3B5C4B] bg-[#16261E] px-3.5 py-1.5 text-xs font-semibold text-[#F3EADB]"
                >
                  <CheckCircle2 size={13} className="text-[#FF7F50]" /> {item}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center bg-[#F3EADB] p-8 lg:col-span-5 lg:h-full">
            <EyewearVisual shape="contact" className="w-full max-w-[260px]" showShadow={false} />
          </div>
        </div>
      </section>
    </div>
  );
}
