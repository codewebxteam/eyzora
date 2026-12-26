export default function SectionHeading({
  eyebrow,
  title,
  accentWord,
  subtitle,
  align = 'left',
  theme = 'dark',
  action,
}) {
  const centered = align === 'center';
  const isLight = theme === 'light';

  return (
    <div
      className={`flex flex-col gap-4 ${
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-xl'}>
        {eyebrow && (
          <div className={`mb-2.5 flex items-center gap-2.5 ${centered ? 'justify-center' : ''}`}>
            <span className={`h-[1px] w-6 ${isLight ? 'bg-[#B8862D]' : 'bg-[#D4AF37]'}`} />
            <p
              className={`font-luxury text-[11px] font-bold tracking-[0.26em] uppercase ${
                isLight ? 'text-[#9A6B16]' : 'text-[#E8C468]'
              }`}
            >
              {eyebrow}
            </p>
            {centered && <span className={`h-[1px] w-6 ${isLight ? 'bg-[#B8862D]' : 'bg-[#D4AF37]'}`} />}
          </div>
        )}
        <h2
          className={`font-luxury text-2xl font-semibold tracking-wide sm:text-4xl ${
            isLight ? 'text-[#1E3328]' : 'text-[#F3EADB]'
          }`}
        >
          {title}{' '}
          {accentWord && (
            <span
              className={`font-display italic font-semibold text-3xl sm:text-[2.65rem] ${
                isLight
                  ? 'bg-gradient-to-r from-[#9A6B16] via-[#C9962B] to-[#E55A2B] bg-clip-text text-transparent'
                  : 'text-gold-gradient'
              }`}
            >
              {accentWord}
            </span>
          )}
        </h2>
        {subtitle && (
          <p className={`mt-2.5 text-sm leading-relaxed sm:text-base ${isLight ? 'text-[#4C5E54]' : 'text-[#CFC4B2]'}`}>
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
