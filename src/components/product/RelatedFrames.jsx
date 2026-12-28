'use client';

import { useStore } from '../../context/StoreContext';
import SectionHeading from '../common/SectionHeading';
import ProductCard from '../common/ProductCard';

export default function RelatedFrames({ currentId, category }) {
  const { catalogProducts } = useStore();
  const related = catalogProducts.filter((p) => p.id !== currentId && p.category === category).slice(0, 3);
  const fallback = related.length >= 3 ? related : catalogProducts.filter((p) => p.id !== currentId).slice(0, 3);

  return (
    <section className="pt-8">
      <SectionHeading eyebrow="You May Also Like" title="Complementary Silhouettes" />
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {fallback.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}
