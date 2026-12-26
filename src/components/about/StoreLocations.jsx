import Link from 'next/link';
import { MapPin, Clock, Phone } from 'lucide-react';
import { OPTICAL_STORES } from '../../data/stores';
import SectionHeading from '../common/SectionHeading';

export default function StoreLocations() {
  return (
    <section id="stores" className="space-y-6">
      <SectionHeading
        eyebrow="Boutique Studios"
        title="Visit an Eyzora Optical Lounge"
        subtitle="Walk in for ultrasonic frame cleaning, nose-pad tuning, or a complimentary 3D eye test."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {OPTICAL_STORES.map((store) => (
          <div key={store.id} className="flex flex-col justify-between rounded-3xl border border-[#355545] bg-[#1F352A] p-6">
            <div>
              <span className="rounded-full bg-[#264033] px-3 py-1 text-[11px] font-bold text-[#F3EADB]">
                {store.city}
              </span>
              <h3 className="mt-3 text-base font-bold text-[#F3EADB]">{store.name}</h3>
              <div className="mt-3 space-y-1.5 text-xs text-[#CFC4B2]">
                <p className="flex items-start gap-1.5">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-[#F3EADB]" /> {store.address}
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock size={14} className="shrink-0 text-[#F3EADB]" /> {store.hours}
                </p>
                <p className="flex items-center gap-1.5">
                  <Phone size={14} className="shrink-0 text-[#F3EADB]" /> {store.phone}
                </p>
              </div>
            </div>

            <Link
              href="/eye-exam"
              className="mt-5 block rounded-full border border-[#2D493B] bg-[#1F352A] py-2.5 text-center text-xs font-semibold text-[#F3EADB] transition hover:bg-[#2D493B] hover:text-white"
            >
              Book Studio Exam
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
