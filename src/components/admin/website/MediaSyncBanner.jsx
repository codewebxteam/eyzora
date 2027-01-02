'use client';

import { useState, useEffect } from 'react';
import {
  CloudUpload,
  Database,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  RefreshCw,
} from 'lucide-react';
import {
  adminFetchMediaLibrary,
  adminMigrateAllLocalMediaToImageKit,
} from '../../../lib/adminStore';
import { LOCAL_MEDIA_ASSETS } from '../../../lib/mediaCatalog';

export default function MediaSyncBanner({ onSyncComplete }) {
  const [library, setLibrary] = useState({ items: {}, updatedAtMs: 0 });
  const [syncing, setSyncing] = useState(false);
  const [progress, setProgress] = useState(null);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [showGallery, setShowGallery] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState('');

  useEffect(() => {
    adminFetchMediaLibrary().then((data) => {
      if (data) setLibrary(data);
    });
  }, []);

  const syncedItems = Object.values(library?.items || {});
  const syncedCount = syncedItems.filter((item) => item?.url?.startsWith('https://')).length;
  const totalCount = LOCAL_MEDIA_ASSETS.length;

  const runMigration = async (forceReupload = false) => {
    setSyncing(true);
    setErrorMsg('');
    setResult(null);
    setProgress({ completed: 0, total: totalCount, currentLabel: 'Preparing assets...' });

    try {
      const summary = await adminMigrateAllLocalMediaToImageKit({
        forceReupload,
        onProgress: (p) => setProgress({ ...p }),
      });

      setLibrary(summary.library);
      setResult(summary);
      if (summary.websiteConfig && onSyncComplete) {
        onSyncComplete(summary.websiteConfig, summary.library);
      }
    } catch (err) {
      setErrorMsg(err?.message || 'ImageKit batch sync failed.');
    } finally {
      setSyncing(false);
    }
  };

  const copyUrl = (url) => {
    navigator.clipboard?.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(''), 1800);
  };

  return (
    <div className="rounded-3xl border border-[#D4AF37]/50 bg-gradient-to-br from-[#233D30] via-[#1A2F25] to-[#121F18] p-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B]/20 px-3 py-0.5 font-mono text-[10px] font-bold text-[#FF7F50] uppercase">
              <Database size={11} /> ImageKit CDN + Firebase Firestore Sync
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                syncedCount >= totalCount
                  ? 'bg-emerald-950/80 text-emerald-300'
                  : 'bg-[#16261E] text-[#E8C468]'
              }`}
            >
              {syncedCount} / {totalCount} Images Synced
            </span>
          </div>
          <h2 className="font-display text-xl font-semibold text-[#F3EADB] sm:text-2xl">
            1-Click Sync All Local Assets to ImageKit &amp; Firebase
          </h2>
          <p className="max-w-2xl text-xs text-[#CFC4B2]">
            Ek click mein saari local generated images (hero, posters, frames, store photos, models, contact lenses, founder portrait, logo) ko ImageKit par upload karke Firebase database (`settings/media_library`, `settings/website`, `products`, `coupons`) mein save karein.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={syncing}
            onClick={() => runMigration(false)}
            className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50] disabled:opacity-60"
          >
            {syncing ? <Loader2 size={14} className="animate-spin" /> : <CloudUpload size={14} />}
            <span>
              {syncing
                ? `Syncing ${progress?.completed || 0}/${totalCount}...`
                : syncedCount >= totalCount
                  ? 'Verify & Sync New Images → Firebase'
                  : 'Sync All Images → ImageKit & Firebase'}
            </span>
          </button>

          {syncedCount > 0 && (
            <button
              type="button"
              disabled={syncing}
              onClick={() => runMigration(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#16261E] px-3.5 py-2 text-[11px] font-semibold text-[#E8C468] hover:border-[#FF7F50] disabled:opacity-50"
            >
              <RefreshCw size={12} /> Force Re-Upload All
            </button>
          )}

          {syncedCount > 0 && (
            <button
              type="button"
              onClick={() => setShowGallery((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-full border border-[#3B5C4B] bg-[#16261E] px-3.5 py-2 text-[11px] font-semibold text-[#CFC4B2] hover:text-white"
            >
              {showGallery ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              {showGallery ? 'Hide Media Library' : `Browse ${syncedCount} ImageKit URLs`}
            </button>
          )}
        </div>
      </div>

      {/* Live Progress Bar */}
      {syncing && progress && (
        <div className="mt-4 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-[#E8C468]">
            <span className="truncate font-medium">{progress.currentLabel}</span>
            <span className="font-mono font-bold">
              {progress.completed} / {progress.total}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#121F18]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#E55A2B] to-[#E8C468] transition-all duration-300"
              style={{
                width: `${Math.min(100, Math.round(((progress.completed || 0) / Math.max(1, progress.total)) * 100))}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* Result Banner */}
      {result && !syncing && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#D4AF37]/40 bg-[#16261E] px-4 py-2.5 text-xs">
          <div className="flex items-center gap-2 text-[#A6D3BA]">
            <CheckCircle2 size={15} className="shrink-0 text-[#E8C468]" />
            <span>
              <strong>Sync Complete:</strong> {result.uploadedCount} newly uploaded, {result.skippedCount} cached —{' '}
              <strong>{result.syncedAssets}</strong> ImageKit URLs stored in Firebase Firestore &amp; synced live!
              {result.failed?.length > 0 ? ` (${result.failed.length} failed)` : ''}
            </span>
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="mt-3 flex items-center gap-2 rounded-2xl border border-red-400/50 bg-red-950/60 px-4 py-2.5 text-xs text-red-200">
          <AlertCircle size={14} /> <span>{errorMsg}</span>
        </div>
      )}

      {result?.failed?.length > 0 && (
        <div className="mt-2 rounded-xl border border-red-400/40 bg-red-950/40 p-3 text-[11px] text-red-200">
          <p className="font-bold">Failed Assets:</p>
          <ul className="mt-1 list-disc pl-4">
            {result.failed.slice(0, 8).map((f) => (
              <li key={f.localPath}>
                {f.localPath}: {f.error}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Collapsible Media Library Grid */}
      {showGallery && syncedItems.length > 0 && (
        <div className="mt-4 grid max-h-80 grid-cols-2 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {syncedItems.map((item) => (
            <div
              key={item.localPath}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#355545] bg-[#16261E] p-2 text-[10px]"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-lg bg-[#121F18]">
                <img
                  src={item.url}
                  alt={item.label || item.localPath}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-1.5 truncate font-semibold text-[#F3EADB]" title={item.label}>
                {item.label || item.localPath}
              </p>
              <button
                type="button"
                onClick={() => copyUrl(item.url)}
                className="mt-1 inline-flex items-center justify-center gap-1 rounded-lg border border-[#3B5C4B] bg-[#1F352A] py-1 font-mono text-[9px] font-bold text-[#E8C468] hover:border-[#E55A2B]"
              >
                {copiedUrl === item.url ? <Check size={10} /> : <Copy size={10} />}
                <span>{copiedUrl === item.url ? 'Copied!' : 'Copy IK URL'}</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
