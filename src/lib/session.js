import crypto from 'crypto';

export const SESSION_COOKIE_NAME = 'eyzora_session';
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24; // 24 hours

function getSessionSecret() {
  return (
    process.env.SESSION_SECRET ||
    process.env.IMAGEKIT_PRIVATE_KEY ||
    'eyzora-dev-fallback-secret-change-me'
  );
}

function toBase64Url(str) {
  return Buffer.from(str, 'utf8').toString('base64url');
}

function fromBase64Url(str) {
  return Buffer.from(str, 'base64url').toString('utf8');
}

function signData(encodedPayload) {
  return crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
}

export function createSessionToken(user) {
  const payload = {
    uid: String(user.uid || ''),
    email: String(user.email || ''),
    name: String(user.name || 'Eyzora Member'),
    photoURL: String(user.photoURL || ''),
    role: user.role === 'admin' ? 'admin' : 'user',
    iat: Date.now(),
    exp: Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
  };

  const encoded = toBase64Url(JSON.stringify(payload));
  const signature = signData(encoded);
  return `${encoded}.${signature}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) return null;

  const expectedSig = signData(encoded);
  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');

  if (providedBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) return null;

  try {
    const payload = JSON.parse(fromBase64Url(encoded));
    if (!payload?.uid || !payload?.exp || Date.now() > payload.exp) {
      return null;
    }
    if (payload.role !== 'admin' && payload.role !== 'user') {
      return null;
    }
    return {
      uid: payload.uid,
      email: payload.email || '',
      name: payload.name || 'Eyzora Member',
      photoURL: payload.photoURL || '',
      role: payload.role,
      firestoreSynced: true,
    };
  } catch {
    return null;
  }
}
