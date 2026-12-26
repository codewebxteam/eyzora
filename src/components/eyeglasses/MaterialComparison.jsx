import { Feather, Layers, ShieldCheck } from 'lucide-react';

const MATERIALS = [
  {
    icon: Feather,
    name: 'Japanese Beta-Titanium',
    weight: '9g – 11g',
    detail: 'Hypoallergenic, corrosion-proof & spring-flex comfort for 12+ hour daily wear.',
  },
  {
    icon: Layers,
    name: 'Italian Mazzucchelli Acetate',
    weight: '18g – 22g',
    detail: 'Plant-based cellulose cured for 6 months with custom engraved inner wire cores.',
  },
  {
    icon: ShieldCheck,
    name: 'Rimless & Half-Rim',
    weight: '9g – 14g',
    detail: 'Barely-there architectural aesthetics paired with shatter-resistant 1.60+ lenses.',
  },
];

export default function MaterialComparison() {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      {MATERIALS.map((mat) => {
        const Icon = mat.icon;
        return (
          <div
            key={mat.name}
            className="rounded-2xl border border-[#D4AF37]/30 bg-[#1F352A] p-5 transition hover:border-[#D4AF37]"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#16261E] text-[#E8C468]">
                <Icon size={18} />
              </span>
              <span className="rounded-full bg-[#16261E] px-3 py-1 text-[11px] font-bold text-[#FF7F50]">
                {mat.weight}
              </span>
            </div>
            <h2 className="mt-3.5 font-luxury text-base font-bold text-[#F3EADB]">{mat.name}</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#CFC4B2]">{mat.detail}</p>
          </div>
        );
      })}
    </section>
  );
}
