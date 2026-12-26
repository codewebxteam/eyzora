const STEPS = [
  {
    step: '01',
    title: 'Japanese Beta-Titanium & Mazzucchelli Acetate',
    text: 'Every frame starts with hypoallergenic titanium wire or plant-based cellulose acetate cured for 6 months to prevent warping.',
  },
  {
    step: '02',
    title: 'Freeform Digital Lens Edging',
    text: 'Your lenses are surfaced in our climate-controlled optical lab using German CNC diamond edgers accurate to 0.01 diopter.',
  },
  {
    step: '03',
    title: '7-Point Optometrist Inspection',
    text: 'Before dispatch, an optometrist verifies PD alignment, axis rotation, temple tension, and anti-reflective coating clarity.',
  },
];

export default function CraftsmanshipSteps() {
  return (
    <section className="grid gap-6 md:grid-cols-3">
      {STEPS.map((item) => (
        <div key={item.step} className="rounded-3xl border border-[#355545] bg-[#1F352A] p-6">
          <span className="font-display text-3xl font-bold text-[#FF7F50]">{item.step}</span>
          <h2 className="mt-3 text-lg font-bold text-[#F3EADB]">{item.title}</h2>
          <p className="mt-2 text-xs leading-relaxed text-[#CFC4B2]">{item.text}</p>
        </div>
      ))}
    </section>
  );
}
