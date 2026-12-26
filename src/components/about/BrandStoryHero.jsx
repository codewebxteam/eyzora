export default function BrandStoryHero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-gradient-to-br from-[#233D30] via-[#1B2F25] to-[#16261E] p-8 text-[#F3EADB] shadow-2xl sm:p-12">
      <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#D4AF37]/12 blur-3xl" />
      <p className="font-luxury text-xs font-bold tracking-[0.22em] text-[#E8C468] uppercase">
        Our Optical Philosophy
      </p>
      <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold text-[#F3EADB] sm:text-5xl">
        Where Ophthalmic Science Meets <span className="italic text-[#FF7F50]">Architectural Craft.</span>
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#CFC4B2] sm:text-base">
        Founded on clinical optometry and industrial frame design, Eyzora International eliminates the compromise between prescription accuracy, featherweight comfort, and timeless design.
      </p>
    </section>
  );
}
