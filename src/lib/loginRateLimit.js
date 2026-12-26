import crypto from 'crypto';

export const RATE_LIMIT_COOKIE_NAME = 'eyzora_rl';
export const MAX_FAILED_ATTEMPTS = 5;
export const LOCKOUT_SECONDS = 30;
const WINDOW_MS = 10 * 60 * 1000;

// In-memory store keyed by IP and IP+email (survives refreshes; paired with signed cookie)
const attemptStore = globalThis.__eyzoraLoginRateLimit || new Map();
if (!globalThis.__eyzoraLoginRateLimit) {
  globalThis.__eyzoraLoginRateLimit = attemptStore;
}

function getSecret() {
  return (
    process.env.SESSION_SECRET ||
    process.env.IMAGEKIT_PRIVATE_KEY ||
    'eyzora-dev-fallback-secret-change-me'
  );
}

function sign(val) {
  return crypto.createHmac('sha256', getSecret()).update(val).digest('base64url');
}

export function getClientIp(req) {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return 'local';
}

function getKeys(req, email = '') {
  const ip = getClientIp(req);
  const normEmail = String(email || '').trim().toLowerCase();
  return normEmail ? [`ip:${ip}`, `email:${normEmail}`] : [`ip:${ip}`];
}

function readCookieState(req) {
  try {
    const raw = req.cookies.get(RATE_LIMIT_COOKIE_NAME)?.value;
    if (!raw) return null;
    const [encoded, sig] = raw.split('.');
    if (!encoded || !sig) return null;
    const expected = sign(encoded);
    if (sig.length !== expected.length) return null;
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
    return JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

export function encodeRateLimitCookie(state) {
  const encoded = Buffer.from(JSON.stringify(state), 'utf8').toString('base64url');
  return `${encoded}.${sign(encoded)}`;
}

function normalizeEntry(entry, now) {
  if (!entry) return { attempts: 0, lockedUntil: 0, updatedAt: now };
  if (entry.lockedUntil && now >= entry.lockedUntil) {
    // Lockout expired -> reset cleanly
    return { attempts: 0, lockedUntil: 0, updatedAt: now };
  }
  if (!entry.lockedUntil && now - (entry.updatedAt || 0) > WINDOW_MS) {
    return { attempts: 0, lockedUntil: 0, updatedAt: now };
  }
  return entry;
}

function mergeBestState(req, email, now) {
  const keys = getKeys(req, email);
  let best = normalizeEntry(readCookieState(req), now);

  for (const key of keys) {
    const mem = normalizeEntry(attemptStore.get(key), now);
    if (mem.lockedUntil > best.lockedUntil) best.lockedUntil = mem.lockedUntil;
    if (mem.attempts > best.attempts) best.attempts = mem.attempts;
  }
  return best;
}

function saveState(req, email, state) {
  for (const key of getKeys(req, email)) {
    attemptStore.set(key, state);
  }
}

export function checkLoginRateLimit(req, email = '') {
  const now = Date.now();
  const state = mergeBestState(req, email, now);

  if (state.lockedUntil > now) {
    const remainingSeconds = Math.max(1, Math.ceil((state.lockedUntil - now) / 1000));
    return {
      locked: true,
      remainingSeconds,
      attempts: state.attempts,
      state,
    };
  }

  return {
    locked: false,
    remainingSeconds: 0,
    attempts: state.attempts,
    state,
  };
}

/**
 * Allows up to 5 failed attempts; when someone tries more than 5 times (on the 6th attempt check
 * or >5 failures), triggers a strict 30-second server + cookie lockout.
 */
export function triggerLockIfExceeded(req, email = '') {
  const now = Date.now();
  const current = mergeBestState(req, email, now);

  if (current.lockedUntil > now) {
    const remainingSeconds = Math.max(1, Math.ceil((current.lockedUntil - now) / 1000));
    return { locked: true, remainingSeconds, attempts: current.attempts, state: current };
  }

  if (current.attempts >= MAX_FAILED_ATTEMPTS) {
    const lockedState = {
      attempts: current.attempts + 1,
      lockedUntil: now + LOCKOUT_SECONDS * 1000,
      updatedAt: now,
    };
    saveState(req, email, lockedState);
    return {
      locked: true,
      remainingSeconds: LOCKOUT_SECONDS,
      attempts: lockedState.attempts,
      state: lockedState,
    };
  }

  return { locked: false, remainingSeconds: 0, attempts: current.attempts, state: current };
}

export function recordFailedLoginAttempt(req, email = '') {
  const now = Date.now();
  const current = mergeBestState(req, email, now);

  if (current.lockedUntil > now) {
    const remainingSeconds = Math.max(1, Math.ceil((current.lockedUntil - now) / 1000));
    return { locked: true, remainingSeconds, attempts: current.attempts, state: current };
  }

  const nextAttempts = current.attempts + 1;
  const shouldLock = nextAttempts > MAX_FAILED_ATTEMPTS;
  const nextState = {
    attempts: nextAttempts,
    lockedUntil: shouldLock ? now + LOCKOUT_SECONDS * 1000 : 0,
    updatedAt: now,
  };

  saveState(req, email, nextState);
  return {
    locked: shouldLock,
    remainingSeconds: shouldLock ? LOCKOUT_SECONDS : 0,
    attempts: nextAttempts,
    state: nextState,
  };
}

export function resetLoginRateLimit(req, email = '') {
  const clean = { attempts: 0, lockedUntil: 0, updatedAt: Date.now() };
  for (const key of getKeys(req, email)) {
    attemptStore.delete(key);
  }
  return clean;
}
