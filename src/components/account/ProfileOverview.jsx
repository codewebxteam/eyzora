'use client';

import Link from 'next/link';
import { User, CalendarCheck, LogOut, LogIn, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function ProfileOverview({ ordersCount, rxCount, appointments }) {
  const { user, isAdmin, logout } = useAuth();

  return (
    <div className="rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#233D30] via-[#1C3026] to-[#16261E] p-6 text-[#F3EADB] shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt={user.name}
              className="h-14 w-14 rounded-2xl border border-[#D4AF37]/60 object-cover"
            />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/50 bg-[#2D493B] text-[#E8C468]">
              <User size={24} />
            </div>
          )}
          <div>
            {user ? (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-luxury text-2xl font-semibold text-[#F3EADB]">{user.name}</h2>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      isAdmin ? 'bg-[#E55A2B] text-white' : 'border border-[#D4AF37]/40 bg-[#16261E] text-[#E8C468]'
                    }`}
                  >
                    {user.role}
                  </span>
                </div>
                <p className="text-xs text-[#CFC4B2]">{user.email}</p>
                {user.firestoreError && (
                  <p className="mt-1 rounded-lg border border-[#FF7F50]/40 bg-[#16261E] px-2.5 py-1 text-[11px] text-[#FF7F50]">
                    Firestore sync issue: <span className="font-mono">{user.firestoreError}</span> (Check Firebase Console → Firestore Database &amp; Rules)
                  </p>
                )}
              </>
            ) : (
              <>
                <h2 className="font-luxury text-2xl font-semibold text-[#F3EADB]">Guest Customer</h2>
                <p className="text-xs text-[#CFC4B2]">Sign in with Email or Google to sync your orders &amp; prescriptions</p>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <div className="text-center">
            <p className="font-display text-2xl font-bold text-[#E8C468]">{ordersCount}</p>
            <p className="text-[11px] text-[#CFC4B2]">Orders</p>
          </div>
          <div className="text-center">
            <p className="font-display text-2xl font-bold text-[#FF7F50]">{rxCount}</p>
            <p className="text-[11px] text-[#CFC4B2]">Saved Rx</p>
          </div>
          <div className="text-center">
            <p className="font-display text-2xl font-bold text-[#F3EADB]">{appointments.length}</p>
            <p className="text-[11px] text-[#CFC4B2]">Eye Exams</p>
          </div>

          {user ? (
            <div className="flex items-center gap-2">
              {isAdmin && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B] px-4 py-2 text-xs font-bold text-white hover:bg-[#FF7F50]"
                >
                  <Shield size={13} /> Open Admin
                </Link>
              )}
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#16261E] px-4 py-2 text-xs font-semibold text-[#F3EADB] hover:border-[#FF7F50]"
              >
                <LogOut size={13} /> Sign Out
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#FF7F50]"
            >
              <LogIn size={14} /> Sign In / Sign Up
            </Link>
          )}
        </div>
      </div>

      {appointments.length > 0 && (
        <div className="mt-5 rounded-2xl border border-[#D4AF37]/30 bg-[#16261E]/90 p-4 text-xs text-[#F3EADB]">
          <p className="flex items-center gap-1.5 font-bold text-[#E8C468]">
            <CalendarCheck size={14} className="text-[#FF7F50]" /> Upcoming Eye Exam: {appointments[0].date} at{' '}
            {appointments[0].slot}
          </p>
          <p className="mt-0.5 text-[#CFC4B2]">
            {appointments[0].clinicName} — {appointments[0].examType}
          </p>
        </div>
      )}
    </div>
  );
}
