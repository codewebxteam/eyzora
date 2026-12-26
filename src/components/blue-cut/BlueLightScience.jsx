import { Monitor, Moon, EyeOff } from 'lucide-react';

const BENEFITS = [
  {
    icon: Monitor,
    stat: '415–455 nm',
    title: 'Targeted HEV Filtration',
    text: 'Blocks peak high-energy blue-violet spikes emitted by laptops, phones, and LED studio monitors.',
  },
  {
    icon: EyeOff,
    stat: '0% Yellow Cast',
    title: 'Color-True Clarity',
    text: 'Engineered for designers, editors, and coders—whites stay pure crisp white without amber distortion.',
  },
  {
    icon: Moon,
    stat: 'Melatonin Safe',
    title: 'Better Late-Night Sleep',
    text: 'Reduces evening digital eye strain, headaches, and circadian disruption during late screen hours.',
  },
];

export default function BlueLightScience() {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      {BENEFITS.map((b) => {
        const Icon = b.icon;
        return (
          <div
            key={b.title}
            className="rounded-2xl border border-[#D4AF37]/30 bg-[#1F352A] p-5 transition hover:border-[#D4AF37]"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#16261E] text-[#E8C468]">
                <Icon size={18} />
              </span>
              <span className="rounded-full bg-[#E55A2B]/20 px-3 py-1 text-[11px] font-bold text-[#FF7F50]">
                {b.stat}
              </span>
            </div>
            <h2 className="mt-3.5 font-luxury text-base font-bold text-[#F3EADB]">{b.title}</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#CFC4B2]">{b.text}</p>
          </div>
        );
      })}
    </section>
  );
}
