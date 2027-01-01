'use client';

import { useState, useEffect } from 'react';
import { Compass } from 'lucide-react';

export const HOME_SECTIONS = [
  { id: 'hero', num: '00', label: 'Hero' },
  { id: 'offers', num: '01', label: 'Offers' },
  { id: 'products', num: '02', label: 'Products' },
  { id: 'atelier-campaigns', num: '03', label: 'Campaigns' },
  { id: 'categories', num: '04', label: 'Categories' },
  { id: 'shop-by-frame', num: '05', label: 'Frames' },
  { id: 'contact-lenses', num: '06', label: 'Contact Lenses' },
  { id: 'kids-and-screen', num: '07', label: 'Kids & Screen' },
  { id: 'visual-stories', num: '08', label: 'Spotlight' },
  { id: 'wear-the-trend', num: '09', label: 'Trends' },
  { id: 'featured-products', num: '10', label: 'Featured' },
  { id: 'sun-and-street', num: '11', label: 'Street & Sun' },
  { id: 'editorial-filmstrip', num: '12', label: 'Filmstrip' },
  { id: 'visual-moods', num: '13', label: 'Style Posters' },
  { id: 'lookbook', num: '14', label: 'Lookbook' },
  { id: 'material-craft', num: '15', label: 'Craft' },
  { id: 'frame-archetypes', num: '16', label: 'Archetypes' },
  { id: 'face-shape-guide', num: '17', label: 'Fit Guide' },
  { id: 'eyzora-store', num: '18', label: 'Eyzora Store' },
  { id: 'testimonials', num: '19', label: 'Reviews' },
  { id: 'why-eyzora', num: '20', label: 'Why Eyzora' },
  { id: 'newsletter', num: '21', label: 'Club Offer' },
];

export default function SectionDirectoryBar() {
  const [activeId, setActiveId] = useState('offers');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: [0.08, 0.25, 0.5] }
    );

    HOME_SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
      setActiveId(id);
    }
  };

  return (
    <div
      aria-label="Home Page Section Directory"
      className="sticky top-14 z-30 border-b border-[#D4AF37]/40 bg-[#121F18]/95 px-3 py-2 shadow-md backdrop-blur-md sm:top-16 sm:px-6"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-2.5">
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#1F352A] px-3 py-1 font-luxury text-[10px] font-bold tracking-wider text-[#E8C468] uppercase md:inline-flex">
          <Compass size={12} className="text-[#FF7F50]" /> Sections
        </span>

        {/* Horizontally Scrollable Section Index */}
        <div className="flex flex-1 items-center gap-1.5 overflow-x-auto py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {HOME_SECTIONS.map((sec) => {
            const active = activeId === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => jumpToSection(sec.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                  active
                    ? 'bg-[#E55A2B] text-white shadow-sm shadow-[#E55A2B]/35'
                    : 'border border-[#355545] bg-[#192C23] text-[#CFC4B2] hover:border-[#D4AF37]/60 hover:text-[#E8C468]'
                }`}
              >
                <span className={`font-mono text-[10px] ${active ? 'text-[#FFE2C8]' : 'text-[#E8C468]'}`}>
                  {sec.num}
                </span>
                <span>{sec.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
