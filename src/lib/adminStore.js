import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  updateDoc,
  query,
  orderBy,
  limit,
  startAfter,
} from 'firebase/firestore';
import { db } from './firebase';
import { PRODUCTS, CONTACT_LENS_PRODUCTS } from '../data/products';
import { ACTIVE_OFFERS, OPTICAL_CATEGORIES } from '../data/categories';
import { CUSTOMER_REVIEWS } from '../data/reviews';
import { SEO_VLOG_POSTS } from '../data/vlogs';
import { LOCAL_MEDIA_ASSETS, applyMediaMapToValue } from './mediaCatalog';

const CACHE_TTL_MS = 45 * 1000;
const memoryCache = new Map();

function getMemoryCache(key) {
  const entry = memoryCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.ts > CACHE_TTL_MS) {
    memoryCache.delete(key);
    return null;
  }
  return entry.data;
}

function setMemoryCache(key, data) {
  memoryCache.set(key, { data, ts: Date.now() });
}

export function invalidateStoreCache(topic = 'all') {
  if (topic === 'all') {
    memoryCache.clear();
    return;
  }
  memoryCache.delete(topic);
}

const KEYS = {
  products: 'eyzora_admin_products_v1',
  categories: 'eyzora_admin_categories_v1',
  coupons: 'eyzora_admin_coupons_v1',
  website: 'eyzora_admin_website_v1',
  delivery: 'eyzora_admin_delivery_v1',
  notifications: 'eyzora_admin_notifications_v1',
  media_library: 'eyzora_admin_media_library_v1',
};

export const SYNC_EVENT = 'eyzora-store-sync';

export function dispatchStoreSync(topic = 'all') {
  invalidateStoreCache(topic);
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { topic, ts: Date.now() } }));
}

