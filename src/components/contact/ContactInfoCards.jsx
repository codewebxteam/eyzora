'use client';

import { Phone, Mail, MessageCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function ContactInfoCards() {
  const { websiteConfig } = useStore();
  const phone = websiteConfig?.studioPhone || '+91 22 4890 2210';
  const telHref = `tel:${phone.replace(/[^\d+]/g, '')}`;
  const hours = websiteConfig?.studioHours || 'Mon–Sun, 10 AM – 8:00 PM IST';
  const waNum = (websiteConfig?.whatsappNumber || '919820044120').replace(/\D/g, '');
  const waMsg =
    websiteConfig?.whatsappMessage ||
    'Hello Eyzora International, I need help with eyewear or prescription.';
  const waHref = `https://wa.me/${waNum}?text=${encodeURIComponent(waMsg)}`;
  const email = websiteConfig?.studioEmail || 'care@eyzorainternational.com';

  return (
    <div className="grid gap-5 md:grid-cols-3">
      <div className="flex flex-col justify-between rounded-2xl border border-[#355545] bg-[#1F352A] p-6">
        <div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#264033] text-[#F3EADB]">
            <Phone size={18} />
          </div>
          <h2 className="mt-3 text-sm font-bold text-[#F3EADB]">Call Optician Desk</h2>
          <p className="mt-1 text-sm font-semibold text-[#F3EADB]">{phone}</p>
          <p className="mt-0.5 text-xs text-[#CFC4B2]">{hours}</p>
        </div>
        <a
          href={telHref}
          className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF7F50] to-[#2D493B] px-4 py-2 text-xs font-semibold text-white hover:brightness-110"
        >
          <Phone size={13} /> Call Now
        </a>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-[#355545] bg-[#1F352A] p-6">
        <div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#264033] text-[#F3EADB]">
            <MessageCircle size={18} />
          </div>
          <h2 className="mt-3 text-sm font-bold text-[#F3EADB]">WhatsApp Rx &amp; Order Support</h2>
          <p className="mt-1 text-sm font-semibold text-[#F3EADB]">+{waNum}</p>
          <p className="mt-0.5 text-xs text-[#CFC4B2]">Send Rx photo or ask about order tracking</p>
        </div>
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#2D493B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#21372C]"
        >
          <MessageCircle size={13} /> Chat on WhatsApp
        </a>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-[#355545] bg-[#1F352A] p-6">
        <div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#264033] text-[#F3EADB]">
            <Mail size={18} />
          </div>
          <h2 className="mt-3 text-sm font-bold text-[#F3EADB]">Email Concierge</h2>
          <p className="mt-1 text-sm font-semibold text-[#F3EADB]">{email}</p>
          <p className="mt-0.5 text-xs text-[#CFC4B2]">Replies within 4 business hours</p>
        </div>
        <a
          href={`mailto:${email}`}
          className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#3B5C4B] px-4 py-2 text-xs font-semibold text-[#F3EADB] hover:border-[#2D493B]"
        >
          <Mail size={13} /> Send Email
        </a>
      </div>
    </div>
  );
}
