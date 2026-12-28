'use client';

import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile,
  signOut,
} from 'firebase/auth';
import { auth, googleProvider, isFirebaseConfigured, syncUserRoleProfile } from '../lib/firebase';

const AuthContext = createContext(null);

function friendlyAuthError(err) {
  const code = err?.code || '';
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Incorrect email or password. Please check and try again.';
  }
  if (code === 'auth/email-already-in-use') {
    return 'This email is already registered. Please sign in instead.';
  }
  if (code === 'auth/weak-password') {
    return 'Password should be at least 6 characters long.';
  }
  if (code === 'auth/popup-closed-by-user') {
    return 'Google sign-in popup was closed before completing.';
  }
  if (code === 'auth/invalid-email') {
    return 'Please enter a valid email address.';
  }
  if (code === 'auth/too-many-requests') {
    return 'You tried multiple times. Please try again later.';
  }
  return err?.message || 'Authentication failed. Please try again.';
}

async function callRateLimitApi(payload) {
  const res = await fetch('/api/auth/rate-limit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    cache: 'no-store',
  });
  return res.json().catch(() => ({ locked: false, remainingSeconds: 0, attempts: 0 }));
}

function makeLockoutError(seconds, message = 'You tried multiple times. Please try again later.') {
  const err = new Error(message);
  err.locked = true;
  err.remainingSeconds = seconds || 30;
  return err;
}

export function AuthProvider({ children, initialUser = null }) {
  const [user, setUser] = useState(initialUser);
  const [authLoading, setAuthLoading] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const authenticatingRef = useRef(false);

  const establishServerSession = useCallback(async (firebaseUser, preferredName = '') => {
    const clientProfile = await syncUserRoleProfile(firebaseUser, preferredName);
    const idToken = await firebaseUser.getIdToken(true);

    const res = await fetch('/api/auth/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
      cache: 'no-store',
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      if (res.status === 429) {
        throw makeLockoutError(data.remainingSeconds, data.error);
      }
      throw new Error(data.error || 'Could not establish secure session.');
    }

    const verifiedProfile = {
      ...clientProfile,
      ...data.user,
      firestoreSynced: clientProfile.firestoreSynced,
      firestoreError: clientProfile.firestoreError,
    };
    setUser(verifiedProfile);
    setAuthModalOpen(false);
    return verifiedProfile;
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (authenticatingRef.current) return;

      if (!firebaseUser) {
        if (initialUser) {
          await fetch('/api/auth/session', { method: 'DELETE' }).catch(() => {});
        }
        setUser(null);
        return;
      }

      if (!initialUser || initialUser.uid !== firebaseUser.uid) {
        try {
          const verified = await establishServerSession(firebaseUser);
          if (typeof window !== 'undefined' && window.location.pathname === '/login') {
            const params = new URLSearchParams(window.location.search);
            const redir = params.get('redirect') || '';
            const target =
              verified.role === 'admin'
                ? redir || '/admin'
                : redir && !redir.startsWith('/admin')
                  ? redir
                  : '/account';
            window.location.assign(target);
          }
        } catch {
          // Ignore background sync failures
        }
      }
    });

    return () => unsubscribe();
  }, [establishServerSession, initialUser]);

  const signInWithEmail = useCallback(
    async (email, password) => {
      if (!auth) throw new Error('Firebase is not configured. Add your keys to .env.local');

      const preCheck = await callRateLimitApi({ action: 'check', email });
      if (preCheck.locked) {
        throw makeLockoutError(preCheck.remainingSeconds, preCheck.message);
      }

      authenticatingRef.current = true;
      try {
        const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
        return await establishServerSession(cred.user);
      } catch (err) {
        if (err?.locked) throw err;
        const code = err?.code || '';
        const isCredentialFailure =
          code === 'auth/invalid-credential' ||
          code === 'auth/wrong-password' ||
          code === 'auth/user-not-found' ||
          code === 'auth/invalid-email' ||
          code === 'auth/too-many-requests';

        if (isCredentialFailure) {
          const rl = await callRateLimitApi({
            action: 'fail',
            email,
            forceLock: code === 'auth/too-many-requests',
          });
          if (rl.locked) {
            throw makeLockoutError(rl.remainingSeconds, rl.message);
          }
        }
        throw new Error(friendlyAuthError(err));
      } finally {
        authenticatingRef.current = false;
      }
    },
    [establishServerSession]
  );

  const signUpWithEmail = useCallback(
    async (name, email, password) => {
      if (!auth) throw new Error('Firebase is not configured. Add your keys to .env.local');

      const preCheck = await callRateLimitApi({ action: 'check', email });
      if (preCheck.locked) {
        throw makeLockoutError(preCheck.remainingSeconds, preCheck.message);
      }

      authenticatingRef.current = true;
      try {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (name.trim()) {
          await updateProfile(cred.user, { displayName: name.trim() });
        }
        return await establishServerSession(cred.user, name.trim());
      } catch (err) {
        if (err?.locked) throw err;
        throw new Error(friendlyAuthError(err));
      } finally {
        authenticatingRef.current = false;
      }
    },
    [establishServerSession]
  );

  const signInWithGoogle = useCallback(async () => {
    if (!auth || !googleProvider) throw new Error('Firebase is not configured. Add your keys to .env.local');

    const preCheck = await callRateLimitApi({ action: 'check' });
    if (preCheck.locked) {
      throw makeLockoutError(preCheck.remainingSeconds, preCheck.message);
    }

    authenticatingRef.current = true;
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      return await establishServerSession(cred.user);
    } catch (err) {
      if (err?.locked) throw err;
      throw new Error(friendlyAuthError(err));
    } finally {
      authenticatingRef.current = false;
    }
  }, [establishServerSession]);

  const resetPassword = useCallback(async (email) => {
    if (!auth) throw new Error('Firebase is not configured. Add your keys to .env.local');
    const trimmed = (email || '').trim();
    if (!trimmed) throw new Error('Please enter your email address first.');
    try {
      await sendPasswordResetEmail(auth, trimmed);
    } catch (err) {
      throw new Error(friendlyAuthError(err));
    }
  }, []);

  const logout = useCallback(async () => {
    await fetch('/api/auth/session', { method: 'DELETE' }).catch(() => {});
    if (auth) {
      await signOut(auth).catch(() => {});
    }
    setUser(null);
    window.location.assign('/login');
  }, []);

  const value = {
    user,
    authLoading,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === 'admin',
    isFirebaseConfigured,
    authModalOpen,
    setAuthModalOpen,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    resetPassword,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
