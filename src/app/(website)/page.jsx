import HeroSection from '../../components/home/HeroSection';
import BrandPromiseStrip from '../../components/home/BrandPromiseStrip';
import SectionDirectoryBar from '../../components/home/SectionDirectoryBar';
import ProductsShowcaseSection from '../../components/home/ProductsShowcaseSection';
import CategoryShowcase from '../../components/home/CategoryShowcase';
import FeaturedFrames from '../../components/home/FeaturedFrames';
import ContactLensesSection from '../../components/home/ContactLensesSection';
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
      {/* 0. Hero Banner */}
      <HeroSection />
      {/* Marquee */}
      <BrandPromiseStrip />
      {/* Sticky Quick-Jump Section Index Bar */}
      <SectionDirectoryBar />
      {/* 1. Signature Products Showcase */}
      <ProductsShowcaseSection />
      {/* 2. Offers & Discounts */}
      <OffersDiscountsSection />
      {/* 3. Shop by Category */}
      <CategoryShowcase />
      {/* 4. Featured Products */}
      <FeaturedFrames />
      {/* 5. Contact Lenses Showcase */}
      <ContactLensesSection />
      {/* 6. Ophthalmic Engineering / Lens Technology */}
      <LensTechnologySection />
      {/* 7. Model Lookbook */}
      <ModelLookbookSection />
      {/* 8. Eye Exam Studio */}
      <TestYourEyeSection />
      {/* 9. Ergonomic Fit / Face Shape Guide */}
      <FaceShapeGuide />
      {/* 10. Why Eyzora */}
      <WhyEyzoraSection />
      {/* 11. Customer Testimonials */}
      <CustomerTestimonials />
      {/* 12. Newsletter Club */}
      <NewsletterSection />
    </>
  );
}