export const ORDER_STATUS_OPTIONS = [
  'Placed',
  'Confirmed',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export const PRODUCT_SECTION_OPTIONS = [
  { id: 'signature-strip', short: '02 Strip', label: '02 Signature Products Strip' },
  { id: 'featured-carousel', short: '10 Featured', label: '10 Featured Orbital Carousel' },
  { id: 'shop-catalog', short: 'Shop', label: 'Main Shop Catalog (/shop)' },
  { id: 'eyeglasses-page', short: 'Eyeglasses', label: 'Eyeglasses Page (/eyeglasses)' },
  { id: 'sunglasses-page', short: 'Sunglasses', label: 'Sunglasses Page (/sunglasses)' },
  { id: 'bluecut-page', short: 'Blue-Cut', label: 'Blue-Cut Page (/blue-cut)' },
  { id: 'kids-page', short: 'Kids', label: 'Kids Collection (/kids)' },
  { id: 'new-arrivals', short: 'New Drop', label: 'New Arrivals Highlight' },
];

export function getProductDisplaySections(product) {
  if (!product) return ['shop-catalog'];
  if (Array.isArray(product.displaySections)) return product.displaySections;

  const inferred = ['shop-catalog', 'signature-strip'];
  if (product.isFeatured) inferred.push('featured-carousel');
  if (product.isNewArrival) inferred.push('new-arrivals');
  if (product.category === 'eyeglasses') inferred.push('eyeglasses-page');
  if (product.category === 'sunglasses') inferred.push('sunglasses-page');
  if (product.category === 'blue-light') inferred.push('bluecut-page');
  if (String(product.gender || '').toLowerCase() === 'kids') inferred.push('kids-page');
  return inferred;
}

export function isProductInSection(product, sectionId) {
  return getProductDisplaySections(product).includes(sectionId);
}

const DEFAULT_CATEGORY_IMAGES = {
  eyeglasses: '/products/fl-eyewear.jpg',
  sunglasses: '/products/dj-classic-sun.webp',
  'blue-light': '/products/fl-macbook.jpg',
  'contact-lenses': '/products/cl-aqua-daily.jpg',
};

export const DEFAULT_CATEGORIES = OPTICAL_CATEGORIES.map((cat, idx) => ({
  id: cat.id,
  name: cat.name,
  tagline: cat.tagline,
  badge: cat.count,
  href: cat.slug || `/shop?category=${cat.id}`,
  image: DEFAULT_CATEGORY_IMAGES[cat.id] || '/products/fl-everyday.jpg',
  accentColor: cat.accentColor || '#2D493B',
  active: true,
  showOnHome: true,
  order: idx + 1,
}));

export const DEFAULT_WEBSITE_CONFIG = {
  // 00. Hero Banner (Poster Slideshow OR Video Mode)
  heroMediaMode: 'poster', // 'poster' | 'video'
  heroVideo: {
    videoUrl: '',
    posterUrl: '/home-images/ifr6lmn12zvjzccoydbk.webp',
    badge: 'Atelier Film 2026',
    title1: 'Precision Optics',
    title2: '& Pure Clarity',
    subtitle: 'Japanese titanium & cured Italian acetate crafted in motion.',
    muted: true,
    loop: true,
  },
  heroTagline: 'Precision Optics & Pure Clarity',
  heroPrimaryCta: 'Shop Now',
  heroPrimaryHref: '/shop',
  heroSecondaryCta: 'Eyewear Vlog',
  heroSecondaryHref: '/vlog',
  heroWearersLabel: 'Verified Wearers',
  heroWearersCount: '+12k',
  heroSlides: [
    {
      src: '/home-images/ifr6lmn12zvjzccoydbk.webp',
      alt: 'Eyzora International Men Atelier Eyewear',
      badge: 'New 2026 Atelier Drop',
      title1: 'Precision Optics',
      title2: '& Pure Clarity',
      subtitle: 'Japanese titanium & cured Italian acetate crafted for effortless everyday vision.',
      imgPosition: 'object-[64%_top] md:object-top',
    },
    {
      src: '/home-images/zwkzsk1cuhkroejq7eev.webp',
      alt: 'Eyzora International Women Eyewear Collection',
      badge: 'Featherlight Titanium',
      title1: 'Sculpted Frames',
      title2: '& Timeless Fit',
      subtitle: 'Custom single-vision, blue-cut, and polarized lenses verified by optometrists.',
      imgPosition: 'object-[64%_top] md:object-top',
    },
    {
      src: '/home-images/xikdzjjmq10pv8clcqju.webp',
      alt: 'Eyzora International Polarized Sunglasses',
      badge: 'Polarized UV400 Edition',
      title1: 'Zero-Glare Sun',
      title2: '& Pure Luxury',
      subtitle: 'High-contrast glare protection available in plano and custom prescription power.',
      imgPosition: 'object-[74%_top] md:object-top',
    },
    {
      src: '/home-images/ldu3ry8uqw4nrchxwjty.webp',
      alt: 'Eyzora International Blue-Cut & Prescription Glasses',
      badge: 'Optician Verified Rx',
      title1: 'Clinical Care',
      title2: '& Digital Comfort',
      subtitle: 'Upload your Rx online & get precision eyewear shipped across India & worldwide.',
      imgPosition: 'object-[64%_top] md:object-top',
    },
  ],

  // 01. Marquee + Signature Products Strip
  announcementText: 'Complimentary 1.60 Thin Lenses · Use EYZORA20 for 20% Off · COD Available',
  productsHeading: 'Signature',
  productsAccent: 'Products',
  productsCtaLabel: 'Explore Shop',

  // 02. Offers & Discounts
  offersEyebrow: 'Privileged Offers',
  offersTitle: 'Atelier Offers &',
  offersAccent: 'Discounts',
  offersSubtitle: 'Explore curated discounts, copy your voucher code, or claim directly at checkout.',

  // 03. Shop by Category
  categoryEyebrow: 'Eyzora Optical Directory',
  categoryTitle: 'Shop by',
  categoryAccent: 'Category',
  enabledCategories: ['eyeglasses', 'sunglasses', 'blue-light', 'contact-lenses'],

  // 04. Featured Products
  featuredEyebrow: 'Signature Selection',
  featuredTitle: 'Featured',
  featuredAccent: 'Products',
  featuredProductIds: PRODUCTS.filter((p) => p.isFeatured).map((p) => p.id),

  // 05. Shop by Frame Types & Shapes
  frameEyebrow: 'Precision Silhouettes',
  frameTitle: 'Shop by',
  frameAccent: 'Frame Type',
  frameTypeCards: [
    { id: 'square', group: 'shape', title: 'Square', subtitle: 'Full Rim · Bold Acetate', tag: 'Sharp Angles', visualShape: 'Square', frameColor: '#2B1B12', lensTint: 'rgba(218, 232, 240, 0.25)', href: '/shop?shape=Square' },
    { id: 'round', group: 'shape', title: 'Round', subtitle: '11g Titanium Wire', tag: 'Iconic Retro', visualShape: 'Round', frameColor: '#B88928', lensTint: 'rgba(218, 232, 240, 0.26)', href: '/shop?shape=Round' },
    { id: 'aviator', group: 'shape', title: 'Aviator', subtitle: 'Double-Bridge Pilot', tag: 'Zero-Glare', visualShape: 'Aviator', frameColor: '#16261E', lensTint: 'rgba(212, 132, 62, 0.42)', href: '/shop?shape=Aviator' },
    { id: 'cateye', group: 'shape', title: 'Cat-Eye', subtitle: 'Upswept Sculpted Lift', tag: 'Editorial Fit', visualShape: 'Cat-Eye', frameColor: '#8B3A1E', lensTint: 'rgba(240, 214, 198, 0.3)', href: '/shop?shape=Cat-Eye' },
    { id: 'rectangle', group: 'shape', title: 'Rectangle', subtitle: 'Slim Executive Profile', tag: 'Office & Screen', visualShape: 'Rectangle', frameColor: '#1F352A', lensTint: 'rgba(130, 185, 225, 0.24)', href: '/shop?shape=Rectangle' },
    { id: 'geometric', group: 'shape', title: 'Geometric', subtitle: 'Hexagon Gold Wire', tag: 'Modern Edge', visualShape: 'Geometric', frameColor: '#C9962B', lensTint: 'rgba(212, 175, 55, 0.16)', href: '/shop?shape=Geometric' },
    { id: 'halfrim', group: 'rim', title: 'Half Rim', subtitle: 'Suspended Browline', tag: 'Semi-Rimless', visualShape: 'Half Rim', frameColor: '#16261E', lensTint: 'rgba(218, 232, 240, 0.25)', href: '/shop?frameType=Half+Rim' },
    { id: 'rimless', group: 'rim', title: 'Rimless', subtitle: '9g Drill-Mount Minimal', tag: 'Featherlight', visualShape: 'Rimless', frameColor: '#C9962B', lensTint: 'rgba(210, 235, 245, 0.3)', href: '/shop?frameType=Rimless' },
  ],

  // 06. Contact Lenses Showcase
  contactLensesEyebrow: 'Hydrogel & Color Optics',
  contactLensesTitle: 'Contact Lenses',
  contactLensesAccent: '& Care',
  contactLensesSubtitle: '6 breathable daily, monthly, toric, colored & lens-care essentials ready for India & worldwide dispatch.',

  // 05. Model Lookbook
  lookbookEyebrow: 'Style Lookbook',
  lookbookTitle: 'Seen in',
  lookbookAccent: 'Eyzora Frames',
  lookbookSubtitle: 'Real silhouettes worn across sunny boulevards, studios, and everyday life.',
  lookbookItems: [
    {
      id: 'm1',
      src: '/home-images/model-images/m1.png',
      title: 'Champagne Mirror Cat-Eye',
      category: 'sunglasses',
      tag: 'UV400 Sun',
      caption: 'Reflective gold-rimmed silhouette styled for sunlit city walks.',
    },
    {
      id: 'm2',
      src: '/home-images/model-images/m2.png',
      title: 'Tortoise Sculpted Acetate',
      category: 'eyeglasses',
      tag: 'Optical Rx',
      caption: 'Cross-bridge tortoiseshell frame calibrated for all-day prescription clarity.',
    },
    {
      id: 'm3',
      src: '/home-images/model-images/m3.png',
      title: 'Emerald Atelier Square',
      category: 'sunglasses',
      tag: 'Statement Sun',
      caption: 'Deep forest emerald statement acetate with gradient glare shield.',
    },
    {
      id: 'm4',
      src: '/home-images/model-images/m4.png',
      title: 'Havana Keyhole Round',
      category: 'eyeglasses',
      tag: 'Everyday Rx',
      caption: 'Featherlight tortoise keyhole bridge with German anti-glare coating.',
    },
    {
      id: 'm5',
      src: '/home-images/model-images/m5.png',
      title: 'Duo-Tone Retro Rectangle',
      category: 'sunglasses',
      tag: 'Color Pop',
      caption: 'Bold sunlit coral & amber acetate rectangles with full UV400 lenses.',
    },
    {
      id: 'm6',
      src: '/home-images/model-images/m6.png',
      title: 'Obsidian Classic Round',
      category: 'eyeglasses',
      tag: 'Men Optical',
      caption: 'Clean matte-black round spectacles paired with 1.60 thin index lenses.',
    },
    {
      id: 'm7',
      src: '/home-images/model-images/m7.png',
      title: 'Royal Gold Wireframe',
      category: 'eyeglasses',
      tag: 'Beta-Titanium',
      caption: '11g Japanese beta-titanium wire rim with precision nose-pad ergonomics.',
    },
    {
      id: 'm8',
      src: '/home-images/model-images/m8.png',
      title: 'Double-Bridge Navigator',
      category: 'eyeglasses',
      tag: 'Blue-Cut Ready',
      caption: 'Architectural double-bar navigator engineered for 420nm screen comfort.',
    },
  ],

  // 06. Lens Technology Lab
  lensEyebrow: 'Ophthalmic Engineering',
  lensTitle: 'Precision Lenses',
  lensAccent: 'Crafted in Our Lab',
  lensSubtitle: 'Select your visual lifestyle and inspect our 4-layer German optical coating architecture.',

  // 07. Ergonomic Fit Guide
  fitEyebrow: 'Ergonomic Fit Guide',
  fitTitle: 'Frames Balanced for',
  fitAccent: 'Your Face Shape',
  fitSubtitle: 'Select your facial geometry to preview matching frame silhouettes recommended by our stylists.',
  fitBgImage: '/home-images/glass-img/glass-bg.png',
  fitMatchImages: {
    round: '/products/fl-reading.jpg',
    square: '/products/dj-classic-sun.webp',
    oval: '/products/dj-black-sun.webp',
    heart: '/products/fl-everyday.jpg',
  },

  // 08. Eyzora Flagship Store
  storeEyebrow: 'Visit Our Flagship Boutique',
  storeTitle: 'Experience the',
  storeAccent: 'Eyzora Store',
  storeSubtitle: 'Step inside our branded emerald-and-gold eyewear store — browse titanium frames, test styles in person, or shop online globally.',
  storeLocationBadge: 'Eyzora Flagship Store',
  storeNotice: 'Flagship Studio: Rudrapur, Deoria, Uttar Pradesh',
  storeHoursText: 'Mon–Sun: 10 AM – 8 PM · Online frames ship across India & worldwide',
  storeCtaPrimaryLabel: 'Browse Store Collection',
  storeCtaSecondaryLabel: 'Watch Store & Style Vlog',
  storeHighlights: [
    { num: '01', title: '140+ Live Frames', text: 'Try acetate, titanium & sun drops' },
    { num: '02', title: 'Branded Experience', text: 'Custom fitting & hinge tuning' },
    { num: '03', title: 'India & Global', text: 'In-store pickup & worldwide ship' },
  ],
  storeGallery: [
    {
      id: 'store-exterior',
      src: '/home-images/store/store-1-exterior.jpg',
      tag: 'Exterior View · Flagship',
      title: 'Eyzora Flagship Storefront',
      caption: 'Illuminated emerald & brushed-gold Eyzora facade welcoming visitors off the street.',
    },
    {
      id: 'store-interior',
      src: '/home-images/store/store-2-interior.jpg',
      tag: 'Interior View · Gallery',
      title: 'Golden-Lit Eyewear Walls',
      caption: 'Architectural backlit display walls showcasing 140+ titanium and acetate silhouettes.',
    },
    {
      id: 'store-branding',
      src: '/home-images/store/store-3-branding.jpg',
      tag: 'Signature Branding · Craft',
      title: 'The Eyzora Velvet Showcase',
      caption: 'Hand-selected optical trays presented beneath the iconic brushed-gold Eyzora emblem.',
    },
    {
      id: 'store-shopping',
      src: '/home-images/store/store-4-shopping.jpg',
      tag: 'In-Store Shopping',
      title: 'Personal Frame Selection',
      caption: 'Try frames comfortably at floor-to-ceiling mirrors with dedicated optician styling.',
    },
    {
      id: 'store-lounge',
      src: '/home-images/store/store-5-lounge.jpg',
      tag: 'Boutique Lounge',
      title: 'Fitting & Frame Lounge',
      caption: 'Precision nose-pad tuning, lens consultation, and signature leather-case packaging.',
    },
  ],

  // 09. Patient Stories / Reviews
  reviewsEyebrow: 'Patient Stories',
  reviewsTitle: 'Words we',
  reviewsAccent: 'live by',
  reviewsSubtitle: 'Real feedback from customers wearing Eyzora frames and high-index lenses.',
  testimonials: CUSTOMER_REVIEWS,

  // 10. Why Eyzora
  whyEyebrow: 'Why Eyzora',
  whyTitleLine1: 'Clear vision.',
  whyTitleLine2: 'Confident you.',
  whyPillars: [
    { num: '01', title: 'Premium style', description: 'Frames for every mood and moment.', href: '/shop', tag: '140+ Curated Frames' },
    { num: '02', title: 'Easy shopping', description: 'Simple browsing and secure checkout.', href: '/cart', tag: 'Simple COD Checkout' },
    { num: '03', title: 'Personal support', description: 'Get help choosing the right frame.', href: '/contact', tag: 'Optician & WhatsApp Help' },
    { num: '04', title: 'India & Global', description: 'Doorstep delivery in India & worldwide.', href: '/track-order', tag: 'Worldwide Shipping' },
  ],

  // 11. Private Atelier Club / Newsletter
  newsletterBadge: 'Private Atelier Club',
  newsletterTitle: 'Unlock 20% Off Your First Pair',
  newsletterSubtitle: 'Receive annual eye-check reminders, early access to limited Japanese titanium drops, and lens care guides.',
  newsletterCouponCode: 'EYZORA20',
  newsletterCtaText: 'Join Club',

  // Brand, Header, Footer & WhatsApp Concierge
  brandLogoUrl: '/logo-eyzora.png',
  brandTagline: 'International',
  footerSummary:
    'Precision prescription eyewear, polarized sunglasses, blue-cut computer shields, and verified optical craftsmanship delivered across India & worldwide with Cash on Delivery in India and dual ₹ / $ pricing.',
  studioAddress: 'Rudrapur, Deoria (U.P.) · India & Worldwide Shipping',
  studioHours: 'Mon – Sun · 10:00 AM – 8:00 PM IST',
  studioPhone: '+91 22 4890 2210',
  studioEmail: 'care@eyzorainternational.com',
  whatsappNumber: '919820044120',
  whatsappMessage:
    "Hello Eyzora International! I'm browsing your eyewear store and would love help choosing frames, checking lens power, or tracking my order.",

  // 00B. Hero Floating Stylish Glasses (3 Cards)
  heroGlassCards: [
    { src: '/products/wiki-tortoise.jpg', alt: 'Amber Tortoise Acetate Frame', label: 'Acetate Rx', href: '/eyeglasses', elevated: false },
    { src: '/products/dj-classic-sun.webp', alt: 'Gold Polarized Aviator Sunglasses', label: 'Polarized Sun', href: '/sunglasses', elevated: true },
    { src: '/products/fl-eyewear.jpg', alt: 'Double-Bridge Gold Titanium Frame', label: 'Titanium Edit', href: '/shop', elevated: false },
  ],

  // Panoramic Offer Banner #1 (Below Offers)
  duoOfferBanner: {
    imageSrc: '/home-images/posters/poster-panoramic-pair.jpg',
    imageAlt: 'Eyzora Tortoise Optical and Gold Sunglasses Pair Poster',
    tagBadge: 'Use Code: EYZORA20',
    eyebrow: 'Free 1.60 Thin Lenses',
    title: '20% Off Every',
    accent: 'Signature Pair',
    ctaLabel: 'Shop All Eyewear',
    ctaHref: '/shop',
  },

  // 03. Atelier Campaign Posters
  atelierPosters: [
    {
      src: '/home-images/posters/poster-titanium-craft.jpg',
      alt: 'Japanese Beta-Titanium Collection Poster',
      tag: 'Featherlight 11g',
      title: 'Titanium Series',
      href: '/eyeglasses',
    },
    {
      src: '/home-images/posters/poster-heritage-sun.jpg',
      alt: 'Tortoise & Gold Polarized Sunglasses Campaign Poster',
      tag: 'UV400 Polarized',
      title: 'Solstice Sun',
      href: '/sunglasses',
    },
  ],

  // 04B. Category Card Images & Labels
  categoryCards: {
    sunTitle: 'Sunglasses',
    eyeglassTitle: 'Eyeglasses',
    menSrc: '/products/fl-eyewear.jpg',
    menTitle: "Men's",
    menSub: 'Wide-Bridge & Titanium',
    womenSrc: '/products/wiki-tortoise.jpg',
    womenTitle: "Women's",
    womenSub: 'Eyewear',
    kidsSrc: '/products/pd-round.jpg',
    kidsTitle: 'Kids',
    kidsSub: 'Frames',
    computerSrc: '/products/fl-macbook.jpg',
    computerTitle: 'Computer',
    computerSub: 'Blue-Cut',
    readingSrc: '/products/fl-reading.jpg',
    readingTitle: 'Reading',
    readingSub: 'Glasses',
  },

  // 06B. Editable Contact Lens Cards
  contactLensItems: CONTACT_LENS_PRODUCTS,

  // Panoramic Campaign Poster #2 (Below Contact Lenses)
  sunDriveBanner: {
    imageSrc: '/home-images/posters/poster-sun-drive.jpg',
    imageAlt: 'Polarized UV400 Driving Sunglasses Poster',
    tagBadge: 'UV400 Polarized',
    eyebrow: 'Zero-Glare Road & Sun',
    title: 'Built For Golden',
    accent: 'Hour Drives',
    ctaLabel: 'Explore Sunglasses',
    ctaHref: '/sunglasses',
  },

  // 07. Kids & Screen Comfort Posters
  kidsScreenPosters: [
    {
      src: '/home-images/posters/poster-kids-play.jpg',
      alt: 'Eyzora Kids Flexible Eyewear Studio Campaign',
      tag: 'Ages 5–13 · Unbreakable TR90',
      title: 'Kids Play Frames',
      href: '/kids',
    },
    {
      src: '/home-images/posters/poster-bluecut-studio.jpg',
      alt: 'Eyzora Blue-Cut Screen Comfort Eyewear Poster',
      tag: '420nm Screen Filter',
      title: 'Work & Screen Edit',
      href: '/blue-cut',
    },
  ],

  // 08. Visual Spotlight Gallery
  spotlightTitle: 'Visual',
  spotlightAccent: 'Spotlight',
  storyPosters: [
    { id: 'story-cateye', src: '/home-images/posters/poster-cateye-editorial.jpg', title: 'Golden Arch Cat-Eye', tag: 'Women Editorial', href: '/shop?shape=Cat-Eye' },
    { id: 'story-crystal', src: '/home-images/posters/poster-crystal-acetate.jpg', title: 'Champagne Crystal', tag: 'Acetate Drop', href: '/shop?category=eyeglasses' },
    { id: 'story-evening', src: '/home-images/posters/poster-mood-evening.jpg', title: 'Evening Octagon', tag: 'Royal Gold Wire', href: '/shop?shape=Geometric' },
    { id: 'story-hinge', src: '/home-images/posters/poster-craft-hinge.jpg', title: '5-Barrel Craft', tag: 'Japanese Detail', href: '/eyeglasses' },
    { id: 'story-round', src: '/home-images/posters/poster-trend-round.jpg', title: 'Rose Gold Round', tag: '11g Titanium', href: '/shop?shape=Round' },
    { id: 'story-work', src: '/home-images/posters/poster-work-screen.jpg', title: 'Studio Square', tag: 'Everyday Clarity', href: '/shop?shape=Square' },
  ],

  // 09. Wear The Trend Strip
  trendTitle: 'Wear The',
  trendAccent: 'Trend',
  trendCards: [
    { src: '/home-images/posters/poster-trend-round.jpg', title: 'Round Wire', href: '/shop?shape=Round' },
    { src: '/home-images/posters/poster-cateye-editorial.jpg', title: 'Cat-Eye Luxe', href: '/shop?shape=Cat-Eye' },
    { src: '/home-images/xikdzjjmq10pv8clcqju.webp', title: 'Pilot Aviator', href: '/shop?shape=Aviator' },
    { src: '/home-images/posters/poster-work-screen.jpg', title: 'Retro Square', href: '/shop?shape=Square' },
    { src: '/home-images/posters/poster-crystal-acetate.jpg', title: 'Crystal Edge', href: '/shop?category=eyeglasses' },
    { src: '/home-images/model-images/m6.png', title: 'Classic Rim', href: '/shop' },
  ],

  // 11. Street & Sun Campaign
  streetSunTitle: 'Sun & Street',
  streetSunAccent: 'Campaign',
  streetSunCtaLabel: 'Explore Sun',
  streetSunCards: [
    { src: '/home-images/posters/ed-statement.jpg', tag: 'Oversized Rim', title: 'Statement Round', href: '/shop?shape=Round' },
    { src: '/home-images/posters/ed-woman-red.jpg', tag: 'Mirror Emerald', title: 'City Polarized', href: '/sunglasses' },
    { src: '/home-images/posters/ed-man-sun.jpg', tag: 'Golden Hour', title: 'Sunset Cruise', href: '/sunglasses' },
    { src: '/home-images/posters/ed-young-sun.jpg', tag: 'Amber Tortoise', title: 'Havana Edition', href: '/shop?category=sunglasses' },
  ],

  // 12. Visual Filmstrip Carousel
  filmstripTitle: 'Optical',
  filmstripAccent: 'Filmstrip',
  filmstripPosters: [
    { src: '/home-images/posters/ed-reading.jpg', title: 'Reading Focus', href: '/eyeglasses' },
    { src: '/home-images/posters/ed-magazine.jpg', title: 'Editorial Tortoise', href: '/shop?category=eyeglasses' },
    { src: '/home-images/posters/ed-asphalt.jpg', title: 'Minimal Wire', href: '/shop?shape=Round' },
    { src: '/home-images/posters/ed-reflection-sun.jpg', title: 'Coastal Mirror', href: '/sunglasses' },
    { src: '/home-images/posters/ed-posing-sun.jpg', title: 'Skyline Shades', href: '/sunglasses' },
    { src: '/home-images/posters/ed-woman-sun.jpg', title: 'Summer Horizon', href: '/sunglasses' },
    { src: '/home-images/posters/ed-vanguard.jpg', title: 'Browline Classic', href: '/shop?gender=men' },
    { src: '/home-images/posters/ed-woman-smile.jpg', title: 'Monochrome Rx', href: '/eyeglasses' },
  ],

  // 13. Style Posters Mood Grid + Mirror Sun Banner
  moodMainPoster: {
    src: '/home-images/posters/poster-bluecut-studio.jpg',
    alt: 'Daily Work & Screen Optical Poster',
    eyebrow: 'Studio Edit',
    title: 'Work & Clarity',
    href: '/shop?category=blue-light',
  },
  moodSideCards: [
    { src: '/home-images/posters/poster-mood-evening.jpg', alt: 'Evening Gold Octagon Eyewear', label: 'Evening Gold', href: '/shop?shape=Geometric' },
    { src: '/home-images/model-images/m7.png', alt: 'Minimal Gold Wireframe Look', label: 'Minimal Gold', href: '/eyeglasses' },
    { src: '/products/wiki-reflective.jpg', alt: 'Poolside Mirror Sunglasses', label: 'Cruise Mirror', href: '/sunglasses' },
    { src: '/home-images/model-images/m5.png', alt: 'Color Pop Retro Eyewear', label: 'Color Pop', href: '/shop' },
  ],
  coastalMirrorBanner: {
    imageSrc: '/home-images/posters/ed-reflection-sun.jpg',
    imageAlt: 'Mirrored Polarized Rimless Sun Shades Editorial Poster',
    tagBadge: 'Mirror Coating',
    eyebrow: 'Vacation & Resort Edit',
    title: 'Mirrored Glare',
    accent: 'Shield Series',
    ctaLabel: 'Shop Mirror Shades',
    ctaHref: '/sunglasses',
  },

  // 15. Craft & Packaging Posters
  craftPanels: [
    { src: '/home-images/posters/poster-packaging-luxe.jpg', alt: 'Eyzora Signature Leather Case & Frames Flatlay', tag: 'Signature Kit', title: 'Atelier Case & Cloth', href: '/shop', span: 'sm:col-span-2 lg:col-span-6' },
    { src: '/home-images/posters/poster-craft-hinge.jpg', alt: '5-Barrel Engraved Gold Titanium Hinge Craft', tag: 'Cured Acetate', title: '5-Barrel Hinge Craft', href: '/eyeglasses', span: 'lg:col-span-3' },
    { src: '/home-images/posters/poster-titanium-craft.jpg', alt: 'Featherlight Gold Japanese Titanium Round Frame', tag: '11g Titanium', title: 'Beta-Titanium Wire', href: '/eyeglasses', span: 'lg:col-span-3' },
  ],

  // 16. Visual Style Archetypes Grid
  archetypesTitle: 'Curated',
  archetypesAccent: 'Visual Edits',
  archetypeCards: [
    { src: '/home-images/posters/ed-reading.jpg', tag: 'Study & Work', title: 'Precision Reading', href: '/eyeglasses' },
    { src: '/home-images/posters/ed-magazine.jpg', tag: 'Italian Acetate', title: 'Tortoise Classic', href: '/shop?material=Italian+Acetate' },
    { src: '/home-images/posters/ed-asphalt.jpg', tag: 'Urban Titanium', title: 'Zero-Rim Wire', href: '/shop?shape=Round' },
    { src: '/home-images/posters/ed-vanguard.jpg', tag: 'Men Atelier', title: 'Vanguard Club', href: '/shop?gender=men' },
    { src: '/home-images/posters/ed-posing-sun.jpg', tag: 'Travel UV400', title: 'Skyline Shade', href: '/sunglasses' },
    { src: '/home-images/posters/ed-woman-smile.jpg', tag: 'Everyday Fit', title: 'Signature Frame', href: '/shop' },
  ],

  // 22. About Page — Founder Spotlight
  aboutFounder: {
    image: '/home-images/founder.jpeg',
    badge: "From The Founder's Desk",
    role: 'Founder & Visionary',
    brand: 'Eyzora International',
    heading: 'Built on Precision, Craft &',
    headingAccent: 'Uncompromised Vision.',
    para1:
      'Eyzora International began with a straightforward observation: for too long, eyewear buyers had to choose between inflated boutique markups and hastily fitted prescription glasses that fatigued their eyes by evening.',
    para2:
      'Our mission was to unite clinical-grade optometry with refined, architectural frame design—pairing lightweight Japanese beta-titanium and cured Italian acetate with optometrist-checked 0.01D prescriptions and German multi-layer coatings, delivered transparently across India and international markets.',
    quote:
      'Eyewear is the first thing you put on every morning and the last thing you take off at night. Every frame we craft is calibrated as if someone in our own family is wearing it.',
  },

  // 23. SEO Vlog Directory
  vlogPosts: SEO_VLOG_POSTS,
};

export const DEFAULT_DELIVERY_CONFIG = {
  freeShippingThreshold: 2500,
  standardShippingFee: 99,
  codEnabled: true,
  onlinePaymentsEnabled: false,
  estimatedDeliveryDays: '2–5 days (India) · 6–10 days (Global)',
  serviceablePincodes: '274204, 274001, 273001, 400050, 560038, 110003, 226001',
  courierPartner: 'Eyzora Express · Delhivery India · DHL Global',
};

export const DEFAULT_NOTIFICATIONS = [
  { event: 'Order Placed', channel: 'WhatsApp + Email', enabled: true, template: 'Hi {name}, Order {orderId} placed successfully. Track ID: {trackingId}.' },
  { event: 'Order Confirmed', channel: 'WhatsApp + SMS', enabled: true, template: 'Optician verified your Rx for {orderId}. Lens edging has begun.' },
  { event: 'Order Shipped', channel: 'WhatsApp + SMS', enabled: true, template: 'Order {orderId} shipped via courier. Tracking ID: {trackingId}.' },
  { event: 'Order Delivered', channel: 'WhatsApp + Email', enabled: true, template: 'Order {orderId} delivered! Enjoy 1-year lens warranty.' },
  { event: 'Order Cancelled', channel: 'Email + SMS', enabled: true, template: 'Order {orderId} has been cancelled. Refund (if prepaid) initiated.' },
];

function readLocal(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal(key, data) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore storage quota
  }
}

