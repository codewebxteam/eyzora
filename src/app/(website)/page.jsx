import HeroSection from '../../components/home/HeroSection';
import BrandPromiseStrip from '../../components/home/BrandPromiseStrip';
import AudienceShowcase from '../../components/home/AudienceShowcase';
import CategoryShowcase from '../../components/home/CategoryShowcase';
import FeaturedFrames from '../../components/home/FeaturedFrames';
import OffersDiscountsSection from '../../components/home/OffersDiscountsSection';
import LensTechnologySection from '../../components/home/LensTechnologySection';
import FaceShapeGuide from '../../components/home/FaceShapeGuide';
import TestYourEyeSection from '../../components/home/TestYourEyeSection';
import CustomerTestimonials from '../../components/home/CustomerTestimonials';
import NewsletterSection from '../../components/home/NewsletterSection';

export const metadata = {
  title: 'Home — Eyzora International',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandPromiseStrip />
      <AudienceShowcase />
      <CategoryShowcase />
      <FeaturedFrames />
      <OffersDiscountsSection />
      <LensTechnologySection />
      <FaceShapeGuide />
      <TestYourEyeSection />
      <CustomerTestimonials />
      <NewsletterSection />
    </>
  );
}
