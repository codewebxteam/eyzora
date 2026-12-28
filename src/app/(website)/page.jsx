import HeroSection from '../../components/home/HeroSection';
import BrandPromiseStrip from '../../components/home/BrandPromiseStrip';
import SectionDirectoryBar from '../../components/home/SectionDirectoryBar';
import ProductsShowcaseSection from '../../components/home/ProductsShowcaseSection';
import CategoryShowcase from '../../components/home/CategoryShowcase';
import FeaturedFrames from '../../components/home/FeaturedFrames';
import OffersDiscountsSection from '../../components/home/OffersDiscountsSection';
import LensTechnologySection from '../../components/home/LensTechnologySection';
import FaceShapeGuide from '../../components/home/FaceShapeGuide';
import TestYourEyeSection from '../../components/home/TestYourEyeSection';
import CustomerTestimonials from '../../components/home/CustomerTestimonials';
import ModelLookbookSection from '../../components/home/ModelLookbookSection';
import WhyEyzoraSection from '../../components/home/WhyEyzoraSection';
import NewsletterSection from '../../components/home/NewsletterSection';

export const metadata = {
  title: 'Home — Eyzora International',
};

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Banner */}
      <HeroSection />
      {/* 2. Brand Promises Marquee */}
      <BrandPromiseStrip />
      {/* Sticky Quick-Jump Section Index Bar */}
      <SectionDirectoryBar />
      {/* 3. Signature Products Showcase */}
      <ProductsShowcaseSection />
      {/* 4. Offers & Discounts */}
      <OffersDiscountsSection />
      {/* 5. Shop by Category */}
      <CategoryShowcase />
      {/* 6. Featured Products */}
      <FeaturedFrames />
      {/* 7. Model Lookbook */}
      <ModelLookbookSection />
      {/* 8. Ophthalmic Engineering / Lens Technology */}
      <LensTechnologySection />
      {/* 9. Ergonomic Fit / Face Shape Guide */}
      <FaceShapeGuide />
      {/* 10. Eye Exam Studio */}
      <TestYourEyeSection />
      {/* 11. Customer Testimonials */}
      <CustomerTestimonials />
      {/* 12. Why Eyzora */}
      <WhyEyzoraSection />
      {/* 13. Newsletter Club */}
      <NewsletterSection />
    </>
  );
}
