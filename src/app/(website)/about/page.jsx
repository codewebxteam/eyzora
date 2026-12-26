import Breadcrumb from '../../../components/common/Breadcrumb';
import BrandStoryHero from '../../../components/about/BrandStoryHero';
import FounderSpotlight from '../../../components/about/FounderSpotlight';
import CraftsmanshipSteps from '../../../components/about/CraftsmanshipSteps';
import OptometristTeam from '../../../components/about/OptometristTeam';
import StoreLocations from '../../../components/about/StoreLocations';

export const metadata = {
  title: 'About Us & Boutique Studios',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'About Eyzora' }]} />
      <BrandStoryHero />
      <FounderSpotlight />
      <CraftsmanshipSteps />
      <OptometristTeam />
      <StoreLocations />
    </div>
  );
}