function collectLocalOrdersFallback() {
  if (typeof window === 'undefined') return [];
  const all = [];
  try {
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith('eyzora_orders_v2_')) {
        const parsed = JSON.parse(window.localStorage.getItem(k) || '[]');
        if (Array.isArray(parsed)) all.push(...parsed);
      }
    }
  } catch {
    // ignore
  }
  return all;
}

function mergeCatalogWithDefaults(defaultItems, storedItems = [], idField = 'id') {
  const byId = new Map();
  defaultItems.forEach((item) => {
    byId.set(item[idField], { ...item });
  });
  storedItems.forEach((item) => {
    if (!item || !item[idField]) return;
    const base = byId.get(item[idField]);
    const mergedItem = { ...base, ...item };
    if (base?.images?.length && (!Array.isArray(item.images) || item.images.length === 0)) {
      mergedItem.images = base.images;
    }
    byId.set(item[idField], mergedItem);
  });

  return Array.from(byId.values())
    .filter((item) => !item.isDeleted)
    .sort((a, b) => (b.updatedAtMs || 0) - (a.updatedAtMs || 0));
}

/* ==================== ORDERS (BOUNDED + CURSOR PAGINATION + DIRECT ID LOOKUP) ==================== */
export async function adminFetchOrders({ maxDocs = 250, forceRefresh = false } = {}) {
  const cacheKey = `orders_${maxDocs}`;
  if (!forceRefresh) {
    const cached = getMemoryCache(cacheKey);
    if (cached) return cached;
  }

  const map = new Map();
  for (const localOrder of collectLocalOrdersFallback()) {
    if (localOrder?.id) map.set(localOrder.id, localOrder);
  }

  if (db) {
    try {
      let snap;
      try {
        snap = await getDocs(
          query(collection(db, 'orders'), orderBy('createdAtMs', 'desc'), limit(maxDocs))
        );
      } catch {
        snap = await getDocs(query(collection(db, 'orders'), limit(maxDocs)));
      }
      snap.forEach((d) => {
        const data = d.data();
        if (data?.id && !data.isDeleted) {
          map.set(data.id, data);
        } else if (data?.isDeleted && data?.id) {
          map.delete(data.id);
        }
      });
    } catch (err) {
      console.warn('[Admin] Firestore orders fetch warning:', err?.code || err?.message);
    }
  }

  const sorted = Array.from(map.values())
    .filter((o) => !o.isDeleted)
    .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
  setMemoryCache(cacheKey, sorted);
  return sorted;
}

