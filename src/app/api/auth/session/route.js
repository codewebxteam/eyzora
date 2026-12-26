import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import {
  createSessionToken,
  verifySessionToken,
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
} from '../../../../lib/session';
import { verifyFirebaseIdToken, resolveServerUserRole } from '../../../../lib/firebaseServer';
import {
  checkLoginRateLimit,
  resetLoginRateLimit,
  RATE_LIMIT_COOKIE_NAME,
  encodeRateLimitCookie,
} from '../../../../lib/loginRateLimit';

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const user = verifySessionToken(token);
  return NextResponse.json({ user: user || null });
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const idToken = body?.idToken;

    const rateState = checkLoginRateLimit(request);
    if (rateState.locked) {
      return NextResponse.json(
        {
          error: 'You tried multiple times. Please try again later.',
          locked: true,
          remainingSeconds: rateState.remainingSeconds,
        },
        { status: 429 }
      );
    }

    const verifiedTokenUser = await verifyFirebaseIdToken(idToken);
    const resolvedUser = await resolveServerUserRole(verifiedTokenUser, idToken);
    const sessionToken = createSessionToken(resolvedUser);

    const cleanRl = resetLoginRateLimit(request, resolvedUser.email);

    const response = NextResponse.json({
      user: {
        uid: resolvedUser.uid,
        email: resolvedUser.email,
        name: resolvedUser.name,
        photoURL: resolvedUser.photoURL,
        role: resolvedUser.role,
        firestoreSynced: true,
      },
    });

    response.cookies.set(SESSION_COOKIE_NAME, sessionToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: SESSION_MAX_AGE_SECONDS,
    });

    response.cookies.set(RATE_LIMIT_COOKIE_NAME, encodeRateLimitCookie(cleanRl), {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 600,
    });

    return response;
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || 'Unauthorized session request.' },
      { status: 401 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
  return response;
}
