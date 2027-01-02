'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Globe,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Plus,
  Trash2,
  RotateCcw,
} from 'lucide-react';
import {
  adminFetchSetting,
  adminSaveSetting,
  adminFetchProducts,
  adminFetchMediaLibrary,
  DEFAULT_WEBSITE_CONFIG,
} from '../../../lib/adminStore';
import MediaSyncBanner from './MediaSyncBanner';
import {
  SectionImageControl,
  BannerConfigEditor,
  PosterListEditor,
  adminInputClass,
} from './SectionEditors';

const WEB_UI_TABS = [
  { id: 'hero', num: '00', label: 'Hero & Glasses', path: '/#hero' },
  { id: 'offers', num: '01', label: 'Offers & Duo Poster', path: '/#offers' },
  { id: 'products', num: '02', label: 'Products Strip', path: '/#products' },
  { id: 'atelier', num: '03', label: 'Atelier Campaigns', path: '/#atelier-campaigns' },
  { id: 'categories', num: '04', label: 'Categories & Cards', path: '/#categories' },
  { id: 'frames', num: '05', label: 'Shop by Frame', path: '/#shop-by-frame' },
  { id: 'contactlenses', num: '06', label: 'Contact Lenses & Sun', path: '/#contact-lenses' },
  { id: 'kidsscreen', num: '07', label: 'Kids & Screen', path: '/#kids-and-screen' },
  { id: 'spotlight', num: '08', label: 'Visual Spotlight', path: '/#visual-stories' },
  { id: 'trend', num: '09', label: 'Wear The Trend', path: '/#wear-the-trend' },
  { id: 'featured', num: '10', label: 'Featured Frames', path: '/#featured-products' },
  { id: 'streetsun', num: '11', label: 'Street & Sun', path: '/#sun-and-street' },
  { id: 'filmstrip', num: '12', label: 'Optical Filmstrip', path: '/#editorial-filmstrip' },
  { id: 'moods', num: '13', label: 'Style Mood & Mirror', path: '/#visual-moods' },
  { id: 'lookbook', num: '14', label: 'Model Lookbook', path: '/#lookbook' },
  { id: 'craft', num: '15', label: 'Craft & Packaging', path: '/#material-craft' },
  { id: 'archetypes', num: '16', label: 'Style Archetypes', path: '/#frame-archetypes' },
  { id: 'fitguide', num: '17', label: 'Fit Guide', path: '/#face-shape-guide' },
  { id: 'eyzorastore', num: '18', label: 'Eyzora Store', path: '/#eyzora-store' },
  { id: 'reviews', num: '19', label: 'Patient Stories', path: '/#testimonials' },
  { id: 'whyeyzora', num: '20', label: 'Why Eyzora', path: '/#why-eyzora' },
  { id: 'newsletter', num: '21', label: 'Club Offer', path: '/#newsletter' },
  { id: 'founder', num: '22', label: 'About & Founder', path: '/about' },
  { id: 'vlog', num: '23', label: 'SEO Vlog Articles', path: '/vlog' },
  { id: 'brand', num: '24', label: 'Store Contact, WA & Brand', path: '/' },
];

const RESET_KEYS_BY_TAB = {
  hero: ['heroMediaMode', 'heroVideo', 'heroTagline', 'heroPrimaryCta', 'heroPrimaryHref', 'heroSecondaryCta', 'heroSecondaryHref', 'heroWearersLabel', 'heroWearersCount', 'heroSlides', 'heroGlassCards'],
  offers: ['offersEyebrow', 'offersTitle', 'offersAccent', 'offersSubtitle', 'duoOfferBanner'],
  products: ['announcementText', 'productsHeading', 'productsAccent', 'productsCtaLabel'],
  atelier: ['atelierPosters'],
  categories: ['categoryEyebrow', 'categoryTitle', 'categoryAccent', 'enabledCategories', 'categoryCards'],
  frames: ['frameEyebrow', 'frameTitle', 'frameAccent', 'frameTypeCards'],
  contactlenses: ['contactLensesEyebrow', 'contactLensesTitle', 'contactLensesAccent', 'contactLensesSubtitle', 'contactLensItems', 'sunDriveBanner'],
  kidsscreen: ['kidsScreenPosters'],
  spotlight: ['spotlightTitle', 'spotlightAccent', 'storyPosters'],
  trend: ['trendTitle', 'trendAccent', 'trendCards'],
  featured: ['featuredEyebrow', 'featuredTitle', 'featuredAccent', 'featuredProductIds'],
  streetsun: ['streetSunTitle', 'streetSunAccent', 'streetSunCtaLabel', 'streetSunCards'],
  filmstrip: ['filmstripTitle', 'filmstripAccent', 'filmstripPosters'],
  moods: ['moodMainPoster', 'moodSideCards', 'coastalMirrorBanner'],
  lookbook: ['lookbookEyebrow', 'lookbookTitle', 'lookbookAccent', 'lookbookSubtitle', 'lookbookItems'],
  craft: ['craftPanels'],
  archetypes: ['archetypesTitle', 'archetypesAccent', 'archetypeCards'],
  fitguide: ['fitEyebrow', 'fitTitle', 'fitAccent', 'fitSubtitle', 'fitBgImage', 'fitMatchImages'],
  eyzorastore: ['storeEyebrow', 'storeTitle', 'storeAccent', 'storeSubtitle', 'storeLocationBadge', 'storeNotice', 'storeHoursText', 'storeCtaPrimaryLabel', 'storeCtaSecondaryLabel', 'storeHighlights', 'storeGallery'],
  reviews: ['reviewsEyebrow', 'reviewsTitle', 'reviewsAccent', 'reviewsSubtitle', 'testimonials'],
  whyeyzora: ['whyEyebrow', 'whyTitleLine1', 'whyTitleLine2', 'whyPillars'],
  newsletter: ['newsletterBadge', 'newsletterTitle', 'newsletterSubtitle', 'newsletterCouponCode', 'newsletterCtaText'],
  founder: ['aboutFounder'],
  vlog: ['vlogPosts'],
  brand: ['brandLogoUrl', 'brandTagline', 'footerSummary', 'studioAddress', 'studioHours', 'studioPhone', 'studioEmail', 'whatsappNumber', 'whatsappMessage'],
};