export async function adminFetchOrdersPage({ pageSize = 50, cursor = null } = {}) {
  if (!db) {
    const all = await adminFetchOrders({ maxDocs: pageSize });
    return { items: all, lastDoc: null, hasMore: false };
  }

  try {
    const constraints = [orderBy('createdAtMs', 'desc')];
    if (cursor) constraints.push(startAfter(cursor));
    constraints.push(limit(pageSize));
    const snap = await getDocs(query(collection(db, 'orders'), ...constraints));
    const items = [];
    snap.forEach((d) => {
      const data = d.data();
      if (data?.id && !data.isDeleted) items.push(data);
    });
    const lastDoc = snap.docs.length > 0 ? snap.docs[snap.docs.length - 1] : null;
    return {
      items,
      lastDoc,
      hasMore: snap.docs.length === pageSize,
    };
  } catch {
    const fallback = await adminFetchOrders({ maxDocs: pageSize, forceRefresh: true });
    return { items: fallback, lastDoc: null, hasMore: false };
  }
}

export async function adminFindOrderById(orderId) {
  const cleanId = String(orderId || '').trim().toUpperCase();
  if (!cleanId || !db) return null;
  try {
    const snap = await getDoc(doc(db, 'orders', cleanId));
    if (snap.exists() && !snap.data()?.isDeleted) {
      return snap.data();
    }
  } catch {
    // ignore
  }
  return null;
}

