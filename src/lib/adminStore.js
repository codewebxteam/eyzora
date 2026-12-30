import { collection, doc, getDoc, getDocs, setDoc, deleteDoc, updateDoc } from 'firebase/firestore';
import { db } from './firebase';
import { PRODUCTS } from '../data/products';
import { ACTIVE_OFFERS } from '../data/categories';
import { CUSTOMER_REVIEWS } from '../data/reviews';

const KEYS = {
  products: 'eyzora_admin_products_v1',
  coupons: 'eyzora_admin_coupons_v1',
  website: 'eyzora_admin_website_v1',
  delivery: 'eyzora_admin_delivery_v1',
  notifications: 'eyzora_admin_notifications_v1',
};

export const SYNC_EVENT = 'eyzora-store-sync';

export function dispatchStoreSync(topic = 'all') {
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

export const DEFAULT_WEBSITE_CONFIG = {
  // 00. Hero Banner
  heroTagline: 'Precision Optics & Pure Clarity',
  heroPrimaryCta: 'Shop Now',
  heroSecondaryCta: 'Book Eye Exam',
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
      subtitle: 'Upload your Rx online or book an eye exam — shipped across India & worldwide.',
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

  // 05. Contact Lenses Showcase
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

  // 08. Eye Exam Studio
  examEyebrow: 'In-Studio Optometry',
  examTitle: 'Test Your Eyes &',
  examAccent: 'Get Your Frame',
  examSubtitle: 'Free 12-step eye test & custom-edged frames in one visit.',
  eyeExamNotice: 'Only available in Rudrapur, Deoria, Uttar Pradesh',
  examHoursText: 'Mon–Sun: 10 AM – 8 PM · Online frames ship across India & worldwide',
  examImage: '/home-images/test.png',
  examCtaPrimary: 'Book Free Eye Test',
  examCtaSecondary: 'Browse Frames',

  // 09. Patient Stories / Reviews
  reviewsEyebrow: 'Patient Stories',
  reviewsTitle: 'Trusted by',
  reviewsAccent: 'Wearers & Optometrists',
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
};

export const DEFAULT_DELIVERY_CONFIG = {
  freeShippingThreshold: 2500,
  standardShippingFee: 99,
  codEnabled: true,
  onlinePaymentsEnabled: false,
  estimatedDeliveryDays: '2–5 business days',
  serviceablePincodes: '274204, 274001, 273001, 400050, 560038, 110003, 226001',
  courierPartner: 'Eyzora Express / Delhivery Optical',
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

/* ==================== ORDERS ==================== */
export async function adminFetchOrders() {
  const map = new Map();
  for (const localOrder of collectLocalOrdersFallback()) {
    if (localOrder?.id) map.set(localOrder.id, localOrder);
  }

  if (db) {
    try {
      const snap = await getDocs(collection(db, 'orders'));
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

  return Array.from(map.values())
    .filter((o) => !o.isDeleted)
    .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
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

/* ==================== PRODUCTS ==================== */
export async function adminFetchProducts() {
  const localRaw = readLocal(KEYS.products, null);
  let merged = mergeCatalogWithDefaults(PRODUCTS, Array.isArray(localRaw) ? localRaw : [], 'id');

  if (db) {
    try {
      const snap = await getDocs(collection(db, 'products'));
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
        return merged;
      }
    } catch (err) {
      console.warn('[Admin] Firestore products fetch warning:', err?.code || err?.message);
    }
  }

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

/* ==================== COUPONS ==================== */
export async function adminFetchCoupons() {
  const defaultOffers = ACTIVE_OFFERS.map((o) => ({ ...o, id: o.code, active: true }));
  const localRaw = readLocal(KEYS.coupons, null);
  let merged = mergeCatalogWithDefaults(defaultOffers, Array.isArray(localRaw) ? localRaw : [], 'code');

  if (db) {
    try {
      const snap = await getDocs(collection(db, 'coupons'));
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
        return merged;
      }
    } catch (err) {
      console.warn('[Admin] Firestore coupons fetch warning:', err?.code || err?.message);
    }
  }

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

/* ==================== CUSTOMERS ==================== */
export async function adminFetchCustomers() {
  const customers = new Map();

  if (db) {
    try {
      const snap = await getDocs(collection(db, 'users'));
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

  return Array.from(customers.values());
}

/* ==================== SETTINGS (WEBSITE / DELIVERY / NOTIFICATIONS) ==================== */
export async function adminFetchSetting(key, fallback) {
  const local = readLocal(KEYS[key], null);
  if (db) {
    try {
      const snap = await getDoc(doc(db, 'settings', key));
      if (snap.exists()) {
        const data = snap.data();
        writeLocal(KEYS[key], data);
        return { ...fallback, ...data };
      }
    } catch {
      // fallback
    }
  }
  return local ? { ...fallback, ...local } : fallback;
}

export async function adminSaveSetting(key, payload) {
  const next = { ...payload, updatedAtMs: Date.now() };
  writeLocal(KEYS[key], next);
  if (db) {
    try {
      await setDoc(doc(db, 'settings', key), next, { merge: true });
    } catch {
      // saved locally
    }
  }
  dispatchStoreSync(key);
  return next;
}
