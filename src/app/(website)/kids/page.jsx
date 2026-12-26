import CollectionHero from '../../../components/collections/CollectionHero';
import CollectionCatalogSection from '../../../components/collections/CollectionCatalogSection';
import KidsSafetyFeatures from '../../../components/kids/KidsSafetyFeatures';

export const metadata = {
  title: 'Kids Eyewear & Sunglasses',
};

export default function KidsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      <CollectionHero
        breadcrumbLabel="Kids"
        eyebrow="Impact-Safe Junior Optics"
        title="Bendable"
        accentWord="Kids Eyewear"
        subtitle="Designed for active kids aged 5–13 with 180° unbreakable TR90 hinges, shatterproof polycarbonate lenses, and complimentary Blue-Cut & UV400 protection."
        imageSrc="/home-images/ifr6lmn12zvjzccoydbk.webp"
        imageAlt="Eyzora International Kids Eyewear Collection"
        highlights={['180° Unbreakable TR90', 'Shatterproof Rx Lenses', 'Free Elastic Strap']}
      />

      <KidsSafetyFeatures />
      <CollectionCatalogSection lockedGender="Kids" showGenderFilter={false} />
    </div>
  );
}
