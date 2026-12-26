import { Droplets, Clock, ShieldCheck } from 'lucide-react';

const CARE_TIPS = [
  {
    icon: Droplets,
    title: 'Hyaluronic Moisture Lock',
    text: 'Every AquaDaily blister pack is cushioned in isotonic saline with tear-film stabilizers.',
  },
  {
    icon: Clock,
    title: 'Safe Wearing Schedule',
    text: 'Wear daily disposables up to 14–16 hours; never sleep in non-extended-wear lenses.',
  },
  {
    icon: ShieldCheck,
    title: 'UV Class 1 Blockade',
    text: 'Filters over 90% UVA and 99% UVB rays entering the cornea during outdoor commutes.',
  },
];

export default function WearCareGuide() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {CARE_TIPS.map((tip) => {
        const Icon = tip.icon;
        return (
          <div key={tip.title} className="rounded-2xl border border-[#355545] bg-[#1F352A] p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#264033] text-[#F3EADB]">
              <Icon size={18} />
            </div>
            <h3 className="mt-3 text-sm font-bold text-[#F3EADB]">{tip.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#CFC4B2]">{tip.text}</p>
          </div>
        );
      })}
    </div>
  );
}
