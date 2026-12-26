'use client';

import { useState } from 'react';
import { CONTACT_LENS_PRODUCTS } from '../../../data/products';
import ContactLensHero from '../../../components/contact-lenses/ContactLensHero';
import LensTypeSelector from '../../../components/contact-lenses/LensTypeSelector';
import LensPowerConfigurator from '../../../components/contact-lenses/LensPowerConfigurator';
import WearCareGuide from '../../../components/contact-lenses/WearCareGuide';

export default function ContactLensesPage() {
  const [selectedId, setSelectedId] = useState(CONTACT_LENS_PRODUCTS[0].id);
  const selectedProduct = CONTACT_LENS_PRODUCTS.find((p) => p.id === selectedId) || CONTACT_LENS_PRODUCTS[0];

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      <ContactLensHero />
      <LensTypeSelector products={CONTACT_LENS_PRODUCTS} selectedId={selectedId} onSelect={setSelectedId} />
      <LensPowerConfigurator product={selectedProduct} />
      <WearCareGuide />
    </div>
  );
}
