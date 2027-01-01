import Breadcrumb from '../../../components/common/Breadcrumb';
import BrandStoryHero from '../../../components/about/BrandStoryHero';
import FounderSpotlight from '../../../components/about/FounderSpotlight';
import EyzoraStoreSection from '../../../components/common/EyzoraStoreSection';
import CraftsmanshipSteps from '../../../components/about/CraftsmanshipSteps';
import StoreLocations from '../../../components/about/StoreLocations';

export const metadata = {
  title: 'About Us & Eyzora Store',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'About Eyzora' }]} />
      <BrandStoryHero />
      <FounderSpotlight />
      <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/40 shadow-2xl">
        <EyzoraStoreSection showSectionTag={false} />
      </div>
      <CraftsmanshipSteps />
      <StoreLocations />
    </div>
  );
}
