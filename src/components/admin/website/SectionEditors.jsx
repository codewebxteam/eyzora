'use client';

import { useState, useMemo, useEffect } from 'react';
import { Upload, Loader2, Plus, Trash2, Images, X, Search } from 'lucide-react';
import { uploadToImageKit } from '../../../lib/imagekit';
import PaginationControls from '../../common/PaginationControls';

export const adminInputClass =
  'mt-1 w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 text-xs text-[#F3EADB] placeholder-[#7C9386] focus:border-[#D4AF37] focus:outline-none';

/**
 * Reusable single-image input supporting direct ImageKit file upload, manual URL editing,
 * and choosing from already-synced Firebase Media Library assets.
 */
export function SectionImageControl({
  label,
  value,
  onChange,
  folder = '/eyzora/web-ui',
  mediaItems = [],
  accept = 'image/*',
  placeholder = '/home-images/... or https://ik.imagekit.io/...',
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [libQuery, setLibQuery] = useState('');
  const isVideoField = accept.includes('video');

  const filteredMedia = useMemo(() => {
    const q = libQuery.trim().toLowerCase();
    const list = !q
      ? mediaItems
      : mediaItems.filter((m) =>
          `${m.label || ''} ${m.localPath || ''} ${m.category || ''}`.toLowerCase().includes(q)
        );
    return list.slice(0, 24);
  }, [mediaItems, libQuery]);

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
        {value && isVideoField && (
          <video
            src={value}
            muted
            playsInline
            className="h-12 w-16 shrink-0 rounded-lg border border-[#D4AF37]/40 bg-[#121F18] object-cover"
          />
        )}
        {value && !isVideoField && (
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
            placeholder={placeholder}
            className="min-w-[160px] flex-1 rounded-xl border border-[#3B5C4B] bg-[#16261E] px-3 py-2 font-mono text-[11px] text-[#F3EADB] focus:border-[#D4AF37] focus:outline-none"
          />
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#D4AF37]/50 bg-[#16261E] px-3 py-2 text-[11px] font-bold text-[#E8C468] hover:border-[#E55A2B]">
            {uploading ? <Loader2 size={13} className="animate-spin" /> : <Upload size={13} />}
            <span>{uploading ? 'Uploading...' : isVideoField ? 'Upload Video' : 'Upload'}</span>
            <input type="file" accept={accept} disabled={uploading} onChange={handleUpload} className="hidden" />
          </label>
          {!isVideoField && mediaItems.length > 0 && (
            <button
              type="button"
              onClick={() => setPickerOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-xl border border-[#3B5C4B] bg-[#16261E] px-2.5 py-2 text-[11px] font-semibold text-[#CFC4B2] hover:border-[#D4AF37] hover:text-[#E8C468]"
            >
              <Images size={13} /> Library
            </button>
          )}
        </div>
      </div>

      {pickerOpen && mediaItems.length > 0 && (
        <div className="mt-2 rounded-2xl border border-[#D4AF37]/40 bg-[#121F18] p-2.5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] font-bold tracking-wider text-[#E8C468] uppercase">
              Synced ImageKit Library ({mediaItems.length})
            </span>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={libQuery}
                onChange={(e) => setLibQuery(e.target.value)}
                placeholder="Search image..."
                className="w-36 rounded-lg border border-[#3B5C4B] bg-[#16261E] px-2 py-1 text-[10px] text-[#F3EADB] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                className="text-[#CFC4B2] hover:text-white"
              >
                <X size={13} />
              </button>
            </div>
          </div>
          <div className="grid max-h-44 grid-cols-4 gap-1.5 overflow-y-auto sm:grid-cols-6">
            {filteredMedia.map((m) => (
              <button
                key={m.localPath}
                type="button"
                onClick={() => {
                  onChange(m.url);
                  setPickerOpen(false);
                }}
                title={m.label}
                className="overflow-hidden rounded-lg border border-[#355545] bg-[#16261E] transition hover:border-[#E55A2B]"
              >
                <img src={m.url} alt={m.label} className="aspect-[4/3] w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {uploadError && <p className="mt-1 text-[11px] text-red-300">{uploadError}</p>}
    </div>
  );
}

/**
 * Reusable editor for FullBleedCampaignBanner blocks (Duo Offer, Sun Drive, Coastal Mirror).
 */
export function BannerConfigEditor({ title, value = {}, onChange, mediaItems = [] }) {
  const update = (k, v) => onChange({ ...value, [k]: v });
  return (
    <div className="space-y-3 rounded-2xl border border-[#D4AF37]/35 bg-[#16261E]/85 p-4">
      <p className="font-luxury text-xs font-bold tracking-wider text-[#E8C468] uppercase">{title}</p>
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label className="font-semibold text-[#F3EADB]">Top Badge</label>
          <input
            type="text"
            value={value.tagBadge || ''}
            onChange={(e) => update('tagBadge', e.target.value)}
            className={adminInputClass}
          />
        </div>
        <div>
          <label className="font-semibold text-[#F3EADB]">Eyebrow</label>
          <input
            type="text"
            value={value.eyebrow || ''}
            onChange={(e) => update('eyebrow', e.target.value)}
            className={adminInputClass}
          />
        </div>
        <div>
          <label className="font-semibold text-[#F3EADB]">Headline</label>
          <input
            type="text"
            value={value.title || ''}
            onChange={(e) => update('title', e.target.value)}
            className={adminInputClass}
          />
        </div>
        <div>
          <label className="font-semibold text-[#F3EADB]">Accent Line</label>
          <input
            type="text"
            value={value.accent || ''}
            onChange={(e) => update('accent', e.target.value)}
            className={adminInputClass}
          />
        </div>
        <div>
          <label className="font-semibold text-[#F3EADB]">CTA Label</label>
          <input
            type="text"
            value={value.ctaLabel || ''}
            onChange={(e) => update('ctaLabel', e.target.value)}
            className={adminInputClass}
          />
        </div>
        <div>
          <label className="font-semibold text-[#F3EADB]">CTA Link</label>
          <input
            type="text"
            value={value.ctaHref || ''}
            onChange={(e) => update('ctaHref', e.target.value)}
            className={adminInputClass}
          />
        </div>
      </div>
      <SectionImageControl
        label="Panoramic Poster Image"
        value={value.imageSrc}
        onChange={(url) => update('imageSrc', url)}
        folder="/eyzora/posters"
        mediaItems={mediaItems}
      />
    </div>
  );
}

/**
 * Reusable CRUD editor for any array of visual poster/campaign cards across Home sections.
 */
export function PosterListEditor({
  heading,
  items = [],
  onChange,
  fields = ['title', 'tag', 'href'],
  srcKey = 'src',
  defaultNewItem,
  folder = '/eyzora/posters',
  mediaItems = [],
  allowAddRemove = true,
}) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  const indexed = useMemo(
    () => items.map((item, origIdx) => ({ item, origIdx })),
    [items]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return indexed;
    return indexed.filter(({ item }) =>
      JSON.stringify(item).toLowerCase().includes(q)
    );
  }, [indexed, search]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  const updateItem = (origIdx, key, val) => {
    onChange(items.map((it, i) => (i === origIdx ? { ...it, [key]: val } : it)));
  };

  const addItem = () => {
    onChange([
      ...(items || []),
      defaultNewItem || {
        src: '/home-images/posters/poster-titanium-craft.jpg',
        title: 'New Visual Poster',
        tag: 'Atelier Drop',
        href: '/shop',
      },
    ]);
  };

  const removeItem = (origIdx) => {
    onChange(items.filter((_, i) => i !== origIdx));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-semibold text-[#F3EADB]">
          {heading} ({items.length})
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {items.length > 6 && (
            <div className="relative">
              <Search size={12} className="absolute top-1/2 left-2.5 -translate-y-1/2 text-[#E8C468]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter cards..."
                className="w-40 rounded-full border border-[#3B5C4B] bg-[#16261E] py-1 pr-3 pl-7 text-[11px] text-[#F3EADB] focus:outline-none"
              />
            </div>
          )}
          {allowAddRemove && (
            <button
              type="button"
              onClick={addItem}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B] px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#FF7F50]"
            >
              <Plus size={12} /> Add Poster / Card
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {paginated.map(({ item, origIdx }) => (
          <div
            key={item.id || `${origIdx}-${item.title || item.label || ''}`}
            className="space-y-3 rounded-2xl border border-[#355545] bg-[#16261E]/85 p-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold text-[#FF7F50]">CARD 0{origIdx + 1}</span>
              {allowAddRemove && items.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeItem(origIdx)}
                  className="rounded-lg border border-red-400/35 p-1 text-red-300 hover:bg-red-950/50"
                  aria-label="Remove item"
                >
                  <Trash2 size={12} />
                </button>
              )}
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field} className={field === 'caption' ? 'sm:col-span-2' : ''}>
                  <label className="font-semibold capitalize text-[#F3EADB]">{field}</label>
                  <input
                    type="text"
                    value={item[field] || ''}
                    onChange={(e) => updateItem(origIdx, field, e.target.value)}
                    className={adminInputClass}
                  />
                </div>
              ))}
            </div>

            <SectionImageControl
              label="Image (Upload / Library / URL)"
              value={item[srcKey]}
              onChange={(url) => updateItem(origIdx, srcKey, url)}
              folder={folder}
              mediaItems={mediaItems}
            />
          </div>
        ))}
      </div>

      <PaginationControls
        page={page}
        totalItems={filtered.length}
        pageSize={PAGE_SIZE}
        onPageChange={setPage}
        itemLabel="cards"
      />
    </div>
  );
}