export async function adminUpdateOrder(order) {
  if (!order?.id) return order;
  const updated = { ...order, updatedAtMs: Date.now() };

  // Update matching localStorage cache if present
  if (typeof window !== 'undefined' && updated.userId) {
    const key = `eyzora_orders_v2_${updated.userId}`;
    const existing = readLocal(key, []);
    const found = existing.some((o) => o.id === updated.id);
    const next = found
      ? existing.map((o) => (o.id === updated.id ? updated : o))
      : [updated, ...existing];
    writeLocal(key, next);
  }

  if (db) {
    try {
      await updateDoc(doc(db, 'orders', updated.id), updated);
    } catch {
      try {
        await setDoc(doc(db, 'orders', updated.id), updated, { merge: true });
      } catch {
        // fallback handled locally
      }
    }
  }

  dispatchStoreSync('orders');
  return updated;
}

export async function adminDeleteOrder(order) {
  if (!order?.id) return;

  if (typeof window !== 'undefined' && order.userId) {
    const key = `eyzora_orders_v2_${order.userId}`;
    const existing = readLocal(key, []);
    writeLocal(
      key,
      existing.filter((o) => o.id !== order.id)
    );
  }

  if (db) {
    try {
      await deleteDoc(doc(db, 'orders', order.id));
    } catch {
      try {
        await setDoc(doc(db, 'orders', order.id), { ...order, isDeleted: true, updatedAtMs: Date.now() }, { merge: true });
      } catch {
        // handled locally
      }
    }
  }

  dispatchStoreSync('orders');
}

