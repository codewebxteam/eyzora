import CollectionHero from '../../../components/collections/CollectionHero';
import CollectionCatalogSection from '../../../components/collections/CollectionCatalogSection';
import SunTintShowcase from '../../../components/sunglasses/SunTintShowcase';

export const metadata = {
  title: 'Polarized Sunglasses',
};

export default function SunglassesPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      <CollectionHero
        breadcrumbLabel="Sunglasses"
        eyebrow="Polarized UV400 Sunwear"
        title="Zero-Glare"
        accentWord="Sunglasses"
        subtitle="High-contrast polarized nylon and CR-39 sunwear engineered for driving, coastal travel, and harsh afternoon sun — available in zero-power and custom prescription tints."
        imageSrc="/home-images/xikdzjjmq10pv8clcqju.webp"
        imageAlt="Eyzora International Polarized UV400 Sunglasses"
        highlights={['99.9% Glare Polarization', '100% UVA / UVB Blockade', 'Rx Sun Compatible']}
      />

      <SunTintShowcase />
      <CollectionCatalogSection lockedCategory="sunglasses" />
    </div>
  );
}
