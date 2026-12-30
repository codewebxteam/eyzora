import HeroSection from '../../components/home/HeroSection';
import BrandPromiseStrip from '../../components/home/BrandPromiseStrip';
import SectionDirectoryBar from '../../components/home/SectionDirectoryBar';
import OffersDiscountsSection from '../../components/home/OffersDiscountsSection';
import FullBleedCampaignBanner from '../../components/home/FullBleedCampaignBanner';
import ProductsShowcaseSection from '../../components/home/ProductsShowcaseSection';
import AtelierPosterBanner from '../../components/home/AtelierPosterBanner';
import CategoryShowcase from '../../components/home/CategoryShowcase';
import ContactLensesSection from '../../components/home/ContactLensesSection';
import InteractiveLookStoryReel from '../../components/home/InteractiveLookStoryReel';
import KidsAndScreenBanner from '../../components/home/KidsAndScreenBanner';
import FeaturedFrames from '../../components/home/FeaturedFrames';
import WearTheTrendStrip from '../../components/home/WearTheTrendStrip';
import EyewearFilmstripCarousel from '../../components/home/EyewearFilmstripCarousel';
import InteractiveMoodGallery from '../../components/home/InteractiveMoodGallery';
import LifestyleVisualGrid from '../../components/home/LifestyleVisualGrid';
import ModelLookbookSection from '../../components/home/ModelLookbookSection';
import FrameCraftVisualShowcase from '../../components/home/FrameCraftVisualShowcase';
import VisualStyleFinderGrid from '../../components/home/VisualStyleFinderGrid';
import FaceShapeGuide from '../../components/home/FaceShapeGuide';
import TestYourEyeSection from '../../components/home/TestYourEyeSection';
import CustomerTestimonials from '../../components/home/CustomerTestimonials';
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
      {/* 1. Offers & Discounts Interactive Slider */}
      <OffersDiscountsSection />
      {/* Wide Panoramic Offer Poster #1 (Right Below Offers Section) */}
      <FullBleedCampaignBanner
        id="duo-offer"
        sectionName="Atelier Offer Poster"
        imageSrc="/home-images/posters/poster-panoramic-pair.jpg"
        imageAlt="Eyzora Tortoise Optical and Gold Sunglasses Pair Poster"
        tagBadge="Use Code: EYZORA20"
        eyebrow="Free 1.60 Thin Lenses"
        title="20% Off Every"
        accent="Signature Pair"
        ctaLabel="Shop All Eyewear"
        ctaHref="/shop"
      />
      {/* 2. Signature Products Horizontal Strip */}
      <ProductsShowcaseSection />
      {/* 3. Atelier Campaign Posters */}
      <AtelierPosterBanner />
      {/* 4. Shop by Category */}
      <CategoryShowcase />
      {/* Wide Panoramic Campaign Poster #2 (Polarized Sun Drive Banner) */}
      <FullBleedCampaignBanner
        id="sun-drive"
        sectionName="Polarized Drive Poster"
        imageSrc="/home-images/posters/poster-sun-drive.jpg"
        imageAlt="Polarized UV400 Driving Sunglasses Poster"
        tagBadge="UV400 Polarized"
        eyebrow="Zero-Glare Road & Sun"
        title="Built For Golden"
        accent="Hour Drives"
        ctaLabel="Explore Sunglasses"
        ctaHref="/sunglasses"
      />
      {/* 5. Contact Lenses Showcase */}
      <ContactLensesSection />
      {/* 6. Interactive Visual Spotlight Story Reel */}
      <InteractiveLookStoryReel />
      {/* 7. Kids & Screen Comfort Dual Posters */}
      <KidsAndScreenBanner />
      {/* 8. Featured Products */}
      <FeaturedFrames />
      {/* 9. Wear The Trend Poster Strip */}
      <WearTheTrendStrip />
      {/* 10. Visual Filmstrip Gallery */}
      <EyewearFilmstripCarousel />
      {/* 11. Street & Sun Campaign Posters */}
      <InteractiveMoodGallery />
      {/* 12. Style Mood Poster Grid */}
      <LifestyleVisualGrid />
      {/* Wide Panoramic Campaign Poster #3 (Coastal Mirror Sun Campaign) */}
      <FullBleedCampaignBanner
        id="coastal-mirror"
        sectionName="Mirror Sun Campaign"
        imageSrc="/home-images/posters/ed-reflection-sun.jpg"
        imageAlt="Mirrored Polarized Rimless Sun Shades Editorial Poster"
        imagePosition="object-[68%_22%]"
        tagBadge="Mirror Coating"
        eyebrow="Vacation & Resort Edit"
        title="Mirrored Glare"
        accent="Shield Series"
        ctaLabel="Shop Mirror Shades"
        ctaHref="/sunglasses"
      />
      {/* 13. Model Lookbook */}
      <ModelLookbookSection />
      {/* 14. Craft & Packaging Posters */}
      <FrameCraftVisualShowcase />
      {/* 15. Visual Style Archetypes Grid */}
      <VisualStyleFinderGrid />
      {/* 16. Ergonomic Fit / Face Shape Guide */}
      <FaceShapeGuide />
      {/* 17. Eye Exam Studio */}
      <TestYourEyeSection />
      {/* 18. Customer Testimonials */}
      <CustomerTestimonials />
      {/* 19. Why Eyzora */}
      <WhyEyzoraSection />
      {/* 20. Newsletter Club */}
      <NewsletterSection />
    </>
  );
}