export default function WebsiteContentManager() {
  const [config, setConfig] = useState(DEFAULT_WEBSITE_CONFIG);
  const [products, setProducts] = useState([]);
  const [mediaLib, setMediaLib] = useState({ items: {} });
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [featuredSearch, setFeaturedSearch] = useState('');
  const [savedToast, setSavedToast] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminFetchSetting('website', DEFAULT_WEBSITE_CONFIG).then(setConfig);
    adminFetchProducts().then(setProducts);
    adminFetchMediaLibrary().then((d) => d && setMediaLib(d));
  }, []);

  const mediaItems = useMemo(
    () =>
      Object.values(mediaLib?.items || {}).filter((item) => item?.url?.startsWith('https://')),
    [mediaLib]
  );

  const currentTab = WEB_UI_TABS[activeTabIdx] || WEB_UI_TABS[0];

  const notifySaved = (msg) => {
    setSavedToast(msg);
    setTimeout(() => setSavedToast(''), 3000);
  };

  const handleSave = async (e) => {
    e?.preventDefault();
    setSaving(true);
    try {
      await adminSaveSetting('website', config);
      notifySaved(`Web UI saved to Firebase & synced live! (${currentTab.num} ${currentTab.label})`);
    } catch (err) {
      notifySaved(err?.message || 'Saved locally — verify Firebase session.');
    } finally {
      setSaving(false);
    }
  };

  const updateField = (key, val) => setConfig((prev) => ({ ...prev, [key]: val }));

  const updateNested = (parentKey, childKey, val) => {
    setConfig((prev) => ({
      ...prev,
      [parentKey]: { ...(prev[parentKey] || DEFAULT_WEBSITE_CONFIG[parentKey] || {}), [childKey]: val },
    }));
  };

  const updateArrayItem = (arrayKey, idx, key, val) => {
    setConfig((prev) => ({
      ...prev,
      [arrayKey]: (prev[arrayKey] || DEFAULT_WEBSITE_CONFIG[arrayKey] || []).map((item, i) =>
        i === idx ? { ...item, [key]: val } : item
      ),
    }));
  };

  const toggleFeatured = (id) => {
    setConfig((prev) => {
      const list = prev.featuredProductIds || [];
      return {
        ...prev,
        featuredProductIds: list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
      };
    });
  };

  const toggleCategory = (cat) => {
    setConfig((prev) => {
      const list = prev.enabledCategories || [];
      return {
        ...prev,
        enabledCategories: list.includes(cat) ? list.filter((x) => x !== cat) : [...list, cat],
      };
    });
  };

  const resetCurrentSectionDefaults = () => {
    const keys = RESET_KEYS_BY_TAB[currentTab.id] || [];
    const patch = {};
    keys.forEach((k) => {
      patch[k] = DEFAULT_WEBSITE_CONFIG[k];
    });
    setConfig((prev) => ({ ...prev, ...patch }));
    notifySaved(`${currentTab.label} reset to defaults — click Save Web UI to publish.`);
  };

  return (
    <div className="space-y-6">
      {/* 1-CLICK IMAGEKIT + FIREBASE BATCH MIGRATION TOOL */}
      <MediaSyncBanner
        onSyncComplete={(syncedConfig, syncedLib) => {
          if (syncedConfig) setConfig(syncedConfig);
          if (syncedLib) setMediaLib(syncedLib);
          notifySaved('All local assets uploaded to ImageKit & saved in Firebase!');
        }}
      />

      <form onSubmit={handleSave} className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="rounded-full bg-[#E55A2B]/20 px-3 py-0.5 font-mono text-[10px] font-bold text-[#FF7F50] uppercase">
              Web UI Studio · Full Site CMS ({activeTabIdx + 1} / {WEB_UI_TABS.length})
            </span>
            <h1 className="mt-1 font-luxury text-2xl font-semibold text-[#F3EADB] sm:text-3xl">
              Edit Every Section &amp; Corner
            </h1>
            <p className="text-xs text-[#CFC4B2]">
              Har section, poster, card, contact lens, store gallery, About Founder, Vlog aur Footer settings yahin se dynamically update karein.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={currentTab.path}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#1F352A] px-4 py-2.5 text-xs font-semibold text-[#E8C468] hover:border-[#D4AF37]"
            >
              <ExternalLink size={13} /> Preview {currentTab.label}
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#FF7F50] disabled:opacity-60"
            >
              <Globe size={14} /> {saving ? 'Saving to Firebase...' : 'Save Web UI'}
            </button>
          </div>
        </div>

        {savedToast && (
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#2D493B] px-4 py-2 text-xs font-semibold text-[#E8C468]">
            <CheckCircle2 size={14} /> {savedToast}
          </div>
        )}

        {/* Paginated Tab Strip (All 25 Sections) */}
        <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#192C23] p-2.5">
          <div className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {WEB_UI_TABS.map((tab, idx) => {
              const active = idx === activeTabIdx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabIdx(idx)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#E55A2B] text-white shadow-md shadow-[#E55A2B]/30'
                      : 'border border-[#355545] bg-[#16261E] text-[#CFC4B2] hover:border-[#D4AF37]/60 hover:text-[#E8C468]'
                  }`}
                >
                  <span className={`font-mono text-[10px] ${active ? 'text-[#FFE2C8]' : 'text-[#E8C468]'}`}>
                    {tab.num}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Section Form Panel */}
        <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-6 text-xs shadow-xl">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#355545] pb-4">
            <div>
              <p className="font-mono text-[11px] font-bold text-[#FF7F50] uppercase">
                Section {currentTab.num} · Firebase &amp; ImageKit Live Editor
              </p>
              <h2 className="mt-0.5 font-display text-2xl font-semibold text-[#F3EADB]">
                {currentTab.label} Settings
              </h2>
            </div>

            <button
              type="button"
              onClick={resetCurrentSectionDefaults}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#3B5C4B] bg-[#16261E] px-3.5 py-1.5 text-[11px] font-semibold text-[#CFC4B2] hover:border-[#D4AF37] hover:text-[#E8C468]"
            >
              <RotateCcw size={12} /> Reset Section
            </button>
          </div>

          {/* 00: HERO BANNER (POSTER OR VIDEO) & 3 FLOATING GLASSES */}
          {currentTab.id === 'hero' && (
            <div className="space-y-6">
              {/* Hero Media Mode Selector: Poster vs Video */}
              <div className="rounded-2xl border border-[#D4AF37]/45 bg-[#16261E] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-luxury text-[11px] font-bold tracking-wider text-[#E8C468] uppercase">
                      Hero Background Display Mode
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#CFC4B2]">
                      Decide karein ki Hero section mein <strong className="text-white">Poster Slideshow</strong> chalega ya <strong className="text-white">Auto-Play Video</strong>.
                    </p>
                  </div>

                  <div className="inline-flex rounded-full border border-[#3B5C4B] bg-[#121F18] p-1">
                    {[
                      { id: 'poster', label: 'Poster Slideshow' },
                      { id: 'video', label: 'Hero Video Mode' },
                    ].map((opt) => {
                      const active = (config.heroMediaMode || 'poster') === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => updateField('heroMediaMode', opt.id)}
                          className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                            active
                              ? 'bg-[#E55A2B] text-white shadow-sm'
                              : 'text-[#CFC4B2] hover:text-[#E8C468]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Video Mode Studio Panel */}
                {config.heroMediaMode === 'video' && (
                  <div className="mt-4 space-y-4 border-t border-[#355545] pt-4">
                    {!config.heroVideo?.videoUrl?.trim() && (
                      <p className="rounded-xl border border-[#FF7F50]/45 bg-[#E55A2B]/15 px-3 py-2 text-[11px] text-[#FFD79A]">
                        Note: Jab tak video URL upload/paste nahi hoti, storefront safe fallback ke liye Poster Slideshow dikhayega.
                      </p>
                    )}

                    <SectionImageControl
                      label="Hero Video File (MP4 / WebM via ImageKit or Paste URL)"
                      value={config.heroVideo?.videoUrl}
                      onChange={(url) => updateNested('heroVideo', 'videoUrl', url)}
                      folder="/eyzora/hero-videos"
                      accept="video/mp4,video/webm,video/*"
                      placeholder="https://ik.imagekit.io/.../hero.mp4"
                    />

                    <SectionImageControl
                      label="Fallback Poster Image (Shown While Video Buffers)"
                      value={config.heroVideo?.posterUrl}
                      onChange={(url) => updateNested('heroVideo', 'posterUrl', url)}
                      folder="/eyzora/hero"
                      mediaItems={mediaItems}
                    />

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Video Top Badge</label>
                        <input
                          type="text"
                          value={config.heroVideo?.badge || ''}
                          onChange={(e) => updateNested('heroVideo', 'badge', e.target.value)}
                          className={adminInputClass}
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Headline Line 1</label>
                        <input
                          type="text"
                          value={config.heroVideo?.title1 || ''}
                          onChange={(e) => updateNested('heroVideo', 'title1', e.target.value)}
                          className={adminInputClass}
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Headline Highlight (Line 2)</label>
                        <input
                          type="text"
                          value={config.heroVideo?.title2 || ''}
                          onChange={(e) => updateNested('heroVideo', 'title2', e.target.value)}
                          className={adminInputClass}
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Video Subtitle</label>
                        <input
                          type="text"
                          value={config.heroVideo?.subtitle || ''}
                          onChange={(e) => updateNested('heroVideo', 'subtitle', e.target.value)}
                          className={adminInputClass}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-5 pt-1">
                      <label className="flex items-center gap-2 text-[#F3EADB]">
                        <input
                          type="checkbox"
                          checked={config.heroVideo?.muted !== false}
                          onChange={(e) => updateNested('heroVideo', 'muted', e.target.checked)}
                          className="accent-[#E55A2B]"
                        />
                        Start Muted (Recommended for Browser Auto-Play)
                      </label>
                      <label className="flex items-center gap-2 text-[#F3EADB]">
                        <input
                          type="checkbox"
                          checked={config.heroVideo?.loop !== false}
                          onChange={(e) => updateNested('heroVideo', 'loop', e.target.checked)}
                          className="accent-[#E55A2B]"
                        />
                        Loop Continuously
                      </label>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Primary Hero Tagline</label>
                  <input type="text" value={config.heroTagline || ''} onChange={(e) => updateField('heroTagline', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Primary CTA Text</label>
                  <input type="text" value={config.heroPrimaryCta || ''} onChange={(e) => updateField('heroPrimaryCta', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Primary CTA Link</label>
                  <input type="text" value={config.heroPrimaryHref || '/shop'} onChange={(e) => updateField('heroPrimaryHref', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Secondary CTA Text</label>
                  <input type="text" value={config.heroSecondaryCta || ''} onChange={(e) => updateField('heroSecondaryCta', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Secondary CTA Link</label>
                  <input type="text" value={config.heroSecondaryHref || '/vlog'} onChange={(e) => updateField('heroSecondaryHref', e.target.value)} className={adminInputClass} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-semibold text-[#F3EADB]">Wearers Label</label>
                    <input type="text" value={config.heroWearersLabel || 'Verified Wearers'} onChange={(e) => updateField('heroWearersLabel', e.target.value)} className={adminInputClass} />
                  </div>
                  <div>
                    <label className="font-semibold text-[#F3EADB]">Count</label>
                    <input type="text" value={config.heroWearersCount || '+12k'} onChange={(e) => updateField('heroWearersCount', e.target.value)} className={adminInputClass} />
                  </div>
                </div>
              </div>

              <PosterListEditor
                heading="Hero Banner Slides"
                items={config.heroSlides || []}
                onChange={(next) => updateField('heroSlides', next)}
                fields={['badge', 'title1', 'title2', 'subtitle']}
                folder="/eyzora/hero"
                mediaItems={mediaItems}
                allowAddRemove={false}
              />

              <PosterListEditor
                heading="Hero 3 Stylish Floating Glass Cards"
                items={config.heroGlassCards || []}
                onChange={(next) => updateField('heroGlassCards', next)}
                fields={['label', 'alt', 'href']}
                folder="/eyzora/products"
                mediaItems={mediaItems}
                allowAddRemove={false}
              />
            </div>
          )}

          {/* 01: OFFERS & DUO BANNER */}
          {currentTab.id === 'offers' && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                  <input type="text" value={config.offersEyebrow || ''} onChange={(e) => updateField('offersEyebrow', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Main Title</label>
                  <input type="text" value={config.offersTitle || ''} onChange={(e) => updateField('offersTitle', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Accent Word</label>
                  <input type="text" value={config.offersAccent || ''} onChange={(e) => updateField('offersAccent', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Offers Subtitle</label>
                <input type="text" value={config.offersSubtitle || ''} onChange={(e) => updateField('offersSubtitle', e.target.value)} className={adminInputClass} />
              </div>

              <BannerConfigEditor
                title="Panoramic Duo Offer Poster (Right Below Offers Deck)"
                value={config.duoOfferBanner || DEFAULT_WEBSITE_CONFIG.duoOfferBanner}
                onChange={(next) => updateField('duoOfferBanner', next)}
                mediaItems={mediaItems}
              />

              <p className="rounded-2xl border border-[#D4AF37]/30 bg-[#16261E] p-3.5 text-[#CFC4B2]">
                Edit individual Playing-Card Offer codes, titles &amp; cameo images from{' '}
                <Link href="/admin/coupons" className="font-bold text-[#E8C468] underline">
                  Coupons &amp; Offers Manager →
                </Link>
              </p>
            </div>
          )}

          {/* 02: PRODUCTS STRIP */}
          {currentTab.id === 'products' && (
            <div className="space-y-4">
              <div>
                <label className="font-semibold text-[#F3EADB]">Top Marquee Live Announcement Copy</label>
                <input type="text" value={config.announcementText || ''} onChange={(e) => updateField('announcementText', e.target.value)} className={adminInputClass} />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Section Title</label>
                  <input type="text" value={config.productsHeading || ''} onChange={(e) => updateField('productsHeading', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Italic Accent Word</label>
                  <input type="text" value={config.productsAccent || ''} onChange={(e) => updateField('productsAccent', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Shop CTA Label</label>
                  <input type="text" value={config.productsCtaLabel || ''} onChange={(e) => updateField('productsCtaLabel', e.target.value)} className={adminInputClass} />
                </div>
              </div>
            </div>
          )}

          {/* 03: ATELIER CAMPAIGNS */}
          {currentTab.id === 'atelier' && (
            <PosterListEditor
              heading="Atelier Campaign Posters"
              items={config.atelierPosters || []}
              onChange={(next) => updateField('atelierPosters', next)}
              fields={['tag', 'title', 'href', 'alt']}
              folder="/eyzora/posters"
              mediaItems={mediaItems}
            />
          )}

          {/* 04: CATEGORIES & 5 BENTO CARDS */}
          {currentTab.id === 'categories' && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                  <input type="text" value={config.categoryEyebrow || ''} onChange={(e) => updateField('categoryEyebrow', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Main Title</label>
                  <input type="text" value={config.categoryTitle || ''} onChange={(e) => updateField('categoryTitle', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Italic Accent</label>
                  <input type="text" value={config.categoryAccent || ''} onChange={(e) => updateField('categoryAccent', e.target.value)} className={adminInputClass} />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#D4AF37]/35 bg-[#16261E] px-4 py-3">
                <p className="text-[#CFC4B2]">
                  Nayi custom categories banane, edit karne ya reorder karne ke liye <strong className="text-[#E8C468]">Categories Manager</strong> kholein.
                </p>
                <Link
                  href="/admin/categories"
                  className="rounded-full bg-[#E55A2B] px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#FF7F50]"
                >
                  Open Categories Manager →
                </Link>
              </div>

              <div>
                <p className="font-semibold text-[#F3EADB]">Enabled Optical Categories</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {['eyeglasses', 'sunglasses', 'blue-light', 'contact-lenses'].map((cat) => {
                    const active = config.enabledCategories?.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => toggleCategory(cat)}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition ${
                          active ? 'bg-[#E8C468] text-[#16261E]' : 'bg-[#16261E] text-[#CFC4B2]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Left Forest Card Title</label>
                  <input type="text" value={config.categoryCards?.sunTitle || 'Sunglasses'} onChange={(e) => updateNested('categoryCards', 'sunTitle', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Right Cream Card Title</label>
                  <input type="text" value={config.categoryCards?.eyeglassTitle || 'Eyeglasses'} onChange={(e) => updateNested('categoryCards', 'eyeglassTitle', e.target.value)} className={adminInputClass} />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { prefix: 'men', label: '01 Men Card' },
                  { prefix: 'women', label: '02 Women Card' },
                  { prefix: 'kids', label: '03 Kids Card' },
                  { prefix: 'computer', label: '04 Computer Blue-Cut Card' },
                  { prefix: 'reading', label: '05 Reading Glasses Card' },
                ].map(({ prefix, label }) => (
                  <div key={prefix} className="space-y-2.5 rounded-2xl border border-[#355545] bg-[#16261E]/85 p-4">
                    <span className="font-mono text-[11px] font-bold text-[#FF7F50]">{label}</span>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Title</label>
                        <input
                          type="text"
                          value={config.categoryCards?.[`${prefix}Title`] || ''}
                          onChange={(e) => updateNested('categoryCards', `${prefix}Title`, e.target.value)}
                          className={adminInputClass}
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Subtitle</label>
                        <input
                          type="text"
                          value={config.categoryCards?.[`${prefix}Sub`] || ''}
                          onChange={(e) => updateNested('categoryCards', `${prefix}Sub`, e.target.value)}
                          className={adminInputClass}
                        />
                      </div>
                    </div>
                    <SectionImageControl
                      label="Category Frame Image"
                      value={config.categoryCards?.[`${prefix}Src`]}
                      onChange={(url) => updateNested('categoryCards', `${prefix}Src`, url)}
                      folder="/eyzora/products"
                      mediaItems={mediaItems}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 05: SHOP BY FRAME */}
          {currentTab.id === 'frames' && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                  <input type="text" value={config.frameEyebrow || ''} onChange={(e) => updateField('frameEyebrow', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Heading</label>
                  <input type="text" value={config.frameTitle || ''} onChange={(e) => updateField('frameTitle', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Gold Italic Accent</label>
                  <input type="text" value={config.frameAccent || ''} onChange={(e) => updateField('frameAccent', e.target.value)} className={adminInputClass} />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {(config.frameTypeCards || []).map((card, idx) => (
                  <div key={card.id || idx} className="space-y-2 rounded-2xl border border-[#355545] bg-[#16261E]/85 p-3.5">
                    <span className="font-mono text-[10px] font-bold text-[#FF7F50]">FRAME 0{idx + 1}</span>
                    <input type="text" value={card.title || ''} onChange={(e) => updateArrayItem('frameTypeCards', idx, 'title', e.target.value)} placeholder="Title" className={adminInputClass} />
                    <input type="text" value={card.subtitle || ''} onChange={(e) => updateArrayItem('frameTypeCards', idx, 'subtitle', e.target.value)} placeholder="Subtitle" className={adminInputClass} />
                    <input type="text" value={card.tag || ''} onChange={(e) => updateArrayItem('frameTypeCards', idx, 'tag', e.target.value)} placeholder="Tag" className={adminInputClass} />
                    <input type="text" value={card.href || ''} onChange={(e) => updateArrayItem('frameTypeCards', idx, 'href', e.target.value)} placeholder="Link" className={adminInputClass} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 06: CONTACT LENSES & GOLDEN HOUR SUN DRIVE BANNER */}
          {currentTab.id === 'contactlenses' && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                  <input type="text" value={config.contactLensesEyebrow || ''} onChange={(e) => updateField('contactLensesEyebrow', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Main Title</label>
                  <input type="text" value={config.contactLensesTitle || ''} onChange={(e) => updateField('contactLensesTitle', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Italic Accent</label>
                  <input type="text" value={config.contactLensesAccent || ''} onChange={(e) => updateField('contactLensesAccent', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Subtitle</label>
                <input type="text" value={config.contactLensesSubtitle || ''} onChange={(e) => updateField('contactLensesSubtitle', e.target.value)} className={adminInputClass} />
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                {(config.contactLensItems || []).map((cl, idx) => (
                  <div key={cl.id || idx} className="space-y-2.5 rounded-2xl border border-[#355545] bg-[#16261E]/85 p-4">
                    <span className="font-mono text-[11px] font-bold text-[#FF7F50]">LENS PRODUCT 0{idx + 1}</span>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Name</label>
                        <input type="text" value={cl.name || ''} onChange={(e) => updateArrayItem('contactLensItems', idx, 'name', e.target.value)} className={adminInputClass} />
                      </div>
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Top Clinical Badge</label>
                        <input type="text" value={cl.badge || ''} onChange={(e) => updateArrayItem('contactLensItems', idx, 'badge', e.target.value)} className={adminInputClass} />
                      </div>
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Wear Type Tag</label>
                        <input type="text" value={cl.wearType || ''} onChange={(e) => updateArrayItem('contactLensItems', idx, 'wearType', e.target.value)} className={adminInputClass} />
                      </div>
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Pack Size</label>
                        <input type="text" value={cl.packSize || ''} onChange={(e) => updateArrayItem('contactLensItems', idx, 'packSize', e.target.value)} className={adminInputClass} />
                      </div>
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Water / Material</label>
                        <input type="text" value={cl.waterContent || ''} onChange={(e) => updateArrayItem('contactLensItems', idx, 'waterContent', e.target.value)} className={adminInputClass} />
                      </div>
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Base Curve</label>
                        <input type="text" value={cl.baseCurve || ''} onChange={(e) => updateArrayItem('contactLensItems', idx, 'baseCurve', e.target.value)} className={adminInputClass} />
                      </div>
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Price (₹)</label>
                        <input type="number" value={cl.price || 0} onChange={(e) => updateArrayItem('contactLensItems', idx, 'price', Number(e.target.value))} className={adminInputClass} />
                      </div>
                      <div>
                        <label className="font-semibold text-[#F3EADB]">MRP (₹)</label>
                        <input type="number" value={cl.mrp || 0} onChange={(e) => updateArrayItem('contactLensItems', idx, 'mrp', Number(e.target.value))} className={adminInputClass} />
                      </div>
                    </div>
                    <div>
                      <label className="font-semibold text-[#F3EADB]">Short Description</label>
                      <input type="text" value={cl.description || ''} onChange={(e) => updateArrayItem('contactLensItems', idx, 'description', e.target.value)} className={adminInputClass} />
                    </div>
                    <SectionImageControl
                      label="Lens Box Photo"
                      value={cl.image}
                      onChange={(url) => updateArrayItem('contactLensItems', idx, 'image', url)}
                      folder="/eyzora/contact-lenses"
                      mediaItems={mediaItems}
                    />
                  </div>
                ))}
              </div>

              <BannerConfigEditor
                title="Panoramic Campaign Poster #2 (Polarized Sun Drive)"
                value={config.sunDriveBanner || DEFAULT_WEBSITE_CONFIG.sunDriveBanner}
                onChange={(next) => updateField('sunDriveBanner', next)}
                mediaItems={mediaItems}
              />
            </div>
          )}

          {/* 07: KIDS & SCREEN */}
          {currentTab.id === 'kidsscreen' && (
            <PosterListEditor
              heading="Kids & Screen Comfort Posters"
              items={config.kidsScreenPosters || []}
              onChange={(next) => updateField('kidsScreenPosters', next)}
              fields={['tag', 'title', 'href', 'alt']}
              folder="/eyzora/posters"
              mediaItems={mediaItems}
            />
          )}

          {/* 08: VISUAL SPOTLIGHT */}
          {currentTab.id === 'spotlight' && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Section Title</label>
                  <input type="text" value={config.spotlightTitle || ''} onChange={(e) => updateField('spotlightTitle', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Gold Italic Accent</label>
                  <input type="text" value={config.spotlightAccent || ''} onChange={(e) => updateField('spotlightAccent', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <PosterListEditor
                heading="Spotlight Posters"
                items={config.storyPosters || []}
                onChange={(next) => updateField('storyPosters', next)}
                fields={['title', 'tag', 'href']}
                folder="/eyzora/posters"
                mediaItems={mediaItems}
              />
            </div>
          )}

          {/* 09: WEAR THE TREND */}
          {currentTab.id === 'trend' && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Section Title</label>
                  <input type="text" value={config.trendTitle || ''} onChange={(e) => updateField('trendTitle', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Italic Accent</label>
                  <input type="text" value={config.trendAccent || ''} onChange={(e) => updateField('trendAccent', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <PosterListEditor
                heading="Trend Cards"
                items={config.trendCards || []}
                onChange={(next) => updateField('trendCards', next)}
                fields={['title', 'href']}
                folder="/eyzora/posters"
                mediaItems={mediaItems}
              />
            </div>
          )}

          {/* 10: FEATURED FRAMES */}
          {currentTab.id === 'featured' && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Badge Eyebrow</label>
                  <input type="text" value={config.featuredEyebrow || ''} onChange={(e) => updateField('featuredEyebrow', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Heading</label>
                  <input type="text" value={config.featuredTitle || ''} onChange={(e) => updateField('featuredTitle', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Italic Accent</label>
                  <input type="text" value={config.featuredAccent || ''} onChange={(e) => updateField('featuredAccent', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-[#F3EADB]">
                  Select Frames ({products.length} total SKUs — showing up to 40)
                </p>
                <input
                  type="text"
                  value={featuredSearch}
                  onChange={(e) => setFeaturedSearch(e.target.value)}
                  placeholder="Search frames to feature..."
                  className="w-56 rounded-full border border-[#3B5C4B] bg-[#16261E] px-3.5 py-1.5 text-xs text-[#F3EADB] focus:outline-none"
                />
              </div>
              <div className="grid max-h-80 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
                {products
                  .filter((p) => {
                    const q = featuredSearch.trim().toLowerCase();
                    if (!q) return true;
                    return `${p.name} ${p.brand} ${p.category} ${p.shape}`.toLowerCase().includes(q);
                  })
                  .slice(0, 40)
                  .map((p) => {
                    const checked = config.featuredProductIds?.includes(p.id);
                    return (
                      <label
                        key={p.id}
                        className={`flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 transition ${
                          checked ? 'border-[#E55A2B] bg-[#16261E]' : 'border-[#355545] bg-[#16261E]/70'
                        }`}
                      >
                        <div>
                          <p className="font-bold text-[#F3EADB]">{p.name}</p>
                          <p className="text-[11px] text-[#CFC4B2]">{p.brand} · {p.category}</p>
                        </div>
                        <input type="checkbox" checked={Boolean(checked)} onChange={() => toggleFeatured(p.id)} className="h-4 w-4 accent-[#E55A2B]" />
                      </label>
                    );
                  })}
              </div>
            </div>
          )}

          {/* 11: STREET & SUN CAMPAIGN */}
          {currentTab.id === 'streetsun' && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Title</label>
                  <input type="text" value={config.streetSunTitle || ''} onChange={(e) => updateField('streetSunTitle', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Accent</label>
                  <input type="text" value={config.streetSunAccent || ''} onChange={(e) => updateField('streetSunAccent', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">CTA Label</label>
                  <input type="text" value={config.streetSunCtaLabel || ''} onChange={(e) => updateField('streetSunCtaLabel', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <PosterListEditor
                heading="Street & Sun Campaign Cards"
                items={config.streetSunCards || []}
                onChange={(next) => updateField('streetSunCards', next)}
                fields={['tag', 'title', 'href']}
                folder="/eyzora/posters"
                mediaItems={mediaItems}
              />
            </div>
          )}

          {/* 12: OPTICAL FILMSTRIP */}
          {currentTab.id === 'filmstrip' && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Title</label>
                  <input type="text" value={config.filmstripTitle || ''} onChange={(e) => updateField('filmstripTitle', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Accent</label>
                  <input type="text" value={config.filmstripAccent || ''} onChange={(e) => updateField('filmstripAccent', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <PosterListEditor
                heading="Continuous Filmstrip Slides"
                items={config.filmstripPosters || []}
                onChange={(next) => updateField('filmstripPosters', next)}
                fields={['title', 'href']}
                folder="/eyzora/posters"
                mediaItems={mediaItems}
              />
            </div>
          )}

          {/* 13: STYLE MOOD GRID + MIRROR SUN BANNER */}
          {currentTab.id === 'moods' && (
            <div className="space-y-6">
              <div className="space-y-3 rounded-2xl border border-[#355545] bg-[#16261E]/85 p-4">
                <span className="font-mono text-[11px] font-bold text-[#FF7F50]">LEFT FEATURED MOOD POSTER</span>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                    <input type="text" value={config.moodMainPoster?.eyebrow || ''} onChange={(e) => updateNested('moodMainPoster', 'eyebrow', e.target.value)} className={adminInputClass} />
                  </div>
                  <div>
                    <label className="font-semibold text-[#F3EADB]">Title</label>
                    <input type="text" value={config.moodMainPoster?.title || ''} onChange={(e) => updateNested('moodMainPoster', 'title', e.target.value)} className={adminInputClass} />
                  </div>
                  <div>
                    <label className="font-semibold text-[#F3EADB]">Target Link</label>
                    <input type="text" value={config.moodMainPoster?.href || ''} onChange={(e) => updateNested('moodMainPoster', 'href', e.target.value)} className={adminInputClass} />
                  </div>
                </div>
                <SectionImageControl
                  label="Main Mood Poster Image"
                  value={config.moodMainPoster?.src}
                  onChange={(url) => updateNested('moodMainPoster', 'src', url)}
                  folder="/eyzora/posters"
                  mediaItems={mediaItems}
                />
              </div>

              <PosterListEditor
                heading="Right 2x2 Style Mood Grid"
                items={config.moodSideCards || []}
                onChange={(next) => updateField('moodSideCards', next)}
                fields={['label', 'href', 'alt']}
                folder="/eyzora/posters"
                mediaItems={mediaItems}
              />

              <BannerConfigEditor
                title="Panoramic Campaign Poster #3 (Mirrored Glare Shield)"
                value={config.coastalMirrorBanner || DEFAULT_WEBSITE_CONFIG.coastalMirrorBanner}
                onChange={(next) => updateField('coastalMirrorBanner', next)}
                mediaItems={mediaItems}
              />
            </div>
          )}

          {/* 14: MODEL LOOKBOOK */}
          {currentTab.id === 'lookbook' && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                  <input type="text" value={config.lookbookEyebrow || ''} onChange={(e) => updateField('lookbookEyebrow', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Heading</label>
                  <input type="text" value={config.lookbookTitle || ''} onChange={(e) => updateField('lookbookTitle', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Accent</label>
                  <input type="text" value={config.lookbookAccent || ''} onChange={(e) => updateField('lookbookAccent', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Subtitle</label>
                <input type="text" value={config.lookbookSubtitle || ''} onChange={(e) => updateField('lookbookSubtitle', e.target.value)} className={adminInputClass} />
              </div>
              <PosterListEditor
                heading="Model Lookbook Portrait Cards"
                items={config.lookbookItems || []}
                onChange={(next) => updateField('lookbookItems', next)}
                fields={['title', 'tag', 'category', 'caption']}
                folder="/eyzora/models"
                mediaItems={mediaItems}
              />
            </div>
          )}

          {/* 15: CRAFT & PACKAGING */}
          {currentTab.id === 'craft' && (
            <PosterListEditor
              heading="Craft & Packaging Panels"
              items={config.craftPanels || []}
              onChange={(next) => updateField('craftPanels', next)}
              fields={['tag', 'title', 'href', 'alt']}
              folder="/eyzora/posters"
              mediaItems={mediaItems}
            />
          )}

          {/* 16: STYLE ARCHETYPES */}
          {currentTab.id === 'archetypes' && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Heading</label>
                  <input type="text" value={config.archetypesTitle || ''} onChange={(e) => updateField('archetypesTitle', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Accent</label>
                  <input type="text" value={config.archetypesAccent || ''} onChange={(e) => updateField('archetypesAccent', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <PosterListEditor
                heading="Visual Archetypes Grid"
                items={config.archetypeCards || []}
                onChange={(next) => updateField('archetypeCards', next)}
                fields={['tag', 'title', 'href']}
                folder="/eyzora/posters"
                mediaItems={mediaItems}
              />
            </div>
          )}

          {/* 17: FIT GUIDE */}
          {currentTab.id === 'fitguide' && (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                  <input type="text" value={config.fitEyebrow || ''} onChange={(e) => updateField('fitEyebrow', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Main Title</label>
                  <input type="text" value={config.fitTitle || ''} onChange={(e) => updateField('fitTitle', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Accent</label>
                  <input type="text" value={config.fitAccent || ''} onChange={(e) => updateField('fitAccent', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Subtitle</label>
                <input type="text" value={config.fitSubtitle || ''} onChange={(e) => updateField('fitSubtitle', e.target.value)} className={adminInputClass} />
              </div>
              <SectionImageControl
                label="Section Background Image"
                value={config.fitBgImage}
                onChange={(url) => updateField('fitBgImage', url)}
                folder="/eyzora/fit"
                mediaItems={mediaItems}
              />

              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                {['round', 'square', 'oval', 'heart'].map((shapeKey) => (
                  <div key={shapeKey} className="rounded-2xl border border-[#355545] bg-[#16261E]/85 p-3.5">
                    <SectionImageControl
                      label={`Recommended Frame Photo (${shapeKey.toUpperCase()} Face)`}
                      value={config.fitMatchImages?.[shapeKey]}
                      onChange={(url) => updateNested('fitMatchImages', shapeKey, url)}
                      folder="/eyzora/products"
                      mediaItems={mediaItems}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 18: EYZORA STORE */}
          {currentTab.id === 'eyzorastore' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#D4AF37]/35 bg-[#16261E] px-4 py-3">
                <p className="text-[#CFC4B2]">
                  WhatsApp number, pre-default chat message, studio phone &amp; email manage karne ke liye tab <strong className="text-[#E8C468]">24 Store Contact, WA &amp; Brand</strong> par jaayein.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTabIdx(WEB_UI_TABS.length - 1)}
                  className="rounded-full bg-[#E55A2B] px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#FF7F50]"
                >
                  Edit WhatsApp &amp; Contact →
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                  <input type="text" value={config.storeEyebrow || ''} onChange={(e) => updateField('storeEyebrow', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Headline</label>
                  <input type="text" value={config.storeTitle || ''} onChange={(e) => updateField('storeTitle', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Gold Italic Accent</label>
                  <input type="text" value={config.storeAccent || ''} onChange={(e) => updateField('storeAccent', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Store Description</label>
                <input type="text" value={config.storeSubtitle || ''} onChange={(e) => updateField('storeSubtitle', e.target.value)} className={adminInputClass} />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Store Badge Pill</label>
                  <input type="text" value={config.storeLocationBadge || ''} onChange={(e) => updateField('storeLocationBadge', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Store Location Notice</label>
                  <input type="text" value={config.storeNotice || ''} onChange={(e) => updateField('storeNotice', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Store Timings &amp; Global Note</label>
                  <input type="text" value={config.storeHoursText || ''} onChange={(e) => updateField('storeHoursText', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Primary Store CTA Label</label>
                  <input type="text" value={config.storeCtaPrimaryLabel || ''} onChange={(e) => updateField('storeCtaPrimaryLabel', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Secondary Vlog CTA Label</label>
                  <input type="text" value={config.storeCtaSecondaryLabel || ''} onChange={(e) => updateField('storeCtaSecondaryLabel', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {(config.storeHighlights || []).map((hl, idx) => (
                  <div key={hl.num || idx} className="space-y-2 rounded-2xl border border-[#355545] bg-[#16261E]/85 p-3.5">
                    <span className="font-mono text-[10px] font-bold text-[#FF7F50]">HIGHLIGHT 0{idx + 1}</span>
                    <input type="text" value={hl.title || ''} onChange={(e) => updateArrayItem('storeHighlights', idx, 'title', e.target.value)} placeholder="Title" className={adminInputClass} />
                    <input type="text" value={hl.text || ''} onChange={(e) => updateArrayItem('storeHighlights', idx, 'text', e.target.value)} placeholder="Subtitle" className={adminInputClass} />
                  </div>
                ))}
              </div>
              <PosterListEditor
                heading="Eyzora Storefront 5-Photo Showcase"
                items={config.storeGallery || []}
                onChange={(next) => updateField('storeGallery', next)}
                fields={['tag', 'title', 'caption']}
                folder="/eyzora/store"
                mediaItems={mediaItems}
              />
            </div>
          )}

          {/* 19: REVIEWS / PATIENT STORIES */}
          {currentTab.id === 'reviews' && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                  <input type="text" value={config.reviewsEyebrow || ''} onChange={(e) => updateField('reviewsEyebrow', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Heading</label>
                  <input type="text" value={config.reviewsTitle || ''} onChange={(e) => updateField('reviewsTitle', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Italic Accent</label>
                  <input type="text" value={config.reviewsAccent || ''} onChange={(e) => updateField('reviewsAccent', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Subtitle</label>
                <input type="text" value={config.reviewsSubtitle || ''} onChange={(e) => updateField('reviewsSubtitle', e.target.value)} className={adminInputClass} />
              </div>

              <div className="flex items-center justify-between pt-1">
                <p className="font-semibold text-[#F3EADB]">
                  Customer Testimonials ({config.testimonials?.length || 0})
                </p>
                <button
                  type="button"
                  onClick={() =>
                    updateField('testimonials', [
                      ...(config.testimonials || []),
                      {
                        id: `rev-${Date.now()}`,
                        customer: 'New Customer',
                        city: 'Deoria, U.P.',
                        frameBought: 'Aurelia Titanium Round',
                        rating: 5,
                        quote: 'Precision frame & super fast shipping!',
                        date: 'December 2026',
                      },
                    ])
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B] px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#FF7F50]"
                >
                  <Plus size={12} /> Add Review
                </button>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                {(config.testimonials || []).map((rev, idx) => (
                  <div key={rev.id || idx} className="space-y-2.5 rounded-2xl border border-[#355545] bg-[#16261E]/85 p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold text-[#FF7F50]">REVIEW 0{idx + 1}</span>
                      {(config.testimonials || []).length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            updateField(
                              'testimonials',
                              config.testimonials.filter((_, i) => i !== idx)
                            )
                          }
                          className="rounded-lg border border-red-400/35 p-1 text-red-300"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <input type="text" value={rev.customer || ''} onChange={(e) => updateArrayItem('testimonials', idx, 'customer', e.target.value)} placeholder="Customer Name" className={adminInputClass} />
                      <input type="text" value={rev.city || ''} onChange={(e) => updateArrayItem('testimonials', idx, 'city', e.target.value)} placeholder="City" className={adminInputClass} />
                      <input type="text" value={rev.frameBought || ''} onChange={(e) => updateArrayItem('testimonials', idx, 'frameBought', e.target.value)} placeholder="Frame Bought" className={adminInputClass} />
                      <input type="text" value={rev.date || ''} onChange={(e) => updateArrayItem('testimonials', idx, 'date', e.target.value)} placeholder="Date" className={adminInputClass} />
                    </div>
                    <textarea rows={2} value={rev.quote || ''} onChange={(e) => updateArrayItem('testimonials', idx, 'quote', e.target.value)} className={adminInputClass} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 20: WHY EYZORA */}
          {currentTab.id === 'whyeyzora' && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                  <input type="text" value={config.whyEyebrow || ''} onChange={(e) => updateField('whyEyebrow', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Title Line 1</label>
                  <input type="text" value={config.whyTitleLine1 || ''} onChange={(e) => updateField('whyTitleLine1', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Title Line 2 (Gold Italic)</label>
                  <input type="text" value={config.whyTitleLine2 || ''} onChange={(e) => updateField('whyTitleLine2', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {(config.whyPillars || []).map((pillar, idx) => (
                  <div key={pillar.num || idx} className="space-y-2 rounded-2xl border border-[#355545] bg-[#16261E]/85 p-4">
                    <span className="font-mono text-[11px] font-bold text-[#FF7F50]">PILLAR {pillar.num}</span>
                    <input type="text" value={pillar.title || ''} onChange={(e) => updateArrayItem('whyPillars', idx, 'title', e.target.value)} placeholder="Title" className={adminInputClass} />
                    <input type="text" value={pillar.description || ''} onChange={(e) => updateArrayItem('whyPillars', idx, 'description', e.target.value)} placeholder="Description" className={adminInputClass} />
                    <div className="grid gap-2 sm:grid-cols-2">
                      <input type="text" value={pillar.tag || ''} onChange={(e) => updateArrayItem('whyPillars', idx, 'tag', e.target.value)} placeholder="Highlight Tag" className={adminInputClass} />
                      <input type="text" value={pillar.href || ''} onChange={(e) => updateArrayItem('whyPillars', idx, 'href', e.target.value)} placeholder="Target Link" className={adminInputClass} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 21: NEWSLETTER CLUB */}
          {currentTab.id === 'newsletter' && (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Club Badge</label>
                  <input type="text" value={config.newsletterBadge || ''} onChange={(e) => updateField('newsletterBadge', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Headline</label>
                  <input type="text" value={config.newsletterTitle || ''} onChange={(e) => updateField('newsletterTitle', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Description</label>
                <textarea rows={2} value={config.newsletterSubtitle || ''} onChange={(e) => updateField('newsletterSubtitle', e.target.value)} className={adminInputClass} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Coupon Code Shown on Subscribe</label>
                  <input type="text" value={config.newsletterCouponCode || ''} onChange={(e) => updateField('newsletterCouponCode', e.target.value.toUpperCase())} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Submit Button Label</label>
                  <input type="text" value={config.newsletterCtaText || ''} onChange={(e) => updateField('newsletterCtaText', e.target.value)} className={adminInputClass} />
                </div>
              </div>
            </div>
          )}

          {/* 22: ABOUT & FOUNDER */}
          {currentTab.id === 'founder' && (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Badge Label</label>
                  <input type="text" value={config.aboutFounder?.badge || ''} onChange={(e) => updateNested('aboutFounder', 'badge', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Founder Role Plaque</label>
                  <input type="text" value={config.aboutFounder?.role || ''} onChange={(e) => updateNested('aboutFounder', 'role', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Brand Plaque</label>
                  <input type="text" value={config.aboutFounder?.brand || ''} onChange={(e) => updateNested('aboutFounder', 'brand', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Main Heading</label>
                  <input type="text" value={config.aboutFounder?.heading || ''} onChange={(e) => updateNested('aboutFounder', 'heading', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Italic Heading Accent</label>
                  <input type="text" value={config.aboutFounder?.headingAccent || ''} onChange={(e) => updateNested('aboutFounder', 'headingAccent', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Story Paragraph 1</label>
                <textarea rows={2} value={config.aboutFounder?.para1 || ''} onChange={(e) => updateNested('aboutFounder', 'para1', e.target.value)} className={adminInputClass} />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Story Paragraph 2</label>
                <textarea rows={2} value={config.aboutFounder?.para2 || ''} onChange={(e) => updateNested('aboutFounder', 'para2', e.target.value)} className={adminInputClass} />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Founder Pull Quote</label>
                <textarea rows={2} value={config.aboutFounder?.quote || ''} onChange={(e) => updateNested('aboutFounder', 'quote', e.target.value)} className={adminInputClass} />
              </div>
              <SectionImageControl
                label="Founder Portrait (About Page Only)"
                value={config.aboutFounder?.image}
                onChange={(url) => updateNested('aboutFounder', 'image', url)}
                folder="/eyzora/about"
                mediaItems={mediaItems}
              />
            </div>
          )}

          {/* 23: SEO VLOG ARTICLES */}
          {currentTab.id === 'vlog' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-[#F3EADB]">
                  SEO Vlog Articles ({config.vlogPosts?.length || 0})
                </p>
                <button
                  type="button"
                  onClick={() =>
                    updateField('vlogPosts', [
                      {
                        id: `vlog-${Date.now()}`,
                        slug: `eyzora-guide-${Date.now()}`,
                        category: 'style',
                        badge: 'Eyewear Guide',
                        title: 'New Eyzora Optical Guide',
                        excerpt: 'Short summary for search and cards...',
                        readTime: '3 min read',
                        publishedAt: 'January 2027',
                        author: 'Eyzora Style Studio',
                        image: '/home-images/posters/poster-cateye-editorial.jpg',
                        keywords: ['eyewear', 'Eyzora'],
                        highlights: ['Key optical highlight 1', 'Key optical highlight 2'],
                        body: 'Write the full SEO vlog article content here...',
                      },
                      ...(config.vlogPosts || []),
                    ])
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B] px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#FF7F50]"
                >
                  <Plus size={12} /> Add Vlog Article
                </button>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                {(config.vlogPosts || []).map((post, idx) => (
                  <div key={post.id || idx} className="space-y-2.5 rounded-2xl border border-[#355545] bg-[#16261E]/85 p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold text-[#FF7F50]">VLOG 0{idx + 1}</span>
                      {(config.vlogPosts || []).length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            updateField(
                              'vlogPosts',
                              config.vlogPosts.filter((_, i) => i !== idx)
                            )
                          }
                          className="rounded-lg border border-red-400/35 p-1 text-red-300"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                    <input type="text" value={post.title || ''} onChange={(e) => updateArrayItem('vlogPosts', idx, 'title', e.target.value)} placeholder="Article Headline" className={adminInputClass} />
                    <div className="grid gap-2 sm:grid-cols-3">
                      <input type="text" value={post.badge || ''} onChange={(e) => updateArrayItem('vlogPosts', idx, 'badge', e.target.value)} placeholder="Badge" className={adminInputClass} />
                      <select value={post.category || 'style'} onChange={(e) => updateArrayItem('vlogPosts', idx, 'category', e.target.value)} className={adminInputClass}>
                        <option value="style">Frame Styling</option>
                        <option value="lenses">Lens Science</option>
                        <option value="store">Store Tour</option>
                        <option value="care">Eyewear Care</option>
                      </select>
                      <input type="text" value={post.readTime || ''} onChange={(e) => updateArrayItem('vlogPosts', idx, 'readTime', e.target.value)} placeholder="Read Time" className={adminInputClass} />
                    </div>
                    <textarea rows={2} value={post.excerpt || ''} onChange={(e) => updateArrayItem('vlogPosts', idx, 'excerpt', e.target.value)} placeholder="Short Excerpt" className={adminInputClass} />
                    <textarea rows={3} value={post.body || ''} onChange={(e) => updateArrayItem('vlogPosts', idx, 'body', e.target.value)} placeholder="Full Article Body" className={adminInputClass} />
                    <SectionImageControl
                      label="Vlog Cover Photo"
                      value={post.image}
                      onChange={(url) => updateArrayItem('vlogPosts', idx, 'image', url)}
                      folder="/eyzora/posters"
                      mediaItems={mediaItems}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 24: HEADER, FOOTER, LOGO & WHATSAPP CONCIERGE */}
          {currentTab.id === 'brand' && (
            <div className="space-y-4">
              <SectionImageControl
                label="Brand Header & Footer Logo (Transparent PNG)"
                value={config.brandLogoUrl}
                onChange={(url) => updateField('brandLogoUrl', url)}
                folder="/eyzora/brand"
                mediaItems={mediaItems}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-semibold text-[#F3EADB]">Brand Subtitle Tagline</label>
                  <input type="text" value={config.brandTagline || ''} onChange={(e) => updateField('brandTagline', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Studio Hours</label>
                  <input type="text" value={config.studioHours || ''} onChange={(e) => updateField('studioHours', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Studio Address Line</label>
                  <input type="text" value={config.studioAddress || ''} onChange={(e) => updateField('studioAddress', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Support Phone</label>
                  <input type="text" value={config.studioPhone || ''} onChange={(e) => updateField('studioPhone', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">Support Email</label>
                  <input type="email" value={config.studioEmail || ''} onChange={(e) => updateField('studioEmail', e.target.value)} className={adminInputClass} />
                </div>
                <div>
                  <label className="font-semibold text-[#F3EADB]">WhatsApp Number (with Country Code, e.g. 919820044120)</label>
                  <input type="text" value={config.whatsappNumber || ''} onChange={(e) => updateField('whatsappNumber', e.target.value)} className={adminInputClass} />
                </div>
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Default Floating WhatsApp Prefilled Message</label>
                <textarea rows={2} value={config.whatsappMessage || ''} onChange={(e) => updateField('whatsappMessage', e.target.value)} className={adminInputClass} />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Footer Brand Summary Paragraph</label>
                <textarea rows={2} value={config.footerSummary || ''} onChange={(e) => updateField('footerSummary', e.target.value)} className={adminInputClass} />
              </div>
            </div>
          )}
        </div>

        {/* Bottom Pagination Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4AF37]/35 bg-[#192C23] px-4 py-3">
          <button
            type="button"
            disabled={activeTabIdx === 0}
            onClick={() => setActiveTabIdx((prev) => Math.max(0, prev - 1))}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#3B5C4B] bg-[#16261E] px-4 py-2 text-xs font-semibold text-[#F3EADB] transition hover:border-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ChevronLeft size={14} /> Previous Section
          </button>

          <div className="flex items-center gap-3 text-xs">
            <span className="font-mono font-bold text-[#E8C468]">
              Section {activeTabIdx + 1} / {WEB_UI_TABS.length}
            </span>
            <span className="hidden text-[#CFC4B2] sm:inline">· {currentTab.label}</span>
          </div>

          <button
            type="button"
            disabled={activeTabIdx === WEB_UI_TABS.length - 1}
            onClick={() => setActiveTabIdx((prev) => Math.min(WEB_UI_TABS.length - 1, prev + 1))}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#2D493B] px-4 py-2 text-xs font-semibold text-[#E8C468] transition hover:bg-[#E55A2B] hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
          >
            Next Section <ChevronRight size={14} />
          </button>
        </div>
      </form>
    </div>
  );
}
