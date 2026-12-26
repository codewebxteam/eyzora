import { Suspense } from 'react';
import AuthFormCard from '../../../components/auth/AuthFormCard';
import Breadcrumb from '../../../components/common/Breadcrumb';
import { getServerSession } from '../../../lib/dal';
import { redirect } from 'next/navigation';

export default async function LoginPage({ searchParams }) {
  const session = await getServerSession();
  const params = await searchParams;
  const redirectTarget = typeof params?.redirect === 'string' ? params.redirect : '';

  if (session) {
    if (session.role === 'admin') {
      redirect(redirectTarget || '/admin');
    }
    const safeTarget =
      redirectTarget && !redirectTarget.startsWith('/admin') ? redirectTarget : '/account';
    redirect(safeTarget);
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <Breadcrumb items={[{ label: 'Sign In' }]} />

      <div className="mt-6 rounded-3xl border border-[#D4AF37]/40 bg-[#1F352A] p-6 shadow-2xl sm:p-8">
        <div className="mb-5 text-center">
          <p className="font-luxury text-[11px] font-bold tracking-[0.22em] text-[#E8C468] uppercase">
            Eyzora Account
          </p>
          <h1 className="mt-1 font-luxury text-2xl font-semibold text-[#F3EADB]">Sign In or Sign Up</h1>
          <p className="mt-1 text-xs text-[#CFC4B2]">
            One login for customers &amp; admins — access is granted automatically after role verification.
          </p>
        </div>

        <Suspense fallback={null}>
          <AuthFormCard redirectOnSuccess={redirectTarget} />
        </Suspense>
      </div>
    </div>
  );
}
