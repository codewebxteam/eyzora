'use client';

import { useState } from 'react';
import { FileText, Plus, Upload, ShieldCheck, Loader2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { uploadToImageKit } from '../../lib/imagekit';

export default function SavedPrescriptions() {
  const { prescriptions, addPrescription } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [uploadingRx, setUploadingRx] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [form, setForm] = useState({
    label: '',
    pd: '63 mm',
    odSph: '-1.50',
    odCyl: '-0.25',
    odAxis: '90°',
    osSph: '-1.50',
    osCyl: '-0.25',
    osAxis: '90°',
    rxFileName: '',
    rxFileUrl: '',
  });

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    setUploadingRx(true);
    try {
      const uploaded = await uploadToImageKit(file, '/eyzora/prescriptions');
      setForm((prev) => ({
        ...prev,
        rxFileName: uploaded.name || file.name,
        rxFileUrl: uploaded.url || '',
      }));
    } catch (err) {
      setForm((prev) => ({ ...prev, rxFileName: file.name, rxFileUrl: '' }));
      setUploadError(err.message || 'Cloud upload failed; attached filename locally.');
    } finally {
      setUploadingRx(false);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    addPrescription({
      label: form.label || 'Custom Prescription',
      doctor: form.rxFileName ? 'Uploaded Prescription (Manual Optician Check)' : 'Self-Entered Optical Rx',
      date: new Date().toISOString().slice(0, 10),
      pd: form.pd,
      od: { sph: form.odSph, cyl: form.odCyl, axis: form.odAxis },
      os: { sph: form.osSph, cyl: form.osCyl, axis: form.osAxis },
      rxFileName: form.rxFileName,
      rxFileUrl: form.rxFileUrl,
      verificationStatus: 'Pending Optician Verification',
    });
    setShowForm(false);
    setForm({ ...form, label: '', rxFileName: '', rxFileUrl: '' });
  };

  return (
    <div className="rounded-3xl border border-[#355545] bg-[#1F352A] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FileText size={18} className="text-[#FF7F50]" />
          <h2 className="font-display text-2xl font-semibold text-[#F3EADB]">Saved Prescriptions</h2>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#2D493B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#21372C]"
        >
          <Plus size={14} /> Add / Upload Rx
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className="mt-5 grid gap-3 rounded-2xl border border-[#355545] bg-[#16261E] p-4 sm:grid-cols-4">
          <input
            type="text"
            required
            placeholder="Label (e.g. Computer Rx)"
            value={form.label}
            onChange={(e) => setForm({ ...form, label: e.target.value })}
            className="rounded-xl border border-[#3B5C4B] bg-[#1F352A] px-3 py-2 text-xs sm:col-span-2"
          />
          <input
            type="text"
            placeholder="PD (e.g. 63 mm)"
            value={form.pd}
            onChange={(e) => setForm({ ...form, pd: e.target.value })}
            className="rounded-xl border border-[#3B5C4B] bg-[#1F352A] px-3 py-2 text-xs"
          />
          <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#2D493B] bg-[#1F352A] px-3 py-2 text-xs font-semibold text-[#F3EADB]">
            {uploadingRx ? <Loader2 size={13} className="animate-spin" /> : <Upload size={13} />}
            <span className="truncate">{uploadingRx ? 'Uploading...' : form.rxFileName || 'Upload Rx Photo'}</span>
            <input
              type="file"
              accept="image/*,.pdf"
              disabled={uploadingRx}
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
          {uploadError && <p className="text-[11px] text-[#FF7F50] sm:col-span-4">{uploadError}</p>}
          <input
            type="text"
            placeholder="OD SPH (-1.50)"
            value={form.odSph}
            onChange={(e) => setForm({ ...form, odSph: e.target.value })}
            className="rounded-xl border border-[#3B5C4B] bg-[#1F352A] px-3 py-2 text-xs"
          />
          <input
            type="text"
            placeholder="OD CYL (-0.25)"
            value={form.odCyl}
            onChange={(e) => setForm({ ...form, odCyl: e.target.value })}
            className="rounded-xl border border-[#3B5C4B] bg-[#1F352A] px-3 py-2 text-xs"
          />
          <input
            type="text"
            placeholder="OS SPH (-1.50)"
            value={form.osSph}
            onChange={(e) => setForm({ ...form, osSph: e.target.value })}
            className="rounded-xl border border-[#3B5C4B] bg-[#1F352A] px-3 py-2 text-xs"
          />
          <button
            type="submit"
            disabled={uploadingRx}
            className="rounded-xl bg-[#2D493B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#21372C] disabled:opacity-60"
          >
            {uploadingRx ? 'Uploading Rx...' : 'Save Prescription'}
          </button>
        </form>
      )}

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {prescriptions.map((rx) => (
          <div key={rx.id} className="rounded-2xl border border-[#355545] bg-[#16261E] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-[#F3EADB]">{rx.label}</p>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#1F352A] px-2.5 py-0.5 text-[10px] font-semibold text-[#F3EADB]">
                <ShieldCheck size={11} /> {rx.verificationStatus || 'Verified'}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-[#CFC4B2]">
              {rx.doctor} · PD: {rx.pd}{' '}
              {rx.rxFileUrl ? (
                <>
                  ·{' '}
                  <a href={rx.rxFileUrl} target="_blank" rel="noreferrer" className="text-[#D4AF37] underline">
                    {rx.rxFileName || 'View Rx File'}
                  </a>
                </>
              ) : rx.rxFileName ? (
                `· File: ${rx.rxFileName}`
              ) : null}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl bg-[#1F352A] p-2.5">
                <p className="font-semibold text-[#F3EADB]">Right Eye (OD)</p>
                <p className="mt-0.5 font-medium text-[#F3EADB]">
                  SPH {rx.od.sph} · CYL {rx.od.cyl} · {rx.od.axis}
                </p>
              </div>
              <div className="rounded-xl bg-[#1F352A] p-2.5">
                <p className="font-semibold text-[#F3EADB]">Left Eye (OS)</p>
                <p className="mt-0.5 font-medium text-[#F3EADB]">
                  SPH {rx.os.sph} · CYL {rx.os.cyl} · {rx.os.axis}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
