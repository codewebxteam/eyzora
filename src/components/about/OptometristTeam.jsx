import { UserCheck } from 'lucide-react';
import { OPTOMETRISTS } from '../../data/stores';
import SectionHeading from '../common/SectionHeading';

export default function OptometristTeam() {
  return (
    <section className="space-y-6">
      <SectionHeading
        eyebrow="Clinical Leadership"
        title="Meet Our Optometry Board"
        subtitle="Licensed vision specialists overseeing every eye exam and prescription verification."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {OPTOMETRISTS.map((doc) => (
          <div key={doc.id} className="rounded-2xl border border-[#355545] bg-[#1F352A] p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#264033] text-[#F3EADB]">
              <UserCheck size={20} />
            </div>
            <h3 className="mt-4 text-base font-bold text-[#F3EADB]">{doc.name}</h3>
            <p className="text-xs font-semibold text-[#F3EADB]">{doc.role}</p>
            <p className="mt-2 text-xs text-[#CFC4B2]">{doc.credentials}</p>
            <p className="mt-2 text-xs leading-relaxed text-[#F3EADB]">{doc.specialty}</p>
            <p className="mt-3 border-t border-[#325040] pt-2.5 text-[11px] font-medium text-[#CFC4B2]">
              Studio: {doc.clinic}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
