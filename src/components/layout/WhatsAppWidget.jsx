'use client';

import { useEffect, useState } from 'react';
import { Download, X, Share } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const DEFAULT_WHATSAPP_NUMBER = '919820044120';
const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Eyzora International! I'm browsing your eyewear store and would love help choosing frames, checking lens power, or tracking my order.";

function RealWhatsAppIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.002 2.667C8.636 2.667 2.667 8.636 2.667 16c0 2.353.615 4.65 1.784 6.674L2.548 29.6l7.095-1.86A13.277 13.277 0 0 0 16.002 29.333c7.365 0 13.331-5.969 13.331-13.333 0-7.364-5.966-13.333-13.331-13.333Zm7.779 18.894c-.325.915-1.894 1.751-2.611 1.855-.694.104-1.576.148-2.547-.161-.588-.188-1.345-.438-2.312-.855-4.069-1.758-6.726-5.844-6.929-6.115-.203-.271-1.653-2.201-1.653-4.198 0-1.997 1.045-2.978 1.416-3.384.371-.406.809-.508 1.079-.508.27 0 .54.003.776.014.249.012.583-.094.911.694.337.808 1.147 2.796 1.248 2.999.101.203.168.44.034.71-.135.27-.202.44-.405.676-.202.237-.426.529-.608.71-.202.203-.413.423-.177.829.236.405 1.05 1.733 2.256 2.809 1.549 1.381 2.855 1.81 3.261 2.012.405.203.642.169.878-.101.236-.271 1.013-1.182 1.283-1.588.27-.405.54-.338.911-.203.372.135 2.362 1.114 2.767 1.317.405.203.675.304.776.473.101.169.101.98-.224 1.895Z" />
    </svg>
  );
}

export default function WhatsAppWidget() {
  const { websiteConfig } = useStore();
  const waNumber = (websiteConfig?.whatsappNumber || DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, '');
  const waMessage = websiteConfig?.whatsappMessage || DEFAULT_WHATSAPP_MESSAGE;
  const whatsappUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;

  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showManualHint, setShowManualHint] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const standalone =
      window.matchMedia?.('(display-mode: standalone)')?.matches ||
      window.navigator?.standalone === true;
    if (standalone) {
      setIsInstalled(true);
    }

    const ua = window.navigator.userAgent || '';
    setIsIOS(/iPad|iPhone|iPod/.test(ua) && !window.MSStream);

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setShowManualHint(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      try {
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          setIsInstalled(true);
        }
      } catch {
        // ignore aborted install prompt
      }
      setDeferredPrompt(null);
      return;
    }

    setShowManualHint((prev) => !prev);
  };

  return (
    <div className="pointer-events-none fixed right-3 bottom-[84px] z-40 flex flex-col items-end gap-1.5 lg:right-5 lg:bottom-5 lg:gap-2">
      {/* Compact Browser Install Guide Popover (Fallback if browser blocks native prompt or on iOS) */}
      {showManualHint && !isInstalled && (
        <div className="pointer-events-auto relative mb-0.5 w-60 rounded-2xl border border-[#D4AF37]/60 bg-[#121F18]/95 p-3 text-[11px] leading-relaxed text-[#F3EADB] shadow-2xl backdrop-blur-md">
          <button
            type="button"
            onClick={() => setShowManualHint(false)}
            aria-label="Close install hint"
            className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full text-[#CFC4B2] hover:bg-[#1F352A] hover:text-white"
          >
            <X size={12} />
          </button>
          <p className="font-luxury text-[10px] font-bold tracking-wider text-[#E8C468] uppercase">
            Install Eyzora App
          </p>
          {isIOS ? (
            <p className="mt-1 text-[#D8CEBC]">
              Tap <Share size={11} className="inline text-[#FF7F50]" /> <strong>Share</strong> in Safari, then choose{' '}
              <strong>Add to Home Screen</strong>.
            </p>
          ) : (
            <p className="mt-1 text-[#D8CEBC]">
              Open browser menu (<strong>⋮</strong>) and tap <strong>Install app</strong> /{' '}
              <strong>Add to Home screen</strong>.
            </p>
          )}
        </div>
      )}

      {/* 1. Compact Floating Web App Install Pill */}
      {!isInstalled && (
        <button
          type="button"
          onClick={handleInstallClick}
          aria-label="Install Eyzora Web App"
          className="pointer-events-auto inline-flex h-8 items-center gap-1.5 rounded-full border border-[#D4AF37]/65 bg-[#16261E]/95 px-2.5 text-[10.5px] font-bold text-[#E8C468] shadow-lg backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#E55A2B] hover:bg-[#1F352A] hover:text-white sm:h-9 sm:px-3 sm:text-[11.5px]"
        >
          <Download size={12} className="shrink-0 text-[#FF7F50]" />
          <span>Install App</span>
        </button>
      )}

      {/* 2. Compact Floating Real WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Eyzora on WhatsApp"
        className="pointer-events-auto inline-flex h-9 items-center gap-1.5 rounded-full border border-[#6EE79E]/45 bg-[#25D366] px-3 text-[11px] font-bold text-white shadow-[0_8px_22px_rgba(37,211,102,0.35)] transition hover:-translate-y-0.5 hover:bg-[#1EBE57] sm:h-10 sm:gap-2 sm:px-3.5 sm:text-xs"
      >
        <RealWhatsAppIcon className="h-4 w-4 shrink-0 text-white" />
        <span>WhatsApp</span>
        <span className="hidden sm:inline">Support</span>
      </a>
    </div>
  );
}