/* ==================== PRODUCTS (CACHED + BOUNDED FOR 1K+ CATALOGS) ==================== */
export async function adminFetchProducts({ maxDocs = 1500, forceRefresh = false } = {}) {
  if (!forceRefresh) {
    const cached = getMemoryCache('products');
    if (cached) return cached;
  }

  const localRaw = readLocal(KEYS.products, null);
  let merged = mergeCatalogWithDefaults(PRODUCTS, Array.isArray(localRaw) ? localRaw : [], 'id');

  if (db) {
    try {
      const snap = await getDocs(query(collection(db, 'products'), limit(maxDocs)));
      const remoteDocs = [];
      snap.forEach((d) => remoteDocs.push(d.data()));
      if (remoteDocs.length > 0) {
        // Keep full state including tombstones locally, filter visible for return
        const localStateMap = new Map();
        (Array.isArray(localRaw) ? localRaw : []).forEach((item) => {
          if (item?.id) localStateMap.set(item.id, item);
        });
        remoteDocs.forEach((item) => {
          if (item?.id) localStateMap.set(item.id, item);
        });
        const fullStored = Array.from(localStateMap.values());
        writeLocal(KEYS.products, fullStored);
        merged = mergeCatalogWithDefaults(PRODUCTS, fullStored, 'id');
      }
    } catch (err) {
      console.warn('[Admin] Firestore products fetch warning:', err?.code || err?.message);
    }
  }

  setMemoryCache('products', merged);
  return merged;
}

export async function adminSaveProduct(product, currentList = []) {
  const nextItem = { ...product, isDeleted: false, updatedAtMs: Date.now() };
  const localRaw = readLocal(KEYS.products, []) || [];
  const rawWithoutId = localRaw.filter((p) => p.id !== nextItem.id);
  writeLocal(KEYS.products, [nextItem, ...rawWithoutId]);

  if (db) {
    try {
      await setDoc(doc(db, 'products', nextItem.id), nextItem, { merge: true });
    } catch (err) {
      console.warn('[Admin] Firestore product save warning:', err?.code || err?.message);
    }
  }

  const nextVisible = mergeCatalogWithDefaults(
    PRODUCTS,
    [nextItem, ...currentList.filter((p) => p.id !== nextItem.id)],
    'id'
  );
  dispatchStoreSync('products');
  return nextVisible;
}

export async function adminDeleteProduct(productId, currentList = []) {
  const tombstone = { id: productId, isDeleted: true, updatedAtMs: Date.now() };
  const localRaw = readLocal(KEYS.products, []) || [];
  const nextRaw = [tombstone, ...localRaw.filter((p) => p.id !== productId)];
  writeLocal(KEYS.products, nextRaw);

  if (db) {
    try {
      const isDefaultSeed = PRODUCTS.some((p) => p.id === productId);
      if (isDefaultSeed) {
        await setDoc(doc(db, 'products', productId), tombstone, { merge: true });
      } else {
        await deleteDoc(doc(db, 'products', productId));
      }
    } catch (err) {
      console.warn('[Admin] Firestore product delete warning:', err?.code || err?.message);
    }
  }

  const nextVisible = currentList.filter((p) => p.id !== productId);
  dispatchStoreSync('products');
  return nextVisible;
}

export async function decrementCatalogStock(orderItems = []) {
  if (!Array.isArray(orderItems) || orderItems.length === 0) return [];
  const currentCatalog = await adminFetchProducts();
  let changed = false;

  const updatedItems = [];
  for (const cartLine of orderItems) {
    const prod = currentCatalog.find((p) => p.id === cartLine.id);
    if (!prod) continue;
    const qty = Math.max(1, Number(cartLine.quantity) || 1);
    const nextStock = Math.max(0, Number(prod.stock || 0) - qty);
    if (nextStock !== prod.stock) {
      changed = true;
      updatedItems.push({ ...prod, stock: nextStock, updatedAtMs: Date.now() });
    }
  }

  if (!changed) return currentCatalog;

  const localRaw = readLocal(KEYS.products, []) || [];
  const mapRaw = new Map(localRaw.map((p) => [p.id, p]));
  for (const item of updatedItems) {
    mapRaw.set(item.id, item);
    if (db) {
      try {
        await setDoc(doc(db, 'products', item.id), item, { merge: true });
      } catch {
        // non-blocking
      }
    }
  }

  const nextRaw = Array.from(mapRaw.values());
  writeLocal(KEYS.products, nextRaw);
  dispatchStoreSync('products');
  return mergeCatalogWithDefaults(PRODUCTS, nextRaw, 'id');
}

/* ==================== CATEGORIES ==================== */
export async function adminFetchCategories({ maxDocs = 500, forceRefresh = false } = {}) {
  if (!forceRefresh) {
    const cached = getMemoryCache('categories');
    if (cached) return cached;
  }

  const localRaw = readLocal(KEYS.categories, null);
  let merged = mergeCatalogWithDefaults(
    DEFAULT_CATEGORIES,
    Array.isArray(localRaw) ? localRaw : [],
    'id'
  );

  if (db) {
    try {
      const snap = await getDocs(query(collection(db, 'categories'), limit(maxDocs)));
      const remoteDocs = [];
      snap.forEach((d) => remoteDocs.push(d.data()));
      if (remoteDocs.length > 0) {
        const localMap = new Map(
          (Array.isArray(localRaw) ? localRaw : []).map((c) => [c.id, c])
        );
        remoteDocs.forEach((c) => {
          if (c?.id) localMap.set(c.id, c);
        });
        const fullStored = Array.from(localMap.values());
        writeLocal(KEYS.categories, fullStored);
        merged = mergeCatalogWithDefaults(DEFAULT_CATEGORIES, fullStored, 'id');
      }
    } catch (err) {
      console.warn('[Admin] Firestore categories fetch warning:', err?.code || err?.message);
    }
  }

  const sorted = [...merged].sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99));
  setMemoryCache('categories', sorted);
  return sorted;
}

