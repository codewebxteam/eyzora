'use client';

import { useState, useEffect } from 'react';
import { Compass } from 'lucide-react';

export const HOME_SECTIONS = [
  { id: 'hero', num: '00', label: 'Hero' },
  { id: 'products', num: '01', label: 'Products' },
  { id: 'categories', num: '02', label: 'Categories' },
  { id: 'atelier-campaigns', num: '03', label: 'Campaigns' },
  { id: 'wear-the-trend', num: '04', label: 'Trends' },
  { id: 'offers', num: '05', label: 'Offers' },
  { id: 'contact-lenses', num: '06', label: 'Contact Lenses' },
  { id: 'kids-and-screen', num: '07', label: 'Kids & Screen' },
  { id: 'visual-stories', num: '08', label: 'Spotlight' },
  { id: 'sun-and-street', num: '09', label: 'Street & Sun' },
  { id: 'featured-products', num: '10', label: 'Featured' },
  { id: 'visual-moods', num: '11', label: 'Style Posters' },
  { id: 'editorial-filmstrip', num: '12', label: 'Filmstrip' },
  { id: 'lookbook', num: '13', label: 'Lookbook' },
  { id: 'material-craft', num: '14', label: 'Craft' },
  { id: 'frame-archetypes', num: '15', label: 'Archetypes' },
  { id: 'face-shape-guide', num: '16', label: 'Fit Guide' },
  { id: 'eye-exam', num: '17', label: 'Eye Exam' },
  { id: 'testimonials', num: '18', label: 'Reviews' },
  { id: 'why-eyzora', num: '19', label: 'Why Eyzora' },
  { id: 'newsletter', num: '20', label: 'Club Offer' },
];

export default function SectionDirectoryBar() {
  const [activeId, setActiveId] = useState('products');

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
