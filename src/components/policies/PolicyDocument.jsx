export default function PolicyDocument({ title, updatedOn, sections }) {
  return (
    <article className="rounded-3xl border border-[#355545] bg-[#1F352A] p-6 sm:p-10">
      <p className="text-xs font-semibold tracking-[0.2em] text-[#F3EADB] uppercase">Eyzora International Policy</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-[#F3EADB] sm:text-4xl">{title}</h1>
      <p className="mt-1 text-xs text-[#CFC4B2]">Last updated: {updatedOn}</p>

      <div className="mt-8 space-y-6 border-t border-[#325040] pt-6">
        {sections.map((sec) => (
          <section key={sec.heading}>
            <h2 className="text-base font-bold text-[#F3EADB]">{sec.heading}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#CFC4B2]">{sec.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
