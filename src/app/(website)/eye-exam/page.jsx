'use client';

import { useState } from 'react';
import { EYE_EXAM_CLINICS } from '../../../data/stores';
import Breadcrumb from '../../../components/common/Breadcrumb';
import ExamHeroBanner from '../../../components/eye-exam/ExamHeroBanner';
import ExamServicesList from '../../../components/eye-exam/ExamServicesList';
import ClinicSelector from '../../../components/eye-exam/ClinicSelector';
import AppointmentBookingForm from '../../../components/eye-exam/AppointmentBookingForm';

export default function EyeExamPage() {
  const [selectedClinicId, setSelectedClinicId] = useState(EYE_EXAM_CLINICS[0].id);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Book Eye Exam' }]} />

      <ExamHeroBanner />

      <ExamServicesList />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ClinicSelector selectedClinicId={selectedClinicId} onSelect={setSelectedClinicId} />
        </div>
        <div className="lg:col-span-7">
          <AppointmentBookingForm selectedClinicId={selectedClinicId} />
        </div>
      </div>
    </div>
  );
}
