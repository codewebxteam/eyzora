import { MessageCircle } from 'lucide-react';

export default function WhatsAppWidget() {
  return (
    <a
      href="https://wa.me/919820044120?text=Hello%20Eyzora%20International%2C%20I%20would%20like%20assistance%20with%20eyewear%20or%20prescription."
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FF7F50]/60 bg-[#1F352A] text-[#F3EADB] shadow-xl transition hover:-translate-y-0.5 hover:border-[#FF7F50] hover:bg-[#E55A2B] hover:text-white sm:right-5 sm:bottom-5 sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-3 sm:text-xs sm:font-bold"
    >
      <MessageCircle size={19} className="text-[#FF7F50] sm:text-current" />
      <span className="hidden sm:inline">WhatsApp Rx Support</span>
    </a>
  );
}
