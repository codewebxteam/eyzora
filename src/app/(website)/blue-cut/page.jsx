import CollectionHero from '../../../components/collections/CollectionHero';
import CollectionCatalogSection from '../../../components/collections/CollectionCatalogSection';
import BlueLightScience from '../../../components/blue-cut/BlueLightScience';

export const metadata = {
  title: 'Blue-Cut Computer Glasses',
};

export default function BlueCutPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      <CollectionHero
        breadcrumbLabel="Blue-Cut Glasses"
        eyebrow="420nm Digital Screen Shield"
        title="Blue-Cut"
        accentWord="Screen Eyewear"
        subtitle="Built for 8+ hour monitor days. Available in zero power (Plano) for non-wearers or custom prescription power with anti-glare & smudge-resistant coatings."
        imageSrc="/home-images/ldu3ry8uqw4nrchxwjty.webp"
        imageAlt="Eyzora International Blue-Cut Computer Glasses"
        highlights={['Zero Power or Custom Rx', '40% Blue-Violet Filter', 'Featherlight 14g TR90']}
      />

      <BlueLightScience />
      <CollectionCatalogSection lockedCategory="blue-light" />
    </div>
  );
}
