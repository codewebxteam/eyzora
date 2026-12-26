import Breadcrumb from '../../../components/common/Breadcrumb';
import ContactInfoCards from '../../../components/contact/ContactInfoCards';
import InquiryForm from '../../../components/contact/InquiryForm';
import FaqAccordion from '../../../components/contact/FaqAccordion';
import ShopLocationMap from '../../../components/contact/ShopLocationMap';

export const metadata = {
  title: 'Contact Us & Store Map',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Contact' }]} />

      <div className="border-b border-[#355545] pb-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#F3EADB] uppercase">Optical Concierge</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[#F3EADB] sm:text-4xl">
          Contact Us, WhatsApp Support & Store Map
        </h1>
      </div>

      <ContactInfoCards />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <InquiryForm />
        </div>
        <div className="lg:col-span-5">
          <FaqAccordion />
        </div>
      </div>

      <ShopLocationMap />
    </div>
  );
}
