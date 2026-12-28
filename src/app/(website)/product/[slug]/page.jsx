'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LENS_TECHNOLOGIES } from '../../../../data/categories';
import { useStore } from '../../../../context/StoreContext';
import { useAuth } from '../../../../context/AuthContext';
import Breadcrumb from '../../../../components/common/Breadcrumb';
import ProductGallery from '../../../../components/product/ProductGallery';
import ProductInfoPanel from '../../../../components/product/ProductInfoPanel';
import FrameDimensionsSpec from '../../../../components/product/FrameDimensionsSpec';
import LensPackageModal from '../../../../components/product/LensPackageModal';
import VirtualTryOnModal from '../../../../components/product/VirtualTryOnModal';
import RelatedFrames from '../../../../components/product/RelatedFrames';

export default function ProductDetailPage({ params }) {
  const { slug } = use(params);
  const router = useRouter();
  const { catalogProducts, addToCart, wishlist, toggleWishlist } = useStore();
  const product = catalogProducts.find((p) => p.slug === slug);
  const { isAuthenticated } = useAuth();

  const [activeColorIdx, setActiveColorIdx] = useState(0);
  const [selectedLens, setSelectedLens] = useState(LENS_TECHNOLOGIES[0]);
  const [rxPayload, setRxPayload] = useState({
    mode: 'zero-power',
    summary: 'Zero Power (Plano)',
    rxFileName: '',
    verificationStatus: 'Not Required',
  });
  const [lensModalOpen, setLensModalOpen] = useState(false);
  const [tryOnOpen, setTryOnOpen] = useState(false);

  useEffect(() => {
    setActiveColorIdx(0);
    setSelectedLens(LENS_TECHNOLOGIES[0]);
  }, [slug]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold">Frame not found</h1>
        <Link href="/shop" className="mt-4 inline-block rounded-full bg-[#2D493B] px-6 py-3 text-xs font-semibold text-[#F3EADB]">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const activeColor = product.colors[activeColorIdx] || product.colors[0];
  const isWishlisted = wishlist.includes(product.id);

  const buildCartItem = () => ({
    id: product.id,
    slug: product.slug,
    name: product.name,
    shape: product.shape,
    image: product.images?.[0] || '',
    colorName: activeColor.name,
    colorHex: activeColor.hex,
    lensTint: activeColor.lensTint,
    lensName: selectedLens.name,
    power: rxPayload.summary,
    rxFileName: rxPayload.rxFileName,
    verificationStatus: rxPayload.verificationStatus,
    unitPrice: product.price + selectedLens.priceDelta,
    quantity: 1,
  });

  const handleAddToCart = () => addToCart(buildCartItem(), true);
  const handleBuyNow = () => {
    addToCart(buildCartItem(), false);
    router.push(isAuthenticated ? '/checkout' : '/login?redirect=/checkout');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: 'Shop', path: '/shop' },
          { label: product.category, path: `/shop?category=${product.category}` },
          { label: product.name },
        ]}
      />

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ProductGallery
            product={product}
            activeColor={activeColor}
            onOpenTryOn={() => setTryOnOpen(true)}
          />
        </div>
        <div className="lg:col-span-5">
          <ProductInfoPanel
            product={product}
            activeColorIdx={activeColorIdx}
            onSelectColor={setActiveColorIdx}
            selectedLens={selectedLens}
            rxSummary={rxPayload.summary}
            onOpenLensModal={() => setLensModalOpen(true)}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            isWishlisted={isWishlisted}
            onToggleWishlist={() => toggleWishlist(product.id, product.name)}
          />
        </div>
      </div>

      <FrameDimensionsSpec
        dimensions={product.dimensions}
        weightGrams={product.weightGrams}
        fit={product.fit}
      />

      <RelatedFrames currentId={product.id} category={product.category} />

      <LensPackageModal
        isOpen={lensModalOpen}
        onClose={() => setLensModalOpen(false)}
        selectedLens={selectedLens}
        onSelectLens={setSelectedLens}
        rxPayload={rxPayload}
        onSaveRxPayload={setRxPayload}
      />

      <VirtualTryOnModal
        isOpen={tryOnOpen}
        onClose={() => setTryOnOpen(false)}
        product={product}
        activeColor={activeColor}
      />
    </div>
  );
}