export async function adminSaveCategory(category, currentList = []) {
  const cleanId = String(category.id || category.name || `cat-${Date.now()}`)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-|-$/g, '');

  const nextItem = {
    ...category,
    id: cleanId,
    href: category.href?.trim() || `/shop?category=${cleanId}`,
    active: category.active !== false,
    showOnHome: category.showOnHome !== false,
    order: Number(category.order) || currentList.length + 1,
    isDeleted: false,
    updatedAtMs: Date.now(),
  };

  const localRaw = readLocal(KEYS.categories, []) || [];
  writeLocal(KEYS.categories, [nextItem, ...localRaw.filter((c) => c.id !== cleanId)]);

  if (db) {
    try {
      await setDoc(doc(db, 'categories', cleanId), nextItem, { merge: true });
    } catch (err) {
      console.warn('[Admin] Firestore category save warning:', err?.code || err?.message);
    }
  }

  const nextVisible = mergeCatalogWithDefaults(
    DEFAULT_CATEGORIES,
    [nextItem, ...currentList.filter((c) => c.id !== cleanId)],
    'id'
  ).sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99));

  dispatchStoreSync('categories');
  return nextVisible;
}

export async function adminDeleteCategory(categoryId, currentList = []) {
  const tombstone = { id: categoryId, isDeleted: true, updatedAtMs: Date.now() };
  const localRaw = readLocal(KEYS.categories, []) || [];
  writeLocal(KEYS.categories, [tombstone, ...localRaw.filter((c) => c.id !== categoryId)]);

  if (db) {
    try {
      const isDefault = DEFAULT_CATEGORIES.some((c) => c.id === categoryId);
      if (isDefault) {
        await setDoc(doc(db, 'categories', categoryId), tombstone, { merge: true });
      } else {
        await deleteDoc(doc(db, 'categories', categoryId));
      }
    } catch (err) {
      console.warn('[Admin] Firestore category delete warning:', err?.code || err?.message);
    }
  }

  const nextVisible = currentList.filter((c) => c.id !== categoryId);
  dispatchStoreSync('categories');
  return nextVisible;
}

/* ==================== COUPONS ==================== */
export async function adminFetchCoupons({ forceRefresh = false } = {}) {
  if (!forceRefresh) {
    const cached = getMemoryCache('coupons');
    if (cached) return cached;
  }

  const defaultOffers = ACTIVE_OFFERS.map((o) => ({ ...o, id: o.code, active: true }));
  const localRaw = readLocal(KEYS.coupons, null);
  let merged = mergeCatalogWithDefaults(defaultOffers, Array.isArray(localRaw) ? localRaw : [], 'code');

  if (db) {
    try {
      const snap = await getDocs(query(collection(db, 'coupons'), limit(200)));
      const remoteDocs = [];
      snap.forEach((d) => remoteDocs.push(d.data()));
      if (remoteDocs.length > 0) {
        const localMap = new Map((Array.isArray(localRaw) ? localRaw : []).map((c) => [c.code, c]));
        remoteDocs.forEach((c) => {
          if (c?.code) localMap.set(c.code, c);
        });
        const fullStored = Array.from(localMap.values());
        writeLocal(KEYS.coupons, fullStored);
        merged = mergeCatalogWithDefaults(defaultOffers, fullStored, 'code');
      }
    } catch (err) {
      console.warn('[Admin] Firestore coupons fetch warning:', err?.code || err?.message);
    }
  }

  setMemoryCache('coupons', merged);
  return merged;
}

export async function adminSaveCoupon(coupon, currentList = []) {
  const code = coupon.code.trim().toUpperCase();
  const nextItem = { ...coupon, id: code, code, isDeleted: false, updatedAtMs: Date.now() };
  const localRaw = readLocal(KEYS.coupons, []) || [];
  writeLocal(KEYS.coupons, [nextItem, ...localRaw.filter((c) => c.code !== code)]);

  if (db) {
    try {
      await setDoc(doc(db, 'coupons', code), nextItem, { merge: true });
    } catch {
      // saved locally
    }
  }

  const defaultOffers = ACTIVE_OFFERS.map((o) => ({ ...o, id: o.code, active: true }));
  const nextVisible = mergeCatalogWithDefaults(
    defaultOffers,
    [nextItem, ...currentList.filter((c) => c.code !== code)],
    'code'
  );
  dispatchStoreSync('coupons');
  return nextVisible;
}

export async function adminDeleteCoupon(code, currentList = []) {
  const cleanCode = code.trim().toUpperCase();
  const tombstone = { id: cleanCode, code: cleanCode, isDeleted: true, updatedAtMs: Date.now() };
  const localRaw = readLocal(KEYS.coupons, []) || [];
  writeLocal(KEYS.coupons, [tombstone, ...localRaw.filter((c) => c.code !== cleanCode)]);

  if (db) {
    try {
      const isDefault = ACTIVE_OFFERS.some((o) => o.code === cleanCode);
      if (isDefault) {
        await setDoc(doc(db, 'coupons', cleanCode), tombstone, { merge: true });
      } else {
        await deleteDoc(doc(db, 'coupons', cleanCode));
      }
    } catch {
      // deleted locally
    }
  }

  const nextVisible = currentList.filter((c) => c.code !== cleanCode);
  dispatchStoreSync('coupons');
  return nextVisible;
}

/* ==================== CUSTOMERS (BOUNDED + CURSOR PAGINATION FOR 20K+ USERS) ==================== */
export async function adminFetchCustomers({ maxDocs = 250, forceRefresh = false } = {}) {
  const cacheKey = `customers_${maxDocs}`;
  if (!forceRefresh) {
    const cached = getMemoryCache(cacheKey);
    if (cached) return cached;
  }

  const customers = new Map();

  if (db) {
    try {
      const snap = await getDocs(query(collection(db, 'users'), limit(maxDocs)));
      snap.forEach((d) => {
        const data = d.data();
        const uid = data.uid || d.id;
        customers.set(uid, {
          uid,
          name: data.name || 'Eyzora Member',
          email: data.email || '',
          role: data.role || 'user',
          photoURL: data.photoURL || '',
        });
      });
    } catch (err) {
      console.warn('[Admin] Firestore users fetch warning:', err?.code || err?.message);
    }
  }

  const result = Array.from(customers.values());
  setMemoryCache(cacheKey, result);
  return result;
}

export async function adminFetchCustomersPage({ pageSize = 50, cursor = null } = {}) {
  if (!db) return { items: [], lastDoc: null, hasMore: false };
  try {
    const constraints = cursor ? [startAfter(cursor), limit(pageSize)] : [limit(pageSize)];
    const snap = await getDocs(query(collection(db, 'users'), ...constraints));
    const items = [];
    snap.forEach((d) => {
      const data = d.data();
      const uid = data.uid || d.id;
      items.push({
        uid,
        name: data.name || 'Eyzora Member',
        email: data.email || '',
        role: data.role || 'user',
        photoURL: data.photoURL || '',
      });
    });
    const lastDoc = snap.docs.length > 0 ? snap.docs[snap.docs.length - 1] : null;
    return {
      items,
      lastDoc,
      hasMore: snap.docs.length === pageSize,
    };
  } catch (err) {
    console.warn('[Admin] Firestore users page fetch warning:', err?.code || err?.message);
    return { items: [], lastDoc: null, hasMore: false };
  }
}

/* ==================== SETTINGS (WEBSITE / DELIVERY / NOTIFICATIONS / MEDIA) ==================== */
function mergeConfigSafely(fallback, data) {
  if (!data || typeof data !== 'object') return fallback;
  const merged = { ...fallback, ...data };
  const nestedObjKeys = [
    'heroVideo',
    'duoOfferBanner',
    'categoryCards',
    'sunDriveBanner',
    'moodMainPoster',
    'coastalMirrorBanner',
    'aboutFounder',
    'fitMatchImages',
  ];
  nestedObjKeys.forEach((k) => {
    if (fallback?.[k] && typeof fallback[k] === 'object') {
      merged[k] = { ...fallback[k], ...(data[k] || {}) };
    }
  });
  return merged;
}

