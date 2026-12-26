import CollectionHero from '../../../components/collections/CollectionHero';
import CollectionCatalogSection from '../../../components/collections/CollectionCatalogSection';
import MaterialComparison from '../../../components/eyeglasses/MaterialComparison';
import LensTechnologySection from '../../../components/home/LensTechnologySection';

export const metadata = {
  title: 'Prescription Eyeglasses',
};

export default function EyeglassesPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      <CollectionHero
        breadcrumbLabel="Eyeglasses"
        eyebrow="Prescription Eyewear"
        title="Architectural"
        accentWord="Eyeglasses"
        subtitle="Explore featherlight Japanese titanium, hand-polished Italian acetate, and rimless frames — every pair includes 1.60 thin-index lenses and manual optician verification."
        imageSrc="/home-images/zwkzsk1cuhkroejq7eev.webp"
        imageAlt="Eyzora International Prescription Eyeglasses"
        highlights={['Free 1.60 Thin Lenses', 'Upload or Enter Rx', '14-Day Fit Guarantee']}
      />

      <MaterialComparison />
      <CollectionCatalogSection lockedCategory="eyeglasses" />
      <LensTechnologySection />
    </div>
  );
}
