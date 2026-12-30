'use client';

import { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { PRODUCTS } from '../data/products';
import { ACTIVE_OFFERS } from '../data/categories';
import { useAuth } from './AuthContext';
import {
  generateOrderId,
  generateTrackingId,
  saveOrderToStore,
  fetchRecentUserOrders,
  cancelOrderInStore,
} from '../lib/orders';
import {
  SYNC_EVENT,
  DEFAULT_WEBSITE_CONFIG,
  DEFAULT_DELIVERY_CONFIG,
  adminFetchProducts,
  adminFetchCoupons,
  adminFetchSetting,
  decrementCatalogStock,
} from '../lib/adminStore';
import { setActiveCurrency } from '../utils/formatPrice';

const StoreContext = createContext(null);

const DEFAULT_ADDRESSES = [
  {
    id: 'addr-1',
    label: 'Default',
    fullName: '',
    phone: '',
    street: '',
    city: '',
    pincode: '',
    isDefault: true,
  },
];

export function StoreProvider({ children }) {
  const { user: authUser, isAuthenticated } = useAuth();

  const [addresses, setAddresses] = useLocalStorage('eyzora_addresses', DEFAULT_ADDRESSES);
  const [cart, setCart] = useLocalStorage('eyzora_cart', []);
  const [wishlist, setWishlist] = useLocalStorage('eyzora_wishlist', ['eyz-aurelia-round']);
  const [prescriptions, setPrescriptions] = useLocalStorage('eyzora_rx', []);
  const [appointments, setAppointments] = useLocalStorage('eyzora_appointments', []);
  const [appliedCoupon, setAppliedCoupon] = useLocalStorage('eyzora_coupon', null);
  const [currency, setCurrencyState] = useLocalStorage('eyzora_currency', 'INR');

  useEffect(() => {
    setActiveCurrency(currency);
  }, [currency]);

  const setCurrency = useCallback(
    (next) => {
      const normalized = next === 'USD' ? 'USD' : 'INR';
      setActiveCurrency(normalized);
      setCurrencyState(normalized);
    },
    [setCurrencyState]
  );

  // Sync module formatter on mount/render in case hydration switches back to stored preference
  setActiveCurrency(currency);

  // Live Storefront <-> Admin synced states
  const [catalogProducts, setCatalogProducts] = useState(PRODUCTS);
  const [coupons, setCoupons] = useState(() => ACTIVE_OFFERS.map((o) => ({ ...o, active: true })));
  const [websiteConfig, setWebsiteConfig] = useState(DEFAULT_WEBSITE_CONFIG);
  const [deliveryConfig, setDeliveryConfig] = useState(DEFAULT_DELIVERY_CONFIG);

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toast, setToast] = useState(null);

  const syncStorefrontFromAdmin = useCallback(async () => {
    try {
      const [liveProds, liveCoupons, liveWebsite, liveDelivery] = await Promise.all([
        adminFetchProducts(),
        adminFetchCoupons(),
        adminFetchSetting('website', DEFAULT_WEBSITE_CONFIG),
        adminFetchSetting('delivery', DEFAULT_DELIVERY_CONFIG),
      ]);
      if (Array.isArray(liveProds) && liveProds.length > 0) setCatalogProducts(liveProds);
      if (Array.isArray(liveCoupons)) setCoupons(liveCoupons);
      if (liveWebsite) setWebsiteConfig(liveWebsite);
      if (liveDelivery) setDeliveryConfig(liveDelivery);
    } catch {
      // keep safe defaults on transient failure
    }
  }, []);

  useEffect(() => {
    syncStorefrontFromAdmin();
    const handleSyncEvent = () => {
      syncStorefrontFromAdmin();
    };
    const handleStorage = (e) => {
      if (e.key && e.key.startsWith('eyzora_admin_')) {
        syncStorefrontFromAdmin();
      }
    };
    window.addEventListener(SYNC_EVENT, handleSyncEvent);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(SYNC_EVENT, handleSyncEvent);
      window.removeEventListener('storage', handleStorage);
    };
  }, [syncStorefrontFromAdmin]);

  // Load up to the last 5 real orders for the authenticated user ID
  useEffect(() => {
    let active = true;
    if (!authUser?.uid) {
      setOrders([]);
      setOrdersLoading(false);
      return undefined;
    }

    setOrdersLoading(true);
    fetchRecentUserOrders(authUser.uid, 5)
      .then((recent) => {
        if (active) setOrders(recent);
      })
      .finally(() => {
        if (active) setOrdersLoading(false);
      });

    return () => {
      active = false;
    };
  }, [authUser?.uid]);

  const dismissToast = useCallback(() => setToast(null), []);

  const showToast = useCallback((message, type = 'success', action = null) => {
    const id = Date.now();
    setToast({
      id,
      message,
      type,
      actionHref: action?.href || '',
      actionLabel: action?.label || '',
    });
    const duration = action ? 4800 : 3000;
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= duration - 200 ? null : prev));
    }, duration);
  }, []);

  const addAddress = useCallback(
    (addr) => {
      const entry = { ...addr, id: `addr-${Date.now()}` };
      setAddresses((prev) => {
        const cleanPrev = prev.filter((a) => a.street);
        return addr.isDefault
          ? [entry, ...cleanPrev.map((a) => ({ ...a, isDefault: false }))]
          : [...cleanPrev, entry];
      });
      showToast('Delivery address saved');
      return entry;
    },
    [setAddresses, showToast]
  );

  const removeAddress = useCallback(
    (id) => {
      setAddresses((prev) => prev.filter((a) => a.id !== id));
      showToast('Address removed', 'info');
    },
    [setAddresses, showToast]
  );

  const addToCart = useCallback(
    (item, openDrawer = true) => {
      const lineKey = `${item.id}-${item.colorName || 'default'}-${item.lensName || 'frame'}-${item.power || '0'}`;
      setCart((prev) => {
        const existing = prev.find((entry) => entry.lineKey === lineKey);
        if (existing) {
          return prev.map((entry) =>
            entry.lineKey === lineKey ? { ...entry, quantity: entry.quantity + (item.quantity || 1) } : entry
          );
        }
        return [...prev, { ...item, lineKey, quantity: item.quantity || 1 }];
      });
      if (openDrawer) setIsCartOpen(true);

      if (!isAuthenticated) {
        showToast(`${item.name} added! Login to place order`, 'info', {
          href: '/login?redirect=/cart',
          label: 'Login',
        });
      } else {
        showToast(`${item.name} added to your optical bag`);
      }
    },
    [setCart, isAuthenticated, showToast]
  );

  const updateCartQuantity = useCallback(
    (lineKey, delta) => {
      setCart((prev) =>
        prev
          .map((item) => (item.lineKey === lineKey ? { ...item, quantity: item.quantity + delta } : item))
          .filter((item) => item.quantity > 0)
      );
    },
    [setCart]
  );

  const removeFromCart = useCallback(
    (lineKey) => {
      setCart((prev) => prev.filter((item) => item.lineKey !== lineKey));
    },
    [setCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedCoupon(null);
  }, [setCart, setAppliedCoupon]);

  const activeCoupons = useMemo(
    () => coupons.filter((c) => c.active !== false),
    [coupons]
  );

  const applyCouponCode = useCallback(
    (rawCode, subtotal) => {
      const code = rawCode.trim().toUpperCase();
      const offer = activeCoupons.find((o) => o.code === code);
      if (!offer) {
        showToast('Invalid or inactive coupon code.', 'info');
        return false;
      }
      if (subtotal < Number(offer.minOrder || 0)) {
        showToast(`Minimum order of ₹${offer.minOrder} required for ${code}.`, 'info');
        return false;
      }
      setAppliedCoupon(offer);
      showToast(`Coupon ${offer.code} applied!`);
      return true;
    },
    [activeCoupons, setAppliedCoupon, showToast]
  );

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    showToast('Coupon removed', 'info');
  }, [setAppliedCoupon, showToast]);

  const toggleWishlist = useCallback(
    (productId, productName) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        showToast(
          exists ? `Removed ${productName || 'item'} from wishlist` : `Saved ${productName || 'item'} to wishlist`,
          exists ? 'info' : 'success'
        );
        return next;
      });
    },
    [setWishlist, showToast]
  );

  const addPrescription = useCallback(
    (rx) => {
      const entry = {
        ...rx,
        id: `rx-${Date.now()}`,
        verificationStatus: rx.verificationStatus || 'Pending Optician Verification',
      };
      setPrescriptions((prev) => [entry, ...prev]);
      showToast('Prescription saved (Pending optician verification)');
      return entry;
    },
    [setPrescriptions, showToast]
  );

  const bookAppointment = useCallback(
    (appointment) => {
      const entry = { ...appointment, id: `APT-${Math.floor(10000 + Math.random() * 90000)}`, status: 'Confirmed' };
      setAppointments((prev) => [entry, ...prev]);
      showToast('Eye exam appointment confirmed');
      return entry;
    },
    [setAppointments, showToast]
  );

  const placeOrder = useCallback(
    async (orderPayload) => {
      if (!authUser?.uid) {
        throw new Error('Please login first to place your order.');
      }

      const orderId = generateOrderId();
      const trackingId = generateTrackingId();
      const nowMs = Date.now();

      const order = {
        id: orderId,
        orderId,
        userId: authUser.uid,
        userEmail: authUser.email || '',
        userName: authUser.name || orderPayload.customerName || 'Eyzora Member',
        trackingId,
        date: new Date(nowMs).toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        createdAtMs: nowMs,
        status: 'Placed',
        ...orderPayload,
      };

      await saveOrderToStore(order);
      if (Array.isArray(orderPayload.items) && orderPayload.items.length > 0) {
        const updatedCatalog = await decrementCatalogStock(orderPayload.items);
        if (updatedCatalog.length > 0) setCatalogProducts(updatedCatalog);
      }
      setOrders((prev) => [order, ...prev].slice(0, 5));
      clearCart();
      showToast(`Order ${order.id} placed! Track ID: ${order.trackingId}`);
      return order;
    },
    [authUser, clearCart, showToast]
  );

  const cancelOrder = useCallback(
    async (orderId) => {
      if (!authUser?.uid) return;
      await cancelOrderInStore(orderId, authUser.uid);
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId && o.status !== 'Delivered' ? { ...o, status: 'Cancelled' } : o))
      );
      showToast(`Order ${orderId} cancelled`, 'info');
    },
    [authUser?.uid, showToast]
  );

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0), [cart]);

  const calculateShipping = useCallback(
    (subtotal) => {
      if (subtotal <= 0) return 0;
      const threshold = Number(deliveryConfig?.freeShippingThreshold ?? 2500);
      const fee = Number(deliveryConfig?.standardShippingFee ?? 99);
      return subtotal >= threshold ? 0 : fee;
    },
    [deliveryConfig]
  );

  const couponDiscount = useMemo(() => {
    if (!appliedCoupon || cartSubtotal < Number(appliedCoupon.minOrder || 0)) return 0;
    if (appliedCoupon.type === 'percent') {
      return Math.round((cartSubtotal * Number(appliedCoupon.value || 0)) / 100);
    }
    return Number(appliedCoupon.value || 0);
  }, [appliedCoupon, cartSubtotal]);

  const validAddresses = useMemo(() => addresses.filter((a) => a.street), [addresses]);

  const value = {
    user: authUser,
    currency,
    setCurrency,
    catalogProducts,
    coupons: activeCoupons,
    websiteConfig,
    deliveryConfig,
    calculateShipping,
    refreshStorefrontSync: syncStorefrontFromAdmin,
    addresses: validAddresses,
    addAddress,
    removeAddress,
    cart,
    cartCount,
    cartSubtotal,
    appliedCoupon,
    couponDiscount,
    applyCouponCode,
    removeCoupon,
    wishlist,
    prescriptions,
    appointments,
    orders,
    ordersLoading,
    isCartOpen,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    isAuthOpen,
    setIsAuthOpen,
    quickViewProduct,
    setQuickViewProduct,
    toast,
    showToast,
    dismissToast,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    addPrescription,
    bookAppointment,
    placeOrder,
    cancelOrder,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
