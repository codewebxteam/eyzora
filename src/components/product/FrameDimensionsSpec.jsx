import { Ruler } from 'lucide-react';

export default function FrameDimensionsSpec({ dimensions, weightGrams, fit }) {
  const specs = [
    { label: 'Lens Width', value: `${dimensions.lensWidth} mm`, note: 'Horizontal diameter of one lens' },
    { label: 'Nose Bridge', value: `${dimensions.bridge} mm`, note: 'Distance between both lenses' },
    { label: 'Temple Arm', value: `${dimensions.temple} mm`, note: 'Length from hinge to ear tip' },
    { label: 'Total Width', value: `${dimensions.totalWidth} mm`, note: `Recommended for ${fit} faces` },
  ];

  return (
    <section className="rounded-3xl border border-[#355545] bg-[#1F352A] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#325040] pb-4">
        <div className="flex items-center gap-2">
          <Ruler size={18} className="text-[#F3EADB]" />
          <h2 className="font-display text-2xl font-semibold text-[#F3EADB]">Optical Frame Measurements</h2>
        </div>
        <span className="text-xs font-medium text-[#CFC4B2]">
          Stamp Code: {dimensions.lensWidth} □ {dimensions.bridge} — {dimensions.temple} · {weightGrams}g
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {specs.map((spec) => (
          <div key={spec.label} className="rounded-2xl bg-[#16261E] p-4">
            <p className="text-xs font-semibold text-[#CFC4B2] uppercase">{spec.label}</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#F3EADB]">{spec.value}</p>
            <p className="mt-1 text-[11px] text-[#CFC4B2]">{spec.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
