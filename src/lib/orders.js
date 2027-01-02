import { collection, doc, getDocs, limit, query, setDoc, updateDoc, where } from 'firebase/firestore';
import { db } from './firebase';

function localKey(uid) {
  return `eyzora_orders_v2_${uid}`;
}

export function generateOrderId() {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `EYZ-${yy}${mm}${dd}-${rand}`;
}

export function generateTrackingId() {
  const rand = Math.floor(100000 + Math.random() * 899999);
  return `EYZTRK${rand}IN`;
}

export function readLocalUserOrders(uid) {
  if (typeof window === 'undefined' || !uid) return [];
  try {
    const raw = window.localStorage.getItem(localKey(uid));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function writeLocalUserOrders(uid, orders) {
  if (typeof window === 'undefined' || !uid) return;
  try {
    window.localStorage.setItem(localKey(uid), JSON.stringify(orders.slice(0, 20)));
  } catch {
    // ignore storage quota errors
  }
}

export async function saveOrderToStore(order) {
  if (!order?.userId) return { savedToFirestore: false };

  const existingLocal = readLocalUserOrders(order.userId).filter((o) => o.id !== order.id);
  writeLocalUserOrders(order.userId, [order, ...existingLocal]);

  if (!db) return { savedToFirestore: false };

  try {
    await setDoc(doc(db, 'orders', order.id), {
      ...order,
      syncedAtMs: Date.now(),
    });
    return { savedToFirestore: true };
  } catch (err) {
    console.warn('[Eyzora] Firestore orders write fallback to local cache:', err?.code || err?.message);
    return { savedToFirestore: false, error: err?.code || err?.message };
  }
}

export async function fetchRecentUserOrders(uid, maxCount = 5) {
  if (!uid) return [];

  const localOrders = readLocalUserOrders(uid);
  const byId = new Map();
  for (const item of localOrders) {
    if (item?.id) byId.set(item.id, item);
  }

  if (db) {
    try {
      const fetchCap = maxCount > 0 ? Math.max(25, maxCount * 3) : 100;
      const q = query(collection(db, 'orders'), where('userId', '==', uid), limit(fetchCap));
      const snap = await getDocs(q);
      snap.forEach((docSnap) => {
        const data = docSnap.data();
        if (data?.id) {
          byId.set(data.id, data);
        }
      });
    } catch (err) {
      console.warn('[Eyzora] Firestore orders read fallback to local cache:', err?.code || err?.message);
    }
  }

  const merged = Array.from(byId.values()).sort(
    (a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0)
  );
  writeLocalUserOrders(uid, merged);
  return maxCount > 0 ? merged.slice(0, maxCount) : merged;
}

export async function searchUserOrders(uid, searchTerm = '') {
  const allOrders = await fetchRecentUserOrders(uid, 0);
  const q = searchTerm.trim().toLowerCase();
  if (!q) return allOrders;

  return allOrders.filter(
    (o) =>
      o.id?.toLowerCase().includes(q) ||
      o.orderId?.toLowerCase().includes(q) ||
      o.trackingId?.toLowerCase().includes(q) ||
      o.itemsSummary?.toLowerCase().includes(q) ||
      o.customerPhone?.toLowerCase().includes(q)
  );
}

export async function cancelOrderInStore(orderId, uid) {
  if (!orderId || !uid) return;

  const localOrders = readLocalUserOrders(uid).map((o) =>
    o.id === orderId && o.status !== 'Delivered' ? { ...o, status: 'Cancelled' } : o
  );
  writeLocalUserOrders(uid, localOrders);

  if (!db) return;

  try {
    await updateDoc(doc(db, 'orders', orderId), {
      status: 'Cancelled',
      updatedAtMs: Date.now(),
    });
  } catch {
    // local update already persisted
  }
}
