'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Globe,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Upload,
  Loader2,
  ExternalLink,
  Plus,
  Trash2,
  RotateCcw,
} from 'lucide-react';
import {
  adminFetchSetting,
  adminSaveSetting,
  adminFetchProducts,
  DEFAULT_WEBSITE_CONFIG,
} from '../../../lib/adminStore';
import { uploadToImageKit } from '../../../lib/imagekit';

const WEB_UI_TABS = [
  { id: 'hero', num: '00', label: 'Hero Banner', anchor: '#hero' },
  { id: 'products', num: '01', label: 'Products & Strip', anchor: '#products' },
  { id: 'offers', num: '02', label: 'Offers Section', anchor: '#offers' },
  { id: 'categories', num: '03', label: 'Categories', anchor: '#categories' },
  { id: 'featured', num: '04', label: 'Featured Frames', anchor: '#featured-products' },
  { id: 'contactlenses', num: '05', label: 'Contact Lenses', anchor: '#contact-lenses' },
  { id: 'lens', num: '06', label: 'Lens Tech Lab', anchor: '#lens-technology' },
  { id: 'lookbook', num: '07', label: 'Model Lookbook', anchor: '#lookbook' },
  { id: 'eyeexam', num: '08', label: 'Eye Exam Studio', anchor: '#eye-exam' },
  { id: 'fitguide', num: '09', label: 'Fit Guide', anchor: '#face-shape-guide' },
  { id: 'whyeyzora', num: '10', label: 'Why Eyzora', anchor: '#why-eyzora' },
  { id: 'reviews', num: '11', label: 'Patient Stories', anchor: '#testimonials' },
  { id: 'newsletter', num: '12', label: 'Newsletter Club', anchor: '#newsletter' },
];

const inputClass =
  'mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-xs text-[#F3EADB] placeholder-[#7C9386] focus:border-[#D4AF37] focus:outline-none';

function SectionImageControl({ label, value, onChange, folder = '/eyzora/web-ui' }) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    try {
      const res = await uploadToImageKit(file, folder);
      if (res?.url) onChange(res.url);
    } catch (err) {
      setUploadError(err?.message || 'Upload failed — paste a URL instead.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div>
      <label className="font-semibold text-[#F3EADB]">{label}</label>
      <div className="mt-1.5 flex items-center gap-3">
        {value && (
          <img
            src={value}
            alt={label}
            className="h-12 w-16 shrink-0 rounded-lg border border-[#D4AF37]/40 bg-[#F3EADB] object-cover"
          />
        )}
        <div className="flex flex-1 flex-wrap gap-2">
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/home-images/... or https://..."
            className="min-w-[180px] flex-1 rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 font-mono text-[11px] text-[#F3EADB] focus:border-[#D4AF37] focus:outline-none"
          />
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#D4AF37]/50 bg-[#16261E] px-3 py-2 text-[11px] font-bold text-[#E8C468] hover:border-[#E55A2B]">
            {uploading ? <Loader2 size={13} className="animate-spin" /> : <Upload size={13} />}
            <span>{uploading ? 'Uploading...' : 'Upload'}</span>
            <input type="file" accept="image/*" disabled={uploading} onChange={handleUpload} className="hidden" />
          </label>
        </div>
      </div>
      {uploadError && <p className="mt-1 text-[11px] text-red-300">{uploadError}</p>}
    </div>
  );
}

