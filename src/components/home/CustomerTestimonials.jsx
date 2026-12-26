import { Quote, CheckCircle2, Glasses } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../../data/reviews';
import SectionHeading from '../common/SectionHeading';
import StarRating from '../common/StarRating';

export default function CustomerTestimonials() {
  return (
    <section className="border-t border-[#D9CCB3] bg-[#F3EADB] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Patient Stories"
          title="Trusted by"
          accentWord="Wearers & Optometrists"
          subtitle="Real feedback from customers wearing Eyzora frames and high-index lenses."
          theme="light"
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:pb-4">
          {CUSTOMER_REVIEWS.map((review, idx) => (
            <article
              key={review.id}
              className={`flex flex-col justify-between rounded-3xl border border-[#DFD4C0] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-lg ${
                idx % 2 === 1 ? 'lg:translate-y-4' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <StarRating rating={review.rating} size={13} theme="light" />
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3EADB] text-[#9A6B16]">
                    <Quote size={14} />
                  </span>
                </div>
                <p className="mt-4 font-display text-base leading-relaxed italic text-[#1E3328]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-[#F0E8D8] pt-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs font-bold text-[#2D493B]">{review.customer}</p>
                    {review.verified && <CheckCircle2 size={13} className="text-[#E55A2B]" />}
                  </div>
                  <span className="text-[10px] font-medium text-[#5A6B61]">{review.city}</span>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF6EE] px-2.5 py-1 text-[10px] font-semibold text-[#2D493B]">
                  <Glasses size={11} className="text-[#9A6B16]" /> {review.frameBought}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
