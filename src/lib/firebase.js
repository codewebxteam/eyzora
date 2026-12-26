import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId && firebaseConfig.appId
);

let app = null;
let auth = null;
let db = null;
let googleProvider = null;
let analytics = null;

if (isFirebaseConfigured) {
  app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  googleProvider = new GoogleAuthProvider();
  googleProvider.setCustomParameters({ prompt: 'select_account' });

  if (typeof window !== 'undefined' && firebaseConfig.measurementId) {
    isSupported()
      .then((supported) => {
        if (supported && app) {
          analytics = getAnalytics(app);
        }
      })
      .catch(() => {});
  }
}

export function isAllowlistedAdmin(email) {
  if (!email) return false;
  const raw = process.env.NEXT_PUBLIC_ADMIN_EMAILS || '';
  const list = raw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return list.includes(email.toLowerCase());
}

/**
 * Resolves role ('admin' | 'user') from Firestore `users/{uid}` and admin email allowlist.
 * Automatically creates the user profile document on first login/signup.
 */
export async function syncUserRoleProfile(firebaseUser, preferredName = '') {
  if (!firebaseUser) return null;

  const fallbackRole = isAllowlistedAdmin(firebaseUser.email) ? 'admin' : 'user';
  const baseProfile = {
    uid: firebaseUser.uid,
    name: preferredName || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Eyzora Member',
    email: firebaseUser.email || '',
    photoURL: firebaseUser.photoURL || '',
    role: fallbackRole,
    firestoreSynced: false,
    firestoreError: '',
  };

  if (!db) {
    return { ...baseProfile, firestoreError: 'Firestore client not initialized (check .env.local).' };
  }

  try {
    const userRef = doc(db, 'users', firebaseUser.uid);
    const snap = await getDoc(userRef);

    if (snap.exists()) {
      const data = snap.data();
      const role = data.role === 'admin' || isAllowlistedAdmin(firebaseUser.email) ? 'admin' : 'user';
      const resolvedName = preferredName || data.name || baseProfile.name;

      if (preferredName && data.name !== preferredName) {
        await setDoc(userRef, { name: preferredName, updatedAt: serverTimestamp() }, { merge: true });
      }

      return {
        ...baseProfile,
        name: resolvedName,
        role,
        firestoreSynced: true,
        firestoreError: '',
      };
    }

    await setDoc(
      userRef,
      {
        uid: baseProfile.uid,
        name: baseProfile.name,
        email: baseProfile.email,
        photoURL: baseProfile.photoURL,
        role: fallbackRole,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );

    return {
      ...baseProfile,
      firestoreSynced: true,
      firestoreError: '',
    };
  } catch (err) {
    const errMsg = err?.code || err?.message || 'Firestore write failed';
    console.error('[Eyzora] Firestore users/{uid} sync failed:', errMsg, err);
    return {
      ...baseProfile,
      firestoreSynced: false,
      firestoreError: errMsg,
    };
  }
}

export { app, auth, db, googleProvider, analytics };
