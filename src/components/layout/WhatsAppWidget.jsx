import { MessageCircle } from 'lucide-react';

export default function WhatsAppWidget() {
  return (
    <a
      href="https://wa.me/919820044120?text=Hello%20Eyzora%20International%2C%20I%20would%20like%20assistance%20with%20eyewear%20or%20prescription."
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-4 bottom-[86px] z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FF7F50]/60 bg-[#1F352A] text-[#F3EADB] shadow-xl transition hover:-translate-y-0.5 hover:border-[#FF7F50] hover:bg-[#E55A2B] hover:text-white lg:right-5 lg:bottom-5 lg:h-auto lg:w-auto lg:gap-2 lg:px-4 lg:py-3 lg:text-xs lg:font-bold"
    >
      <MessageCircle size={19} className="text-[#FF7F50] sm:text-current" />
      <span className="hidden sm:inline">WhatsApp Rx Support</span>
    </a>
  );
}
