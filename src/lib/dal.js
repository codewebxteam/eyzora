import 'server-only';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE_NAME, verifySessionToken } from './session';

export async function getServerSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function requireUserSession(redirectTo = '/account') {
  const session = await getServerSession();
  if (!session) {
    redirect(`/login?redirect=${encodeURIComponent(redirectTo)}`);
  }
  return session;
}

export async function requireAdminSession() {
  const session = await getServerSession();
  if (!session) {
    redirect('/login?redirect=/admin');
  }
  if (session.role !== 'admin') {
    redirect('/account');
  }
  return session;
}
