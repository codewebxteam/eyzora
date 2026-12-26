import { Sparkles, CheckCircle2 } from 'lucide-react';
import Breadcrumb from '../common/Breadcrumb';

export default function CollectionHero({
  breadcrumbLabel,
  eyebrow,
  title,
  accentWord,
  subtitle,
  imageSrc,
  imageAlt,
  highlights = [],
}) {
  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: breadcrumbLabel }]} />

      <section className="overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-gradient-to-br from-[#233D30] via-[#1B2F25] to-[#16261E] shadow-2xl">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="p-6 sm:p-10 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-3.5 py-1 font-luxury text-[10px] font-bold tracking-widest text-[#E8C468] uppercase">
              <Sparkles size={12} className="text-[#FF7F50]" /> {eyebrow}
            </span>

            <h1 className="mt-4 font-luxury text-3xl leading-tight font-semibold text-[#F3EADB] sm:text-4xl lg:text-5xl">
              {title}{' '}
              {accentWord && (
                <span className="font-display italic font-semibold text-gold-gradient text-4xl sm:text-5xl">
                  {accentWord}
                </span>
              )}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#CFC4B2] sm:text-base">{subtitle}</p>

            {highlights.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2.5">
                {highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#3B5C4B] bg-[#16261E] px-3.5 py-1.5 text-xs font-semibold text-[#F3EADB]"
                  >
                    <CheckCircle2 size={13} className="text-[#FF7F50]" /> {item}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden lg:col-span-6 lg:aspect-auto lg:h-full lg:min-h-[340px]">
            <img src={imageSrc} alt={imageAlt} className="h-full w-full object-cover object-center" />
            <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#1B2F25]/75 via-transparent to-transparent lg:block" />
          </div>
        </div>
      </section>
    </div>
  );
}
