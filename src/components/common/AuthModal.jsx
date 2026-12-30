'use client';

import { X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import AuthFormCard from '../auth/AuthFormCard';

export default function AuthModal() {
  const { authModalOpen, setAuthModalOpen } = useAuth();

  if (!authModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#16261E]/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-[#1F352A] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#355545] bg-[#16261E] px-6 py-4">
          <img src="/logo-eyzora.png?v=3" alt="Eyzora International" className="h-8 w-auto object-contain" />
          <button
            type="button"
            onClick={() => setAuthModalOpen(false)}
            aria-label="Close login modal"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#355545] text-[#F3EADB] hover:border-[#FF7F50]"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          <h2 className="font-luxury text-xl font-semibold text-[#F3EADB]">Welcome to Eyzora</h2>
          <p className="mt-1 mb-5 text-xs text-[#CFC4B2]">Sign in or create an account with Email or Google.</p>
          <AuthFormCard onSuccessClose={() => setAuthModalOpen(false)} />
        </div>
      </div>
    </div>
  );
}
