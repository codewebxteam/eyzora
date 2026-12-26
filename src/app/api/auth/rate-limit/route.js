import { NextResponse } from 'next/server';
import {
  checkLoginRateLimit,
  triggerLockIfExceeded,
  recordFailedLoginAttempt,
  resetLoginRateLimit,
  RATE_LIMIT_COOKIE_NAME,
  encodeRateLimitCookie,
  LOCKOUT_SECONDS,
} from '../../../../lib/loginRateLimit';

const LOCK_MESSAGE = 'You tried multiple times. Please try again later.';

function withRateCookie(res, state) {
  res.cookies.set(RATE_LIMIT_COOKIE_NAME, encodeRateLimitCookie(state), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 600,
  });
  return res;
}

export async function GET(request) {
  const status = checkLoginRateLimit(request);
  return NextResponse.json({
    locked: status.locked,
    remainingSeconds: status.remainingSeconds,
    attempts: status.attempts,
    message: status.locked ? LOCK_MESSAGE : '',
  });
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const action = body?.action || 'check';
  const email = body?.email || '';
  const forceLock = Boolean(body?.forceLock);

  if (action === 'reset') {
    const clean = resetLoginRateLimit(request, email);
    return withRateCookie(
      NextResponse.json({ locked: false, remainingSeconds: 0, attempts: 0, message: '' }),
      clean
    );
  }

  if (action === 'fail') {
    const result = forceLock
      ? {
          locked: true,
          remainingSeconds: LOCKOUT_SECONDS,
          attempts: 6,
          state: { attempts: 6, lockedUntil: Date.now() + LOCKOUT_SECONDS * 1000, updatedAt: Date.now() },
        }
      : recordFailedLoginAttempt(request, email);

    return withRateCookie(
      NextResponse.json(
        {
          locked: result.locked,
          remainingSeconds: result.remainingSeconds,
          attempts: result.attempts,
          message: result.locked ? LOCK_MESSAGE : '',
        },
        { status: result.locked ? 429 : 200 }
      ),
      result.state
    );
  }

  // Default: 'check' before submitting credentials
  const check = triggerLockIfExceeded(request, email);
  return withRateCookie(
    NextResponse.json(
      {
        locked: check.locked,
        remainingSeconds: check.remainingSeconds,
        attempts: check.attempts,
        message: check.locked ? LOCK_MESSAGE : '',
      },
      { status: check.locked ? 429 : 200 }
    ),
    check.state
  );
}
