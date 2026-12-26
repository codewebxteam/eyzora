import Link from 'next/link';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { FOOTER_COLUMNS } from '../../data/navigation';

export default function Footer() {
  return (
    <footer className="border-t border-[#D4AF37]/35 bg-[#121F18] text-[#F3EADB]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <img src="/logo.png" alt="Eyzora International" className="h-16 w-auto object-contain" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F3EADB]/85">
              Eyzora International brings precision prescription eyewear, polarized sunglasses, blue-cut screen protection, and Cash on Delivery across India.
            </p>
            <div className="mt-5 space-y-2 text-xs text-[#F3EADB]/85">
              <p className="flex items-center gap-2">
                <MapPin size={14} className="text-[#E8C468]" />
                Mumbai · Bengaluru · New Delhi Studios
              </p>
              <a href="tel:+912248902210" className="flex items-center gap-2 hover:text-[#FF7F50]">
                <Phone size={14} className="text-[#E8C468]" />
                +91 22 4890 2210 (Call Optician)
              </a>
              <a
                href="https://wa.me/919820044120?text=Hello%20Eyzora%20International%2C%20I%20need%20help%20with%20eyewear%20or%20prescription."
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-[#FF7F50] hover:underline"
              >
                <MessageCircle size={14} />
                Chat on WhatsApp for Rx Help
              </a>
              <p className="flex items-center gap-2">
                <Mail size={14} className="text-[#E8C468]" />
                care@eyzorainternational.com
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-luxury text-xs font-semibold tracking-[0.2em] text-[#E8C468] uppercase">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.path} className="text-sm text-[#F3EADB]/85 transition hover:text-[#FF7F50]">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#F3EADB]/75 sm:flex-row">
          <p>© {new Date().getFullYear()} Eyzora International. All rights reserved.</p>
          <p className="font-luxury text-[11px] tracking-widest text-[#E8C468] uppercase">
            Cash on Delivery · Optician Verified
          </p>
        </div>
      </div>
    </footer>
  );
}
