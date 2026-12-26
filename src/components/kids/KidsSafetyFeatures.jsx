import { ShieldCheck, Smile, Sparkles } from 'lucide-react';

const KIDS_PILLARS = [
  {
    icon: ShieldCheck,
    badge: '180° Flex',
    title: 'Memory TR90 Hinges',
    text: 'Temples bend cleanly outward and snap right back without snapping during playground play.',
  },
  {
    icon: Sparkles,
    badge: 'Polycarbonate',
    title: 'Shatterproof Safety Lenses',
    text: '10x more impact-resistant than regular glass or CR-39 plastic, with free UV400 & Blue-Cut shield.',
  },
  {
    icon: Smile,
    badge: 'Ages 5–13',
    title: 'Soft Silicone Nose Fit',
    text: 'Ergonomic nose saddles prevent red marks and stop frames from slipping during study or sports.',
  },
];

export default function KidsSafetyFeatures() {
  return (
    <section className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        {KIDS_PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#D4AF37]/30 bg-[#1F352A] p-5 transition hover:border-[#D4AF37]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#16261E] text-[#E8C468]">
                  <Icon size={18} />
                </span>
                <span className="rounded-full bg-[#E55A2B] px-3 py-0.5 text-[10px] font-bold text-white uppercase">
                  {item.badge}
                </span>
              </div>
              <h2 className="mt-3.5 font-luxury text-base font-bold text-[#F3EADB]">{item.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#CFC4B2]">{item.text}</p>
            </div>
          );
        })}
      </div>

      {/* Kids Age Sizing Guide */}
      <div className="grid gap-4 rounded-3xl border border-[#D4AF37]/35 bg-[#233D30] p-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#355545] bg-[#16261E] p-4">
          <p className="font-luxury text-xs font-bold tracking-widest text-[#FF7F50] uppercase">Junior Small · Ages 5–8</p>
          <p className="mt-1 text-sm font-bold text-[#F3EADB]">Frame Width: 115–120 mm · Lens: 42–44 mm</p>
          <p className="mt-1 text-xs text-[#CFC4B2]">Compact keyhole bridge with detachable elastic sport band included.</p>
        </div>
        <div className="rounded-2xl border border-[#355545] bg-[#16261E] p-4">
          <p className="font-luxury text-xs font-bold tracking-widest text-[#E8C468] uppercase">Junior Medium · Ages 9–13</p>
          <p className="mt-1 text-sm font-bold text-[#F3EADB]">Frame Width: 121–126 mm · Lens: 45–47 mm</p>
          <p className="mt-1 text-xs text-[#CFC4B2]">Lightweight 11g chassis designed for school classrooms & digital tablets.</p>
        </div>
      </div>
    </section>
  );
}
