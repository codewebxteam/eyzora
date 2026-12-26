export default function Badge({ children, variant = 'neutral', className = '' }) {
  const styles = {
    neutral: 'bg-[#2D493B] text-[#F3EADB] border-[#3F6351]',
    dark: 'bg-[#16261E] text-[#F3EADB] border-[#3B5C4B]',
    amber: 'bg-[#E55A2B]/20 text-[#FF7F50] border-[#FF7F50]/40',
    clinical: 'bg-[#2D493B] text-[#F3EADB] border-[#426956]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${
        styles[variant] || styles.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}
