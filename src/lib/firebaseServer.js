import crypto from 'crypto';
import { isAllowlistedAdmin } from './firebase';

const GOOGLE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

let cachedCerts = null;
let certsExpiresAt = 0;

async function getFirebasePublicCerts() {
  if (cachedCerts && Date.now() < certsExpiresAt) {
    return cachedCerts;
  }

  const res = await fetch(GOOGLE_CERTS_URL, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Unable to fetch Firebase public keys for token verification.');
  }

  const cacheControl = res.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const maxAgeMs = maxAgeMatch ? Number(maxAgeMatch[1]) * 1000 : 3600 * 1000;

  cachedCerts = await res.json();
  certsExpiresAt = Date.now() + maxAgeMs;
  return cachedCerts;
}

/**
 * Cryptographically verifies a Firebase Auth ID token using Google's official x509 public certs.
 */
export async function verifyFirebaseIdToken(idToken) {
  if (!idToken || typeof idToken !== 'string') {
    throw new Error('Missing authentication token.');
  }

  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!projectId) {
    throw new Error('Firebase project ID is not configured.');
  }

  const parts = idToken.split('.');
  if (parts.length !== 3) {
    throw new Error('Malformed Firebase ID token.');
  }

  const [headerB64, payloadB64, signatureB64] = parts;
  const header = JSON.parse(Buffer.from(headerB64, 'base64url').toString('utf8'));
  const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));

  if (header.alg !== 'RS256' || !header.kid) {
    throw new Error('Unsupported token algorithm.');
  }

  const certs = await getFirebasePublicCerts();
  const certPem = certs[header.kid];
  if (!certPem) {
    throw new Error('Unknown Firebase signing key.');
  }

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();

  const signatureValid = verifier.verify(certPem, Buffer.from(signatureB64, 'base64url'));
  if (!signatureValid) {
    throw new Error('Invalid Firebase ID token signature.');
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (payload.aud !== projectId) {
    throw new Error('Invalid token audience.');
  }
  if (payload.iss !== `https://securetoken.google.com/${projectId}`) {
    throw new Error('Invalid token issuer.');
  }
  if (!payload.sub || typeof payload.sub !== 'string') {
    throw new Error('Missing subject in token.');
  }
  if (!payload.exp || payload.exp <= nowSec) {
    throw new Error('Authentication token expired.');
  }
  if (payload.iat && payload.iat > nowSec + 300) {
    throw new Error('Invalid token issued-at timestamp.');
  }

  return {
    uid: payload.sub,
    email: payload.email || '',
    name: payload.name || payload.email?.split('@')[0] || 'Eyzora Member',
    photoURL: payload.picture || '',
  };
}

/**
 * Fetches verified user role directly from Firestore `users/{uid}` using the user's own ID token
 * so client role tampering is impossible.
 */
export async function resolveServerUserRole(verifiedTokenUser, idToken) {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const allowlistedAdmin = isAllowlistedAdmin(verifiedTokenUser.email);

  let firestoreRole = 'user';
  let firestoreName = verifiedTokenUser.name;

  if (projectId && verifiedTokenUser.uid) {
    try {
      const firestoreUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/users/${encodeURIComponent(
        verifiedTokenUser.uid
      )}`;
      const res = await fetch(firestoreUrl, {
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
        cache: 'no-store',
      });

      if (res.ok) {
        const docData = await res.json();
        const roleField = docData?.fields?.role?.stringValue;
        const nameField = docData?.fields?.name?.stringValue;
        if (roleField === 'admin') firestoreRole = 'admin';
        if (nameField) firestoreName = nameField;
      }
    } catch {
      // Fallback to allowlist only if Firestore REST call fails
    }
  }

  return {
    uid: verifiedTokenUser.uid,
    email: verifiedTokenUser.email,
    name: firestoreName,
    photoURL: verifiedTokenUser.photoURL,
    role: firestoreRole === 'admin' || allowlistedAdmin ? 'admin' : 'user',
  };
}
