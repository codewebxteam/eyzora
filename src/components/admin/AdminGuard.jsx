'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldAlert, LogOut, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminGuard({ children }) {
  const { user, authLoading, isAdmin, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login?redirect=/admin');
    }
  }, [authLoading, user, router]);

  if (authLoading || !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-[#CFC4B2]">
        {authLoading ? 'Checking admin permissions...' : 'Redirecting to login...'}
      </div>
    );
  }

  const handleSwitchAccount = async () => {
    await logout();
    router.push('/login?redirect=/admin');
  };

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-lg py-14 text-center">
        <div className="rounded-3xl border border-[#FF7F50]/45 bg-[#1F352A] p-8 shadow-2xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E55A2B]/20 text-[#FF7F50]">
            <ShieldAlert size={28} />
          </div>
          <h1 className="mt-4 font-luxury text-2xl font-semibold text-[#F3EADB]">Admin Access Required</h1>
          <p className="mt-2 text-sm text-[#CFC4B2]">
            Signed in as <strong className="text-[#E8C468]">{user.email}</strong> (Role:{' '}
            <span className="uppercase">{user.role}</span>). Only admin accounts can access this panel.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#16261E] px-5 py-2.5 text-xs font-semibold text-[#F3EADB] hover:border-[#D4AF37]"
            >
              <ArrowLeft size={14} /> Return to Storefront
            </Link>
            <button
              type="button"
              onClick={handleSwitchAccount}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#FF7F50]"
            >
              <LogOut size={14} /> Switch Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
