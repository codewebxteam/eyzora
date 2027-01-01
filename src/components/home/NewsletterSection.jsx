'use client';

import { useState } from 'react';
import { Mail, CheckCircle2, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import SectionRefTag from './SectionRefTag';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast, websiteConfig } = useStore();
  const clubCode = websiteConfig?.newsletterCouponCode || 'EYZORA20';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    showToast(`Welcome to the Eyzora Optical Club — code ${clubCode} ready!`);
  };

  return (
    <section
      id="newsletter"
      data-section="Private Atelier Club"
      aria-label="Newsletter Subscription"
      className="mx-auto max-w-7xl scroll-mt-28 px-4 py-14 sm:scroll-mt-36 sm:px-6 sm:py-20 lg:px-8"
    >
      <SectionRefTag num="21" label="Private Atelier Club" sectionId="newsletter" />
      {/* Double-Framed Gold Invitation Card */}
      <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-gradient-to-br from-[#233D30] via-[#1C3026] to-[#16261E] p-3 shadow-2xl">
        <div className="rounded-[20px] border border-[#D4AF37]/25 p-6 text-center md:p-10 md:text-left">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="max-w-lg">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#16261E] px-3 py-1 font-luxury text-[11px] font-bold tracking-widest text-[#E8C468] uppercase">
                <Sparkles size={12} className="text-[#FF7F50]" />{' '}
                {websiteConfig?.newsletterBadge || 'Private Atelier Club'}
              </span>
              <h2 className="mt-3 font-luxury text-3xl font-semibold text-gold-gradient">
                {websiteConfig?.newsletterTitle || 'Unlock 20% Off Your First Pair'}
              </h2>
              <p className="mt-2 text-sm text-[#CFC4B2]">
                {websiteConfig?.newsletterSubtitle ||
                  'Receive annual eye-check reminders, early access to limited Japanese titanium drops, and lens care guides.'}
              </p>
            </div>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#16261E] px-6 py-3.5 text-sm font-semibold text-[#F3EADB]">
                <CheckCircle2 size={18} className="text-[#FF7F50]" /> Subscribed! Use code{' '}
                <span className="font-bold text-[#E8C468]">{clubCode}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-1">
                  <Mail size={15} className="absolute top-1/2 left-4 -translate-y-1/2 text-[#E8C468]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full rounded-full border border-[#D4AF37]/40 bg-[#16261E] py-3 pr-4 pl-10 text-sm text-[#F3EADB] placeholder-[#9BB0A3] focus:border-[#FF7F50] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-[#E55A2B] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50]"
                >
                  {websiteConfig?.newsletterCtaText || 'Join Club'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
