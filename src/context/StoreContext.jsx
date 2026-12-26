'use client';

import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ACTIVE_OFFERS } from '../data/categories';

const StoreContext = createContext(null);

const DEFAULT_USER = {
  isLoggedIn: true,
  name: 'Rohan Malhotra',
  phone: '+91 98200 44120',
  email: 'rohan.malhotra@example.com',
};

const DEFAULT_ADDRESSES = [
  {
    id: 'addr-1',
    label: 'Home',
    fullName: 'Rohan Malhotra',
    phone: '+91 98200 44120',
    street: '402, Silver Crest Residency, Pali Hill, Bandra West',
    city: 'Mumbai',
    pincode: '400050',
    isDefault: true,
  },
];

const DEFAULT_PRESCRIPTIONS = [
  {
    id: 'rx-primary',
    label: 'My Primary Distance Rx',
    doctor: 'Dr. Ananya Deshmukh (Eyzora Bandra)',
    date: '2026-10-12',
    pd: '63 mm',
    od: { sph: '-1.75', cyl: '-0.50', axis: '90°' },
    os: { sph: '-2.00', cyl: '-0.25', axis: '85°' },
    rxFileName: 'eye-test-report-oct2026.jpg',
    verificationStatus: 'Verified by Shop Optician',
  },
];

const DEFAULT_ORDERS = [
  {
    id: 'EYZ-90482',
    date: '14 Nov 2026',
    status: 'Delivered',
    trackingId: 'EYZTRK882104IN',
    paymentMethod: 'COD (Cash on Delivery)',
    shippingAddress: '402, Silver Crest Residency, Mumbai - 400050',
    total: 5290,
    itemsSummary: 'Aurelia Titanium Round · Blue Cut (OD -1.75 / OS -2.00)',
    prescriptionSnapshot: 'OD -1.75/-0.50×90° | OS -2.00/-0.25×85° | PD 63 mm',
  },
  {
    id: 'EYZ-91840',
    date: '23 Dec 2026',
    status: 'Processing',
    trackingId: 'EYZTRK991420IN',
    paymentMethod: 'UPI Instant Pay',
    shippingAddress: '402, Silver Crest Residency, Mumbai - 400050',
    total: 3890,
    itemsSummary: 'Soren Acetate Square · Anti-Glare HD',
    prescriptionSnapshot: 'Zero Power (Plano)',
  },
];

export function StoreProvider({ children }) {
  const [user, setUser] = useLocalStorage('eyzora_user', DEFAULT_USER);
  const [addresses, setAddresses] = useLocalStorage('eyzora_addresses', DEFAULT_ADDRESSES);
  const [cart, setCart] = useLocalStorage('eyzora_cart', []);
  const [wishlist, setWishlist] = useLocalStorage('eyzora_wishlist', ['eyz-aurelia-round']);
  const [prescriptions, setPrescriptions] = useLocalStorage('eyzora_rx', DEFAULT_PRESCRIPTIONS);
  const [appointments, setAppointments] = useLocalStorage('eyzora_appointments', []);
  const [orders, setOrders] = useLocalStorage('eyzora_orders', DEFAULT_ORDERS);
  const [appliedCoupon, setAppliedCoupon] = useLocalStorage('eyzora_coupon', null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2800 ? null : prev));
    }, 3000);
  }, []);

  const loginWithOtp = useCallback(
    ({ phone, name, email }) => {
      setUser({
        isLoggedIn: true,
        phone,
        name: name || 'Eyzora Member',
        email: email || '',
      });
      setIsAuthOpen(false);
      showToast(`Signed in via Mobile OTP (${phone})`);
    },
    [setUser, showToast]
  );

  const logout = useCallback(() => {
    setUser({ isLoggedIn: false, name: '', phone: '', email: '' });
    showToast('Signed out from Eyzora account', 'info');
  }, [setUser, showToast]);

  const addAddress = useCallback(
    (addr) => {
      const entry = { ...addr, id: `addr-${Date.now()}` };
      setAddresses((prev) => (addr.isDefault ? [entry, ...prev.map((a) => ({ ...a, isDefault: false }))] : [...prev, entry]));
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
      showToast(`${item.name} added to your optical bag`);
    },
    [setCart, showToast]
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

  const applyCouponCode = useCallback(
    (rawCode, subtotal) => {
      const code = rawCode.trim().toUpperCase();
      const offer = ACTIVE_OFFERS.find((o) => o.code === code);
      if (!offer) {
        showToast('Invalid coupon code. Try EYZORA20 or FIRST500.', 'info');
        return false;
      }
      if (subtotal < offer.minOrder) {
        showToast(`Minimum order of ₹${offer.minOrder} required for ${code}.`, 'info');
        return false;
      }
      setAppliedCoupon(offer);
      showToast(`Coupon ${offer.code} applied!`);
      return true;
    },
    [setAppliedCoupon, showToast]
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
    (orderPayload) => {
      const order = {
        id: `EYZ-${Math.floor(10000 + Math.random() * 90000)}`,
        trackingId: `EYZTRK${Math.floor(100000 + Math.random() * 899999)}IN`,
        date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        status: 'Placed',
        ...orderPayload,
      };
      setOrders((prev) => [order, ...prev]);
      clearCart();
      showToast(`Order ${order.id} placed! SMS/WhatsApp alert queued.`);
      return order;
    },
    [setOrders, clearCart, showToast]
  );

  const cancelOrder = useCallback(
    (orderId) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId && o.status !== 'Delivered' ? { ...o, status: 'Cancelled' } : o))
      );
      showToast(`Order ${orderId} cancelled`, 'info');
    },
    [setOrders, showToast]
  );

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0), [cart]);

  const couponDiscount = useMemo(() => {
    if (!appliedCoupon || cartSubtotal < appliedCoupon.minOrder) return 0;
    if (appliedCoupon.type === 'percent') {
      return Math.round((cartSubtotal * appliedCoupon.value) / 100);
    }
    return appliedCoupon.value;
  }, [appliedCoupon, cartSubtotal]);

  const value = {
    user,
    loginWithOtp,
    logout,
    addresses,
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
