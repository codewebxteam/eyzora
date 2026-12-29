'use client';

export default function SectionRefTag({ num, label, theme = 'dark' }) {
  const isLight = theme === 'light';

  return (
    <div className="mb-2.5 flex items-center gap-2">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9.5px] font-bold tracking-widest uppercase ${
          isLight
            ? 'border-[#D4AF37]/50 bg-white/80 text-[#16261E]'
            : 'border-[#D4AF37]/35 bg-[#16261E]/80 text-[#E8C468]'
        }`}
      >
        <span className="font-mono text-[#E55A2B]">{num}</span>
        <span>·</span>
        <span>{label}</span>
      </span>
    </div>
  );
}
