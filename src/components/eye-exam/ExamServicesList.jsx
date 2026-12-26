import { ScanEye, Activity, Eye, Glasses } from 'lucide-react';

const SERVICES = [
  {
    icon: ScanEye,
    title: '3D Wavefront Refraction',
    duration: '15 mins',
    detail: 'Digital measurement to 0.01D precision for crystal-clear distance and near acuity.',
  },
  {
    icon: Activity,
    title: 'Retinal & Pressure Check',
    duration: '10 mins',
    detail: 'Non-contact intraocular pressure screening & optic nerve health review.',
  },
  {
    icon: Eye,
    title: 'Contact Lens Trial',
    duration: '20 mins',
    detail: 'Corneal curvature keratometry and complimentary silicone hydrogel trial pair.',
  },
  {
    icon: Glasses,
    title: 'Digital PD & Ergonomic Fit',
    duration: '10 mins',
    detail: 'Pupillary distance & temple calibration for zero-slip progressive and high-index lenses.',
  },
];

export default function ExamServicesList() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {SERVICES.map((svc) => {
        const Icon = svc.icon;
        return (
          <div
            key={svc.title}
            className="rounded-2xl border border-[#355545] bg-[#1F352A] p-5 transition hover:border-[#D4AF37]/60"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#16261E] text-[#E8C468]">
                <Icon size={18} />
              </span>
              <span className="rounded-full border border-[#D4AF37]/30 bg-[#16261E] px-2.5 py-1 text-[11px] font-semibold text-[#FF7F50]">
                {svc.duration}
              </span>
            </div>
            <h3 className="mt-3.5 font-luxury text-sm font-bold text-[#F3EADB]">{svc.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#CFC4B2]">{svc.detail}</p>
          </div>
        );
      })}
    </div>
  );
}
