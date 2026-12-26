'use client';

import { Suspense, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAuth } from '../../../context/AuthContext';
import AuthFormCard from '../../../components/auth/AuthFormCard';
import Breadcrumb from '../../../components/common/Breadcrumb';

function LoginContent() {
  const { user, authLoading } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();
  const redirect = searchParams.get('redirect') || '';

  useEffect(() => {
    if (!authLoading && user) {
      if (user.role === 'admin') {
        router.replace(redirect || '/admin');
      } else {
        const target = redirect && !redirect.startsWith('/admin') ? redirect : '/account';
        router.replace(target);
      }
    }
  }, [authLoading, user, redirect, router]);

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
            One login for customers &amp; admins — access is granted automatically based on your account role.
          </p>
        </div>

        <AuthFormCard redirectOnSuccess={redirect} />
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-md px-4 py-16 text-center text-sm text-[#CFC4B2]">Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}
