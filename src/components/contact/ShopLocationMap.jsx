import { MapPin, ExternalLink } from 'lucide-react';

export default function ShopLocationMap() {
  return (
    <section className="overflow-hidden rounded-3xl border border-[#355545] bg-[#1F352A]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#325040] px-6 py-4">
        <div className="flex items-center gap-2">
          <MapPin size={18} className="text-[#FF7F50]" />
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#F3EADB]">Flagship Store Location</h2>
            <p className="text-xs text-[#CFC4B2]">14th Road, Pali Hill, Bandra West, Mumbai 400050</p>
          </div>
        </div>
        <a
          href="https://maps.google.com/?q=Pali+Hill+Bandra+West+Mumbai"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#2D493B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#21372C]"
        >
          Open in Google Maps <ExternalLink size={13} />
        </a>
      </div>

      <div className="h-72 w-full bg-[#EFECE4]">
        <iframe
          title="Eyzora International Flagship Location"
          src="https://www.openstreetmap.org/export/embed.html?bbox=72.8205%2C19.0545%2C72.8375%2C19.0675&layer=mapnik"
          className="h-full w-full border-0"
          loading="lazy"
        />
      </div>
    </section>
  );
}