export async function adminFetchSetting(key, fallback, { forceRefresh = false } = {}) {
  const cacheKey = `setting_${key}`;
  if (!forceRefresh) {
    const cached = getMemoryCache(cacheKey);
    if (cached) return cached;
  }

  const local = readLocal(KEYS[key], null);
  if (db) {
    try {
      const snap = await getDoc(doc(db, 'settings', key));
      if (snap.exists()) {
        const data = snap.data();
        writeLocal(KEYS[key], data);
        const resolved =
          key === 'website' ? mergeConfigSafely(fallback, data) : { ...fallback, ...data };
        setMemoryCache(cacheKey, resolved);
        return resolved;
      }
    } catch {
      // fallback
    }
  }
  const resolved = !local
    ? fallback
    : key === 'website'
      ? mergeConfigSafely(fallback, local)
      : { ...fallback, ...local };
  setMemoryCache(cacheKey, resolved);
  return resolved;
}

export async function adminSaveSetting(key, payload) {
  const next = { ...payload, updatedAtMs: Date.now() };
  writeLocal(KEYS[key], next);
  if (db) {
    try {
      await setDoc(doc(db, 'settings', key), next, { merge: true });
    } catch (err) {
      console.warn(`[Admin] Firestore setting save warning (${key}):`, err?.code || err?.message);
    }
  }
  dispatchStoreSync(key);
  return next;
}

/* ==================== 1-CLICK IMAGEKIT + FIREBASE SYNC ==================== */
const DEFAULT_COUPON_IMAGE_MAP = {
  EYZORA20: '/home-images/posters/offer-eyzora20.jpg',
  FIRST500: '/home-images/posters/poster-packaging-luxe.jpg',
  SUNPAIR15: '/home-images/posters/poster-heritage-sun.jpg',
  BLUECARE10: '/home-images/posters/poster-bluecut-studio.jpg',
  LENSDUO250: '/products/cl-aqua-daily.jpg',
};

export async function adminFetchMediaLibrary() {
  return adminFetchSetting('media_library', { items: {}, updatedAtMs: 0 });
}

export async function adminMigrateAllLocalMediaToImageKit({
  forceReupload = false,
  onProgress,
} = {}) {
  const existingLib = await adminFetchMediaLibrary();
  const items = { ...(existingLib?.items || {}) };
  const total = LOCAL_MEDIA_ASSETS.length;

  let completed = 0;
  let uploadedCount = 0;
  let skippedCount = 0;
  const failed = [];

  const uploadSingle = async (asset) => {
    const existing = items[asset.localPath];
    if (!forceReupload && existing?.url && existing.url.startsWith('https://')) {
      skippedCount += 1;
      completed += 1;
      onProgress?.({
        completed,
        total,
        currentLabel: `${asset.label} (cached)`,
        uploadedCount,
        skippedCount,
        failed,
      });
      return;
    }

    try {
      const res = await fetch('/api/admin/upload-local-asset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ localPath: asset.localPath }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json?.url) {
        throw new Error(json?.error || `Upload failed (${res.status})`);
      }

      items[asset.localPath] = {
        localPath: asset.localPath,
        url: json.url,
        fileId: json.fileId || '',
        folder: asset.folder,
        category: asset.category,
        label: asset.label,
        uploadedAt: new Date().toISOString(),
      };
      uploadedCount += 1;
    } catch (err) {
      failed.push({ localPath: asset.localPath, error: err?.message || 'Upload failed' });
    } finally {
      completed += 1;
      onProgress?.({
        completed,
        total,
        currentLabel: asset.label,
        uploadedCount,
        skippedCount,
        failed,
      });
    }
  };

  // Process in clean batches of 3 for speed + reliability
  const CONCURRENCY = 3;
  for (let i = 0; i < LOCAL_MEDIA_ASSETS.length; i += CONCURRENCY) {
    const batch = LOCAL_MEDIA_ASSETS.slice(i, i + CONCURRENCY);
    await Promise.all(batch.map(uploadSingle));
  }

  // Build localPath -> ImageKit URL lookup map
  const urlMap = {};
  Object.values(items).forEach((entry) => {
    if (entry?.localPath && entry?.url) {
      urlMap[entry.localPath] = entry.url;
    }
  });

  // 1. Save Media Library Manifest in Firebase Firestore (`settings/media_library`)
  const savedLibrary = await adminSaveSetting('media_library', {
    items,
    totalAssets: total,
    syncedAssets: Object.keys(urlMap).length,
  });

  // 2. Update & Save Website Config (`settings/website`) with ImageKit URLs
  const currentWebsite = await adminFetchSetting('website', DEFAULT_WEBSITE_CONFIG);
  const syncedWebsite = applyMediaMapToValue(currentWebsite, urlMap);
  await adminSaveSetting('website', syncedWebsite);

  // 3. Update & Save All Products (`products` collection) with ImageKit URLs
  const currentProducts = await adminFetchProducts();
  const syncedProducts = [];
  for (const prod of currentProducts) {
    const mappedProd = applyMediaMapToValue(prod, urlMap);
    const updatedItem = { ...mappedProd, updatedAtMs: Date.now() };
    syncedProducts.push(updatedItem);
    if (db) {
      try {
        await setDoc(doc(db, 'products', updatedItem.id), updatedItem, { merge: true });
      } catch {
        // non-blocking per product
      }
    }
  }
  const existingLocalProds = readLocal(KEYS.products, []) || [];
  const rawProdMap = new Map(existingLocalProds.map((p) => [p.id, applyMediaMapToValue(p, urlMap)]));
  syncedProducts.forEach((p) => rawProdMap.set(p.id, p));
  writeLocal(KEYS.products, Array.from(rawProdMap.values()));

  // 4. Update & Save Coupons (`coupons` collection) with offer card ImageKit URLs
  const currentCoupons = await adminFetchCoupons();
  const mappedCoupons = currentCoupons.map((c) => {
    const baseImg = c.image || DEFAULT_COUPON_IMAGE_MAP[c.code] || '/home-images/posters/offer-eyzora20.jpg';
    const mappedImg = applyMediaMapToValue(baseImg, urlMap);
    return { ...c, image: mappedImg, updatedAtMs: Date.now() };
  });
  for (const coupon of mappedCoupons) {
    if (db) {
      try {
        await setDoc(doc(db, 'coupons', coupon.code), coupon, { merge: true });
      } catch {
        // non-blocking
      }
    }
  }
  writeLocal(KEYS.coupons, mappedCoupons);

  // 5. Update & Save Categories (`categories` collection) with ImageKit URLs
  const currentCats = await adminFetchCategories();
  const mappedCats = currentCats.map((cat) => ({
    ...applyMediaMapToValue(cat, urlMap),
    updatedAtMs: Date.now(),
  }));
  for (const cat of mappedCats) {
    if (db) {
      try {
        await setDoc(doc(db, 'categories', cat.id), cat, { merge: true });
      } catch {
        // non-blocking
      }
    }
  }
  writeLocal(KEYS.categories, mappedCats);

  dispatchStoreSync('all');

  return {
    total,
    uploadedCount,
    skippedCount,
    syncedAssets: Object.keys(urlMap).length,
    failed,
    library: savedLibrary,
    websiteConfig: syncedWebsite,
  };
}
