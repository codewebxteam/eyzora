'use client';

import { useState } from 'react';
import { X, Check, FileText, Upload, ShieldCheck, Loader2 } from 'lucide-react';
import { LENS_TECHNOLOGIES } from '../../data/categories';
import { formatPrice } from '../../utils/formatPrice';
import { useStore } from '../../context/StoreContext';
import { uploadToImageKit } from '../../lib/imagekit';

const SPH_OPTIONS = ['+3.00', '+2.00', '+1.00', '0.00', '-0.50', '-1.00', '-1.50', '-2.00', '-2.50', '-3.00', '-4.00', '-5.00', '-6.00'];
const CYL_OPTIONS = ['0.00', '-0.25', '-0.50', '-0.75', '-1.00', '-1.50', '-2.00'];

export default function LensPackageModal({ isOpen, onClose, selectedLens, onSelectLens, rxPayload, onSaveRxPayload }) {
  const { prescriptions, addPrescription } = useStore();
  const [tempLensId, setTempLensId] = useState(selectedLens.id);
  const [rxMode, setRxMode] = useState(rxPayload?.mode || 'zero-power'); // 'zero-power' | 'saved' | 'manual'
  const [selectedSavedId, setSelectedSavedId] = useState(prescriptions[0]?.id || '');

  const [manualRx, setManualRx] = useState({
    label: 'My New Eyewear Rx',
    odSph: '-1.50',
    odCyl: '-0.25',
    odAxis: '90°',
    osSph: '-1.75',
    osCyl: '-0.25',
    osAxis: '85°',
    pd: '63 mm',
    rxFileName: '',
    rxFileUrl: '',
    saveToProfile: true,
  });
  const [uploadingRx, setUploadingRx] = useState(false);
  const [uploadError, setUploadError] = useState('');

  if (!isOpen) return null;

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    setUploadingRx(true);
    try {
      const uploaded = await uploadToImageKit(file, '/eyzora/prescriptions');
      setManualRx((prev) => ({
        ...prev,
        rxFileName: uploaded.name || file.name,
        rxFileUrl: uploaded.url || '',
      }));
    } catch (err) {
      setManualRx((prev) => ({ ...prev, rxFileName: file.name, rxFileUrl: '' }));
      setUploadError(err.message || 'Cloud upload failed; attached filename locally.');
    } finally {
      setUploadingRx(false);
    }
  };

  const handleConfirm = () => {
    const foundLens = LENS_TECHNOLOGIES.find((l) => l.id === tempLensId) || LENS_TECHNOLOGIES[0];
    onSelectLens(foundLens);

    if (rxMode === 'zero-power') {
      onSaveRxPayload({
        mode: 'zero-power',
        summary: 'Zero Power (Plano)',
        rxFileName: '',
        verificationStatus: 'Not Required',
      });
    } else if (rxMode === 'saved') {
      const rx = prescriptions.find((r) => r.id === selectedSavedId) || prescriptions[0];
      onSaveRxPayload({
        mode: 'saved',
        summary: rx
          ? `${rx.label}: OD ${rx.od.sph}/${rx.od.cyl}×${rx.od.axis} · OS ${rx.os.sph}/${rx.os.cyl}×${rx.os.axis} · PD ${rx.pd}`
          : 'Saved Prescription',
        rxFileName: rx?.rxFileName || '',
        verificationStatus: rx?.verificationStatus || 'Pending Optician Verification',
      });
    } else {
      const summary = `OD ${manualRx.odSph}/${manualRx.odCyl}×${manualRx.odAxis} · OS ${manualRx.osSph}/${manualRx.osCyl}×${manualRx.osAxis} · PD ${manualRx.pd}`;
      if (manualRx.saveToProfile) {
        addPrescription({
          label: manualRx.label || 'Custom Prescription',
          doctor: manualRx.rxFileName ? 'Uploaded Report (Pending Optician Check)' : 'Manual Entry',
          date: new Date().toISOString().slice(0, 10),
          pd: manualRx.pd,
          od: { sph: manualRx.odSph, cyl: manualRx.odCyl, axis: manualRx.odAxis },
          os: { sph: manualRx.osSph, cyl: manualRx.osCyl, axis: manualRx.osAxis },
          rxFileName: manualRx.rxFileName,
          rxFileUrl: manualRx.rxFileUrl,
          verificationStatus: 'Pending Optician Verification',
        });
      }
      onSaveRxPayload({
        mode: 'manual',
        summary,
        rxFileName: manualRx.rxFileName,
        rxFileUrl: manualRx.rxFileUrl,
        verificationStatus: 'Pending Optician Verification',
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D493B]/70 p-4 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#FF7F50]/40 bg-[#1F352A] p-6 shadow-2xl sm:p-8">
        <div className="flex items-center justify-between border-b border-[#325040] pb-4">
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#F3EADB]">Buy with Prescription & Lens Selection</h3>
            <p className="text-xs text-[#CFC4B2]">
              Lens price updates automatically. Uploaded/entered Rx is verified by our shop optician.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#355545] hover:bg-[#264033]"
          >
            <X size={16} />
          </button>
        </div>

        {/* 1. Lens Options */}
        <div className="mt-5 space-y-2.5">
          <p className="text-xs font-bold tracking-wider text-[#F3EADB] uppercase">1. Select Lens Type</p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {LENS_TECHNOLOGIES.map((lens) => {
              const active = tempLensId === lens.id;
              return (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => setTempLensId(lens.id)}
                  className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition ${
                    active ? 'border-[#2D493B] bg-[#FAF6EC] ring-1 ring-[#FF7F50]' : 'border-[#355545] hover:border-[#2D493B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#F3EADB]">{lens.name}</span>
                    <span className="text-xs font-bold text-[#F3EADB]">
                      {lens.priceDelta === 0 ? 'Free' : `+${formatPrice(lens.priceDelta)}`}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#CFC4B2]">{lens.summary}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Prescription Mode */}
        <div className="mt-6 space-y-3">
          <p className="text-xs font-bold tracking-wider text-[#F3EADB] uppercase">2. Prescription Details</p>

          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'zero-power', label: 'Zero Power' },
              { id: 'manual', label: 'Enter / Upload Rx' },
              { id: 'saved', label: 'Saved Rx' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRxMode(tab.id)}
                className={`rounded-xl border py-2.5 text-xs font-semibold transition ${
                  rxMode === tab.id
                    ? 'border-[#2D493B] bg-[#2D493B] text-white'
                    : 'border-[#355545] bg-[#16261E] text-[#CFC4B2]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {rxMode === 'saved' && (
            <div className="space-y-2">
              {prescriptions.map((rx) => (
                <button
                  key={rx.id}
                  type="button"
                  onClick={() => setSelectedSavedId(rx.id)}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-xs ${
                    selectedSavedId === rx.id ? 'border-[#2D493B] bg-[#264033]/50' : 'border-[#355545]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <FileText size={15} className="text-[#FF7F50]" />
                    <div>
                      <p className="font-bold text-[#F3EADB]">{rx.label}</p>
                      <p className="text-[11px] text-[#CFC4B2]">
                        OD {rx.od.sph}/{rx.od.cyl}×{rx.od.axis} | OS {rx.os.sph}/{rx.os.cyl}×{rx.os.axis} | PD {rx.pd}
                      </p>
                    </div>
                  </div>
                  {selectedSavedId === rx.id && <Check size={15} className="text-[#F3EADB]" />}
                </button>
              ))}
            </div>
          )}

          {rxMode === 'manual' && (
            <div className="space-y-3 rounded-2xl border border-[#355545] bg-[#16261E] p-4">
              {/* Right Eye (OD) */}
              <div>
                <p className="text-[11px] font-bold text-[#F3EADB] uppercase">Right Eye (OD)</p>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] font-semibold text-[#CFC4B2]">SPH</label>
                    <select
                      value={manualRx.odSph}
                      onChange={(e) => setManualRx({ ...manualRx, odSph: e.target.value })}
                      className="mt-0.5 w-full rounded-lg border border-[#3B5C4B] bg-[#1F352A] px-2 py-1.5 text-xs"
                    >
                      {SPH_OPTIONS.map((v) => (
                        <option key={`od-sph-${v}`}>{v}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-[#CFC4B2]">CYL</label>
                    <select
                      value={manualRx.odCyl}
                      onChange={(e) => setManualRx({ ...manualRx, odCyl: e.target.value })}
                      className="mt-0.5 w-full rounded-lg border border-[#3B5C4B] bg-[#1F352A] px-2 py-1.5 text-xs"
                    >
                      {CYL_OPTIONS.map((v) => (
                        <option key={`od-cyl-${v}`}>{v}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-[#CFC4B2]">Axis</label>
                    <input
                      type="text"
                      value={manualRx.odAxis}
                      onChange={(e) => setManualRx({ ...manualRx, odAxis: e.target.value })}
                      placeholder="90°"
                      className="mt-0.5 w-full rounded-lg border border-[#3B5C4B] bg-[#1F352A] px-2 py-1.5 text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Left Eye (OS) */}
              <div>
                <p className="text-[11px] font-bold text-[#F3EADB] uppercase">Left Eye (OS)</p>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] font-semibold text-[#CFC4B2]">SPH</label>
                    <select
                      value={manualRx.osSph}
                      onChange={(e) => setManualRx({ ...manualRx, osSph: e.target.value })}
                      className="mt-0.5 w-full rounded-lg border border-[#3B5C4B] bg-[#1F352A] px-2 py-1.5 text-xs"
                    >
                      {SPH_OPTIONS.map((v) => (
                        <option key={`os-sph-${v}`}>{v}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-[#CFC4B2]">CYL</label>
                    <select
                      value={manualRx.osCyl}
                      onChange={(e) => setManualRx({ ...manualRx, osCyl: e.target.value })}
                      className="mt-0.5 w-full rounded-lg border border-[#3B5C4B] bg-[#1F352A] px-2 py-1.5 text-xs"
                    >
                      {CYL_OPTIONS.map((v) => (
                        <option key={`os-cyl-${v}`}>{v}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-[#CFC4B2]">Axis</label>
                    <input
                      type="text"
                      value={manualRx.osAxis}
                      onChange={(e) => setManualRx({ ...manualRx, osAxis: e.target.value })}
                      placeholder="85°"
                      className="mt-0.5 w-full rounded-lg border border-[#3B5C4B] bg-[#1F352A] px-2 py-1.5 text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* PD + Prescription Photo Upload */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-[11px] font-semibold text-[#F3EADB]">Pupillary Distance (PD)</label>
                  <input
                    type="text"
                    value={manualRx.pd}
                    onChange={(e) => setManualRx({ ...manualRx, pd: e.target.value })}
                    placeholder="63 mm"
                    className="mt-1 w-full rounded-lg border border-[#3B5C4B] bg-[#1F352A] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-[#F3EADB]">Upload Prescription Photo / PDF</label>
                  <label className="mt-1 flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-dashed border-[#2D493B] bg-[#1F352A] px-3 py-2 text-xs font-semibold text-[#F3EADB] hover:bg-[#264033]">
                    {uploadingRx ? <Loader2 size={13} className="animate-spin" /> : <Upload size={13} />}
                    <span className="truncate">
                      {uploadingRx ? 'Uploading to ImageKit...' : manualRx.rxFileName || 'Choose Rx Image / PDF'}
                    </span>
                    <input type="file" accept="image/*,.pdf" onChange={handleFileUpload} disabled={uploadingRx} className="hidden" />
                  </label>
                  {uploadError && <p className="mt-1 text-[10px] text-[#FF7F50]">{uploadError}</p>}
                  {manualRx.rxFileUrl && (
                    <a
                      href={manualRx.rxFileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-block text-[10px] font-medium text-[#D4AF37] underline"
                    >
                      View uploaded Rx file
                    </a>
                  )}
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs text-[#F3EADB]">
                <input
                  type="checkbox"
                  checked={manualRx.saveToProfile}
                  onChange={(e) => setManualRx({ ...manualRx, saveToProfile: e.target.checked })}
                  className="accent-[#2D493B]"
                />
                Save this prescription to my account for future orders
              </label>
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#325040] pt-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] text-[#F3EADB]">
            <ShieldCheck size={14} /> Manual optician verification before lens edging
          </span>
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#3B5C4B] px-5 py-2.5 text-xs font-semibold text-[#F3EADB]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="rounded-full bg-[#2D493B] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#21372C]"
            >
              Apply Lens & Rx
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