export default function WebsiteContentManager() {
  const [config, setConfig] = useState(DEFAULT_WEBSITE_CONFIG);
  const [products, setProducts] = useState([]);
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [savedToast, setSavedToast] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminFetchSetting('website', DEFAULT_WEBSITE_CONFIG).then((data) => {
      setConfig({
        ...DEFAULT_WEBSITE_CONFIG,
        ...data,
        heroSlides: Array.isArray(data?.heroSlides) && data.heroSlides.length > 0
          ? data.heroSlides
          : DEFAULT_WEBSITE_CONFIG.heroSlides,
        lookbookItems: Array.isArray(data?.lookbookItems) && data.lookbookItems.length > 0
          ? data.lookbookItems
          : DEFAULT_WEBSITE_CONFIG.lookbookItems,
        testimonials: Array.isArray(data?.testimonials) && data.testimonials.length > 0
          ? data.testimonials
          : DEFAULT_WEBSITE_CONFIG.testimonials,
        whyPillars: Array.isArray(data?.whyPillars) && data.whyPillars.length > 0
          ? data.whyPillars
          : DEFAULT_WEBSITE_CONFIG.whyPillars,
      });
    });
    adminFetchProducts().then(setProducts);
  }, []);

  const currentTab = WEB_UI_TABS[activeTabIdx] || WEB_UI_TABS[0];

  const notifySaved = (msg) => {
    setSavedToast(msg);
    setTimeout(() => setSavedToast(''), 2800);
  };

  const handleSave = async (e) => {
    e?.preventDefault();
    setSaving(true);
    try {
      await adminSaveSetting('website', config);
      notifySaved(`Web UI saved & synced! (${currentTab.num} ${currentTab.label} updated live)`);
    } finally {
      setSaving(false);
    }
  };

  const updateField = (key, val) => {
    setConfig((prev) => ({ ...prev, [key]: val }));
  };

  const updateSlide = (idx, key, val) => {
    setConfig((prev) => ({
      ...prev,
      heroSlides: prev.heroSlides.map((s, i) => (i === idx ? { ...s, [key]: val } : s)),
    }));
  };

  const updateLook = (idx, key, val) => {
    setConfig((prev) => ({
      ...prev,
      lookbookItems: prev.lookbookItems.map((item, i) => (i === idx ? { ...item, [key]: val } : item)),
    }));
  };

  const addLook = () => {
    setConfig((prev) => ({
      ...prev,
      lookbookItems: [
        ...(prev.lookbookItems || []),
        {
          id: `m-${Date.now()}`,
          src: '/home-images/model-images/m1.png',
          title: 'New Studio Silhouette',
          category: 'eyeglasses',
          tag: 'New Look',
          caption: 'Hand-crafted silhouette curated for everyday prescription clarity.',
        },
      ],
    }));
  };

  const removeLook = (idx) => {
    setConfig((prev) => ({
      ...prev,
      lookbookItems: prev.lookbookItems.filter((_, i) => i !== idx),
    }));
  };

  const updateReview = (idx, key, val) => {
    setConfig((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((r, i) => (i === idx ? { ...r, [key]: val } : r)),
    }));
  };

  const addReview = () => {
    setConfig((prev) => ({
      ...prev,
      testimonials: [
        ...(prev.testimonials || []),
        {
          id: `rev-${Date.now()}`,
          customer: 'New Customer',
          city: 'Deoria, U.P.',
          frameBought: 'Aurelia Titanium Round',
          rating: 5,
          quote: 'Crystal-clear lenses and super lightweight frame comfort all day!',
          verified: true,
        },
      ],
    }));
  };

  const removeReview = (idx) => {
    setConfig((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((_, i) => i !== idx),
    }));
  };

  const updateWhyPillar = (idx, key, val) => {
    setConfig((prev) => ({
      ...prev,
      whyPillars: prev.whyPillars.map((p, i) => (i === idx ? { ...p, [key]: val } : p)),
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
    const patchMap = {
      hero: {
        heroTagline: DEFAULT_WEBSITE_CONFIG.heroTagline,
        heroPrimaryCta: DEFAULT_WEBSITE_CONFIG.heroPrimaryCta,
        heroSecondaryCta: DEFAULT_WEBSITE_CONFIG.heroSecondaryCta,
        heroSlides: DEFAULT_WEBSITE_CONFIG.heroSlides,
      },
      products: {
        announcementText: DEFAULT_WEBSITE_CONFIG.announcementText,
        productsHeading: DEFAULT_WEBSITE_CONFIG.productsHeading,
        productsAccent: DEFAULT_WEBSITE_CONFIG.productsAccent,
        productsCtaLabel: DEFAULT_WEBSITE_CONFIG.productsCtaLabel,
      },
      offers: {
        offersEyebrow: DEFAULT_WEBSITE_CONFIG.offersEyebrow,
        offersTitle: DEFAULT_WEBSITE_CONFIG.offersTitle,
        offersAccent: DEFAULT_WEBSITE_CONFIG.offersAccent,
        offersSubtitle: DEFAULT_WEBSITE_CONFIG.offersSubtitle,
      },
      categories: {
        categoryEyebrow: DEFAULT_WEBSITE_CONFIG.categoryEyebrow,
        categoryTitle: DEFAULT_WEBSITE_CONFIG.categoryTitle,
        categoryAccent: DEFAULT_WEBSITE_CONFIG.categoryAccent,
        enabledCategories: DEFAULT_WEBSITE_CONFIG.enabledCategories,
      },
      featured: {
        featuredEyebrow: DEFAULT_WEBSITE_CONFIG.featuredEyebrow,
        featuredTitle: DEFAULT_WEBSITE_CONFIG.featuredTitle,
        featuredAccent: DEFAULT_WEBSITE_CONFIG.featuredAccent,
        featuredProductIds: DEFAULT_WEBSITE_CONFIG.featuredProductIds,
      },
      contactlenses: {
        contactLensesEyebrow: DEFAULT_WEBSITE_CONFIG.contactLensesEyebrow,
        contactLensesTitle: DEFAULT_WEBSITE_CONFIG.contactLensesTitle,
        contactLensesAccent: DEFAULT_WEBSITE_CONFIG.contactLensesAccent,
        contactLensesSubtitle: DEFAULT_WEBSITE_CONFIG.contactLensesSubtitle,
      },
      lookbook: {
        lookbookEyebrow: DEFAULT_WEBSITE_CONFIG.lookbookEyebrow,
        lookbookTitle: DEFAULT_WEBSITE_CONFIG.lookbookTitle,
        lookbookAccent: DEFAULT_WEBSITE_CONFIG.lookbookAccent,
        lookbookSubtitle: DEFAULT_WEBSITE_CONFIG.lookbookSubtitle,
        lookbookItems: DEFAULT_WEBSITE_CONFIG.lookbookItems,
      },
      lens: {
        lensEyebrow: DEFAULT_WEBSITE_CONFIG.lensEyebrow,
        lensTitle: DEFAULT_WEBSITE_CONFIG.lensTitle,
        lensAccent: DEFAULT_WEBSITE_CONFIG.lensAccent,
        lensSubtitle: DEFAULT_WEBSITE_CONFIG.lensSubtitle,
      },
      fitguide: {
        fitEyebrow: DEFAULT_WEBSITE_CONFIG.fitEyebrow,
        fitTitle: DEFAULT_WEBSITE_CONFIG.fitTitle,
        fitAccent: DEFAULT_WEBSITE_CONFIG.fitAccent,
        fitSubtitle: DEFAULT_WEBSITE_CONFIG.fitSubtitle,
        fitBgImage: DEFAULT_WEBSITE_CONFIG.fitBgImage,
      },
      eyeexam: {
        examEyebrow: DEFAULT_WEBSITE_CONFIG.examEyebrow,
        examTitle: DEFAULT_WEBSITE_CONFIG.examTitle,
        examAccent: DEFAULT_WEBSITE_CONFIG.examAccent,
        examSubtitle: DEFAULT_WEBSITE_CONFIG.examSubtitle,
        eyeExamNotice: DEFAULT_WEBSITE_CONFIG.eyeExamNotice,
        examHoursText: DEFAULT_WEBSITE_CONFIG.examHoursText,
        examImage: DEFAULT_WEBSITE_CONFIG.examImage,
        examCtaPrimary: DEFAULT_WEBSITE_CONFIG.examCtaPrimary,
        examCtaSecondary: DEFAULT_WEBSITE_CONFIG.examCtaSecondary,
      },
      reviews: {
        reviewsEyebrow: DEFAULT_WEBSITE_CONFIG.reviewsEyebrow,
        reviewsTitle: DEFAULT_WEBSITE_CONFIG.reviewsTitle,
        reviewsAccent: DEFAULT_WEBSITE_CONFIG.reviewsAccent,
        reviewsSubtitle: DEFAULT_WEBSITE_CONFIG.reviewsSubtitle,
        testimonials: DEFAULT_WEBSITE_CONFIG.testimonials,
      },
      whyeyzora: {
        whyEyebrow: DEFAULT_WEBSITE_CONFIG.whyEyebrow,
        whyTitleLine1: DEFAULT_WEBSITE_CONFIG.whyTitleLine1,
        whyTitleLine2: DEFAULT_WEBSITE_CONFIG.whyTitleLine2,
        whyPillars: DEFAULT_WEBSITE_CONFIG.whyPillars,
      },
      newsletter: {
        newsletterBadge: DEFAULT_WEBSITE_CONFIG.newsletterBadge,
        newsletterTitle: DEFAULT_WEBSITE_CONFIG.newsletterTitle,
        newsletterSubtitle: DEFAULT_WEBSITE_CONFIG.newsletterSubtitle,
        newsletterCouponCode: DEFAULT_WEBSITE_CONFIG.newsletterCouponCode,
        newsletterCtaText: DEFAULT_WEBSITE_CONFIG.newsletterCtaText,
      },
    };
    const patch = patchMap[currentTab.id];
    if (patch) {
      setConfig((prev) => ({ ...prev, ...patch }));
      notifySaved(`${currentTab.label} reset to defaults — click Save Web UI to apply.`);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="rounded-full bg-[#E55A2B]/20 px-3 py-0.5 font-mono text-[10px] font-bold text-[#FF7F50] uppercase">
            Web UI · Dynamic Home CMS ({activeTabIdx + 1} / {WEB_UI_TABS.length})
          </span>
          <h1 className="mt-1 font-luxury text-2xl font-semibold text-[#F3EADB] sm:text-3xl">
            Web UI Section Studio
          </h1>
          <p className="text-xs text-[#CFC4B2]">
            Har section tab par click karke ya Next/Prev pagination se Home page ki har ek details dynamically update karein.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/${currentTab.anchor}`}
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
            <Globe size={14} /> {saving ? 'Saving Web UI...' : 'Save Web UI'}
          </button>
        </div>
      </div>

      {savedToast && (
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#2D493B] px-4 py-2 text-xs font-semibold text-[#E8C468]">
          <CheckCircle2 size={14} /> {savedToast}
        </div>
      )}

      {/* Paginated Tab Strip (All 12 Home Page Sections) */}
      <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#192C23] p-2.5">
        <div className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {WEB_UI_TABS.map((tab, idx) => {
            const active = idx === activeTabIdx;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabIdx(idx)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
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
              Section {currentTab.num} · Dynamic Editor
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

        {/* PAGE 00: HERO BANNER */}
        {currentTab.id === 'hero' && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="font-semibold text-[#F3EADB]">Primary Hero Badge / Tagline</label>
                <input
                  type="text"
                  value={config.heroTagline || ''}
                  onChange={(e) => updateField('heroTagline', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Primary CTA Button Text</label>
                <input
                  type="text"
                  value={config.heroPrimaryCta || ''}
                  onChange={(e) => updateField('heroPrimaryCta', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Secondary CTA Button Text</label>
                <input
                  type="text"
                  value={config.heroSecondaryCta || ''}
                  onChange={(e) => updateField('heroSecondaryCta', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-luxury text-xs font-bold tracking-wider text-[#E8C468] uppercase">
                Hero Slides ({config.heroSlides?.length || 0})
              </h3>
              <div className="grid gap-4 lg:grid-cols-2">
                {(config.heroSlides || []).map((slide, idx) => (
                  <div key={idx} className="space-y-3 rounded-2xl border border-[#355545] bg-[#16261E]/85 p-4">
                    <p className="font-mono text-[11px] font-bold text-[#FF7F50]">SLIDE 0{idx + 1}</p>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Badge</label>
                        <input
                          type="text"
                          value={slide.badge || ''}
                          onChange={(e) => updateSlide(idx, 'badge', e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Headline Line 1</label>
                        <input
                          type="text"
                          value={slide.title1 || ''}
                          onChange={(e) => updateSlide(idx, 'title1', e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Headline Highlight (Line 2)</label>
                        <input
                          type="text"
                          value={slide.title2 || ''}
                          onChange={(e) => updateSlide(idx, 'title2', e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-[#F3EADB]">Subtitle</label>
                        <input
                          type="text"
                          value={slide.subtitle || ''}
                          onChange={(e) => updateSlide(idx, 'subtitle', e.target.value)}
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <SectionImageControl
                      label="Slide Banner Image"
                      value={slide.src}
                      onChange={(url) => updateSlide(idx, 'src', url)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PAGE 01: ANNOUNCEMENT MARQUEE & PRODUCTS BAR */}
        {currentTab.id === 'products' && (
          <div className="space-y-4">
            <div>
              <label className="font-semibold text-[#F3EADB]">Top Marquee Live Announcement Copy</label>
              <input
                type="text"
                value={config.announcementText || ''}
                onChange={(e) => updateField('announcementText', e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="font-semibold text-[#F3EADB]">Section Title</label>
                <input
                  type="text"
                  value={config.productsHeading || ''}
                  onChange={(e) => updateField('productsHeading', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Italic Accent Word</label>
                <input
                  type="text"
                  value={config.productsAccent || ''}
                  onChange={(e) => updateField('productsAccent', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Shop CTA Button Label</label>
                <input
                  type="text"
                  value={config.productsCtaLabel || ''}
                  onChange={(e) => updateField('productsCtaLabel', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <p className="rounded-2xl border border-[#D4AF37]/30 bg-[#16261E] p-3.5 text-[#CFC4B2]">
              Products strip automatically lists your live catalog frames. Upload/edit frames from{' '}
              <Link href="/admin/products" className="font-bold text-[#E8C468] underline">
                Products Manager →
              </Link>
            </p>
          </div>
        )}

        {/* PAGE 02: OFFERS SECTION */}
        {currentTab.id === 'offers' && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                <input
                  type="text"
                  value={config.offersEyebrow || ''}
                  onChange={(e) => updateField('offersEyebrow', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Main Title</label>
                <input
                  type="text"
                  value={config.offersTitle || ''}
                  onChange={(e) => updateField('offersTitle', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Accent Word</label>
                <input
                  type="text"
                  value={config.offersAccent || ''}
                  onChange={(e) => updateField('offersAccent', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className="font-semibold text-[#F3EADB]">Offers Section Subtitle</label>
              <input
                type="text"
                value={config.offersSubtitle || ''}
                onChange={(e) => updateField('offersSubtitle', e.target.value)}
                className={inputClass}
              />
            </div>
            <p className="rounded-2xl border border-[#D4AF37]/30 bg-[#16261E] p-3.5 text-[#CFC4B2]">
              Offer cards &amp; promo codes inside this slider pull directly from{' '}
              <Link href="/admin/coupons" className="font-bold text-[#E8C468] underline">
                Coupons &amp; Offers Manager →
              </Link>
            </p>
          </div>
        )}

        {/* PAGE 03: SHOP BY CATEGORY */}
        {currentTab.id === 'categories' && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                <input
                  type="text"
                  value={config.categoryEyebrow || ''}
                  onChange={(e) => updateField('categoryEyebrow', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Main Title</label>
                <input
                  type="text"
                  value={config.categoryTitle || ''}
                  onChange={(e) => updateField('categoryTitle', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Italic Accent Word</label>
                <input
                  type="text"
                  value={config.categoryAccent || ''}
                  onChange={(e) => updateField('categoryAccent', e.target.value)}
                  className={inputClass}
                />
              </div>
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
          </div>
        )}

        {/* PAGE 04: FEATURED PRODUCTS */}
        {currentTab.id === 'featured' && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="font-semibold text-[#F3EADB]">Badge Eyebrow</label>
                <input
                  type="text"
                  value={config.featuredEyebrow || ''}
                  onChange={(e) => updateField('featuredEyebrow', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Heading</label>
                <input
                  type="text"
                  value={config.featuredTitle || ''}
                  onChange={(e) => updateField('featuredTitle', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Italic Accent Word</label>
                <input
                  type="text"
                  value={config.featuredAccent || ''}
                  onChange={(e) => updateField('featuredAccent', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <p className="font-semibold text-[#F3EADB]">Select Frames for Orbital Featured Carousel</p>
              <div className="mt-2.5 grid max-h-80 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
                {products.map((p) => {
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
                        <p className="text-[11px] text-[#CFC4B2]">
                          {p.brand} · {p.category}
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={Boolean(checked)}
                        onChange={() => toggleFeatured(p.id)}
                        className="h-4 w-4 accent-[#E55A2B]"
                      />
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* PAGE 05: CONTACT LENSES */}
        {currentTab.id === 'contactlenses' && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                <input
                  type="text"
                  value={config.contactLensesEyebrow || ''}
                  onChange={(e) => updateField('contactLensesEyebrow', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Main Title</label>
                <input
                  type="text"
                  value={config.contactLensesTitle || ''}
                  onChange={(e) => updateField('contactLensesTitle', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Italic Accent</label>
                <input
                  type="text"
                  value={config.contactLensesAccent || ''}
                  onChange={(e) => updateField('contactLensesAccent', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className="font-semibold text-[#F3EADB]">Subtitle</label>
              <input
                type="text"
                value={config.contactLensesSubtitle || ''}
                onChange={(e) => updateField('contactLensesSubtitle', e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* PAGE 05/07: MODEL LOOKBOOK */}
        {currentTab.id === 'lookbook' && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                <input
                  type="text"
                  value={config.lookbookEyebrow || ''}
                  onChange={(e) => updateField('lookbookEyebrow', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Main Title</label>
                <input
                  type="text"
                  value={config.lookbookTitle || ''}
                  onChange={(e) => updateField('lookbookTitle', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Accent Word</label>
                <input
                  type="text"
                  value={config.lookbookAccent || ''}
                  onChange={(e) => updateField('lookbookAccent', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className="font-semibold text-[#F3EADB]">Subtitle</label>
              <input
                type="text"
                value={config.lookbookSubtitle || ''}
                onChange={(e) => updateField('lookbookSubtitle', e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <h3 className="font-luxury text-xs font-bold tracking-wider text-[#E8C468] uppercase">
                Lookbook Model Cards ({config.lookbookItems?.length || 0})
              </h3>
              <button
                type="button"
                onClick={addLook}
                className="inline-flex items-center gap-1 rounded-full bg-[#2D493B] px-3.5 py-1.5 text-[11px] font-bold text-[#E8C468] hover:bg-[#E55A2B] hover:text-white"
              >
                <Plus size={13} /> Add Model Card
              </button>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {(config.lookbookItems || []).map((item, idx) => (
                <div key={item.id || idx} className="space-y-3 rounded-2xl border border-[#355545] bg-[#16261E]/85 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-[#FF7F50]">LOOK 0{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeLook(idx)}
                      className="inline-flex items-center gap-1 text-[11px] text-red-300 hover:text-red-200"
                    >
                      <Trash2 size={12} /> Remove
                    </button>
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    <div>
                      <label className="font-semibold text-[#F3EADB]">Title</label>
                      <input
                        type="text"
                        value={item.title || ''}
                        onChange={(e) => updateLook(idx, 'title', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-[#F3EADB]">Tag Pill</label>
                      <input
                        type="text"
                        value={item.tag || ''}
                        onChange={(e) => updateLook(idx, 'tag', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-[#F3EADB]">Filter Type</label>
                      <select
                        value={item.category || 'eyeglasses'}
                        onChange={(e) => updateLook(idx, 'category', e.target.value)}
                        className={inputClass}
                      >
                        <option value="eyeglasses">Eyeglasses</option>
                        <option value="sunglasses">Sunglasses</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="font-semibold text-[#F3EADB]">Caption</label>
                    <input
                      type="text"
                      value={item.caption || ''}
                      onChange={(e) => updateLook(idx, 'caption', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <SectionImageControl
                    label="Model Portrait"
                    value={item.src}
                    onChange={(url) => updateLook(idx, 'src', url)}
                    folder="/eyzora/lookbook"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAGE 06: LENS TECH LAB */}
        {currentTab.id === 'lens' && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                <input
                  type="text"
                  value={config.lensEyebrow || ''}
                  onChange={(e) => updateField('lensEyebrow', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Main Title</label>
                <input
                  type="text"
                  value={config.lensTitle || ''}
                  onChange={(e) => updateField('lensTitle', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Accent Title</label>
                <input
                  type="text"
                  value={config.lensAccent || ''}
                  onChange={(e) => updateField('lensAccent', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className="font-semibold text-[#F3EADB]">Lab Subtitle</label>
              <input
                type="text"
                value={config.lensSubtitle || ''}
                onChange={(e) => updateField('lensSubtitle', e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* PAGE 07: ERGONOMIC FIT GUIDE */}
        {currentTab.id === 'fitguide' && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                <input
                  type="text"
                  value={config.fitEyebrow || ''}
                  onChange={(e) => updateField('fitEyebrow', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Main Title</label>
                <input
                  type="text"
                  value={config.fitTitle || ''}
                  onChange={(e) => updateField('fitTitle', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Accent Word</label>
                <input
                  type="text"
                  value={config.fitAccent || ''}
                  onChange={(e) => updateField('fitAccent', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className="font-semibold text-[#F3EADB]">Subtitle</label>
              <input
                type="text"
                value={config.fitSubtitle || ''}
                onChange={(e) => updateField('fitSubtitle', e.target.value)}
                className={inputClass}
              />
            </div>
            <SectionImageControl
              label="Section Background Image"
              value={config.fitBgImage}
              onChange={(url) => updateField('fitBgImage', url)}
            />
          </div>
        )}

        {/* PAGE 08: EYE EXAM STUDIO */}
        {currentTab.id === 'eyeexam' && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                <input
                  type="text"
                  value={config.examEyebrow || ''}
                  onChange={(e) => updateField('examEyebrow', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Main Headline</label>
                <input
                  type="text"
                  value={config.examTitle || ''}
                  onChange={(e) => updateField('examTitle', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Italic Gold Accent</label>
                <input
                  type="text"
                  value={config.examAccent || ''}
                  onChange={(e) => updateField('examAccent', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="font-semibold text-[#F3EADB]">Short Description</label>
              <input
                type="text"
                value={config.examSubtitle || ''}
                onChange={(e) => updateField('examSubtitle', e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="font-semibold text-[#F3EADB]">Highlighted Location Notice *</label>
                <input
                  type="text"
                  value={config.eyeExamNotice || ''}
                  onChange={(e) => updateField('eyeExamNotice', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Clinic Timings &amp; Note</label>
                <input
                  type="text"
                  value={config.examHoursText || ''}
                  onChange={(e) => updateField('examHoursText', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Primary Button Label</label>
                <input
                  type="text"
                  value={config.examCtaPrimary || ''}
                  onChange={(e) => updateField('examCtaPrimary', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Secondary Button Label</label>
                <input
                  type="text"
                  value={config.examCtaSecondary || ''}
                  onChange={(e) => updateField('examCtaSecondary', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <SectionImageControl
              label="Optometry Clinic Photo"
              value={config.examImage}
              onChange={(url) => updateField('examImage', url)}
            />
          </div>
        )}

        {/* PAGE 09: PATIENT STORIES / REVIEWS */}
        {currentTab.id === 'reviews' && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                <input
                  type="text"
                  value={config.reviewsEyebrow || ''}
                  onChange={(e) => updateField('reviewsEyebrow', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Main Title</label>
                <input
                  type="text"
                  value={config.reviewsTitle || ''}
                  onChange={(e) => updateField('reviewsTitle', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Accent Words</label>
                <input
                  type="text"
                  value={config.reviewsAccent || ''}
                  onChange={(e) => updateField('reviewsAccent', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className="font-semibold text-[#F3EADB]">Subtitle</label>
              <input
                type="text"
                value={config.reviewsSubtitle || ''}
                onChange={(e) => updateField('reviewsSubtitle', e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <h3 className="font-luxury text-xs font-bold tracking-wider text-[#E8C468] uppercase">
                Customer Testimonials ({config.testimonials?.length || 0})
              </h3>
              <button
                type="button"
                onClick={addReview}
                className="inline-flex items-center gap-1 rounded-full bg-[#2D493B] px-3.5 py-1.5 text-[11px] font-bold text-[#E8C468] hover:bg-[#E55A2B] hover:text-white"
              >
                <Plus size={13} /> Add Review
              </button>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {(config.testimonials || []).map((rev, idx) => (
                <div key={rev.id || idx} className="space-y-3 rounded-2xl border border-[#355545] bg-[#16261E]/85 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-[#FF7F50]">REVIEW 0{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeReview(idx)}
                      className="inline-flex items-center gap-1 text-[11px] text-red-300 hover:text-red-200"
                    >
                      <Trash2 size={12} /> Remove
                    </button>
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    <div>
                      <label className="font-semibold text-[#F3EADB]">Customer Name</label>
                      <input
                        type="text"
                        value={rev.customer || ''}
                        onChange={(e) => updateReview(idx, 'customer', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-[#F3EADB]">City</label>
                      <input
                        type="text"
                        value={rev.city || ''}
                        onChange={(e) => updateReview(idx, 'city', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-[#F3EADB]">Frame Bought</label>
                      <input
                        type="text"
                        value={rev.frameBought || ''}
                        onChange={(e) => updateReview(idx, 'frameBought', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-semibold text-[#F3EADB]">Quote</label>
                    <textarea
                      rows={2}
                      value={rev.quote || ''}
                      onChange={(e) => updateReview(idx, 'quote', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAGE 10: WHY EYZORA */}
        {currentTab.id === 'whyeyzora' && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
                <input
                  type="text"
                  value={config.whyEyebrow || ''}
                  onChange={(e) => updateField('whyEyebrow', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Title Line 1</label>
                <input
                  type="text"
                  value={config.whyTitleLine1 || ''}
                  onChange={(e) => updateField('whyTitleLine1', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Title Line 2 (Gold Italic)</label>
                <input
                  type="text"
                  value={config.whyTitleLine2 || ''}
                  onChange={(e) => updateField('whyTitleLine2', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {(config.whyPillars || []).map((pillar, idx) => (
                <div key={pillar.num || idx} className="space-y-2.5 rounded-2xl border border-[#355545] bg-[#16261E]/85 p-4">
                  <span className="font-mono text-[11px] font-bold text-[#FF7F50]">PILLAR {pillar.num}</span>
                  <div>
                    <label className="font-semibold text-[#F3EADB]">Title</label>
                    <input
                      type="text"
                      value={pillar.title || ''}
                      onChange={(e) => updateWhyPillar(idx, 'title', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-[#F3EADB]">Description</label>
                    <input
                      type="text"
                      value={pillar.description || ''}
                      onChange={(e) => updateWhyPillar(idx, 'description', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <div>
                      <label className="font-semibold text-[#F3EADB]">Highlight Tag</label>
                      <input
                        type="text"
                        value={pillar.tag || ''}
                        onChange={(e) => updateWhyPillar(idx, 'tag', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-[#F3EADB]">Target Link</label>
                      <input
                        type="text"
                        value={pillar.href || ''}
                        onChange={(e) => updateWhyPillar(idx, 'href', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAGE 11: PRIVATE CLUB / NEWSLETTER */}
        {currentTab.id === 'newsletter' && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="font-semibold text-[#F3EADB]">Club Badge</label>
                <input
                  type="text"
                  value={config.newsletterBadge || ''}
                  onChange={(e) => updateField('newsletterBadge', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Headline</label>
                <input
                  type="text"
                  value={config.newsletterTitle || ''}
                  onChange={(e) => updateField('newsletterTitle', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className="font-semibold text-[#F3EADB]">Description</label>
              <textarea
                rows={2}
                value={config.newsletterSubtitle || ''}
                onChange={(e) => updateField('newsletterSubtitle', e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="font-semibold text-[#F3EADB]">Club Coupon Code Shown on Subscribe</label>
                <input
                  type="text"
                  value={config.newsletterCouponCode || ''}
                  onChange={(e) => updateField('newsletterCouponCode', e.target.value.toUpperCase())}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#F3EADB]">Submit Button Label</label>
                <input
                  type="text"
                  value={config.newsletterCtaText || ''}
                  onChange={(e) => updateField('newsletterCtaText', e.target.value)}
                  className={inputClass}
                />
              </div>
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
            Page {activeTabIdx + 1} / {WEB_UI_TABS.length}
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
  );
}
