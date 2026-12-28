'use client';

import { useState, useEffect } from 'react';
import { Mail, Lock, User, Eye, EyeOff, AlertCircle, Clock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';

export default function AuthFormCard({ redirectOnSuccess = '', onSuccessClose }) {
  const { signInWithEmail, signUpWithEmail, signInWithGoogle, resetPassword, isFirebaseConfigured } = useAuth();
  const { showToast } = useStore();

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [lockoutSeconds, setLockoutSeconds] = useState(0);

  useEffect(() => {
    let active = true;
    fetch('/api/auth/rate-limit', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.locked && data.remainingSeconds > 0) {
          setLockoutSeconds(data.remainingSeconds);
          setError(data.message || 'You tried multiple times. Please try again later.');
        }
      })
      .catch(() => {});
    const handleResetPassword = async () => {
    setError('');
    setNotice('');
    setSubmitting(true);
    try {
      await resetPassword(email);
      setNotice(`Password reset link sent to ${email.trim()}. Check Inbox/Spam to set your password.`);
    } catch (err) {
      setError(err?.message || 'Could not send reset email.');
    } finally {
      setSubmitting(false);
    }
  };

  return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (lockoutSeconds <= 0) return undefined;
    const timer = setInterval(() => {
      setLockoutSeconds((prev) => {
        if (prev <= 1) {
          setError('');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    const handleResetPassword = async () => {
    setError('');
    setNotice('');
    setSubmitting(true);
    try {
      await resetPassword(email);
      setNotice(`Password reset link sent to ${email.trim()}. Check Inbox/Spam to set your password.`);
    } catch (err) {
      setError(err?.message || 'Could not send reset email.');
    } finally {
      setSubmitting(false);
    }
  };

  return () => clearInterval(timer);
  }, [lockoutSeconds]);

  const handleAfterLogin = (profile) => {
    showToast(`Welcome, ${profile.name} (${profile.role})`);
    if (onSuccessClose) onSuccessClose();

    const safeTarget =
      profile.role === 'admin'
        ? redirectOnSuccess || '/admin'
        : redirectOnSuccess && !redirectOnSuccess.startsWith('/admin')
          ? redirectOnSuccess
          : '/account';

    window.location.assign(safeTarget);
  };

  const handleAuthError = (err, fallbackMsg) => {
    if (err?.locked) {
      setLockoutSeconds(err.remainingSeconds || 30);
      setError(err.message || 'You tried multiple times. Please try again later.');
      return;
    }
    setError(err?.message || fallbackMsg);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (lockoutSeconds > 0) return;

    setError('');
    setSubmitting(true);
    try {
      const profile =
        mode === 'login'
          ? await signInWithEmail(email, password)
          : await signUpWithEmail(name, email, password);
      handleAfterLogin(profile);
    } catch (err) {
      handleAuthError(err, 'Authentication failed');
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    if (lockoutSeconds > 0) return;

    setError('');
    setSubmitting(true);
    try {
      const profile = await signInWithGoogle();
      handleAfterLogin(profile);
    } catch (err) {
      handleAuthError(err, 'Google sign-in failed');
      setSubmitting(false);
    }
  };

  const handleResetPassword = async () => {
    setError('');
    setNotice('');
    setSubmitting(true);
    try {
      await resetPassword(email);
      setNotice(`Password reset link sent to ${email.trim()}. Check Inbox/Spam to set your password.`);
    } catch (err) {
      setError(err?.message || 'Could not send reset email.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      {/* Simple Mode Switcher */}
      <div className="grid grid-cols-2 rounded-full border border-[#355545] bg-[#16261E] p-1">
        <button
          type="button"
          onClick={() => {
            setMode('login');
            setError('');
          }}
          className={`rounded-full py-2 text-xs font-bold transition ${
            mode === 'login' ? 'bg-[#F3EADB] text-[#16261E]' : 'text-[#CFC4B2] hover:text-white'
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('signup');
            setError('');
          }}
          className={`rounded-full py-2 text-xs font-bold transition ${
            mode === 'signup' ? 'bg-[#F3EADB] text-[#16261E]' : 'text-[#CFC4B2] hover:text-white'
          }`}
        >
          Sign Up
        </button>
      </div>

      {!isFirebaseConfigured && (
        <div className="mt-4 flex items-start gap-2 rounded-2xl border border-[#D4AF37]/50 bg-[#16261E] p-3 text-xs text-[#E8C468]">
          <AlertCircle size={15} className="mt-0.5 shrink-0 text-[#FF7F50]" />
          <span>
            Firebase config missing: add your keys to <code className="font-mono text-white">.env.local</code> (see{' '}
            <code className="font-mono text-white">.env.local.example</code>).
          </span>
        </div>
      )}

      {lockoutSeconds > 0 ? (
        <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#FF7F50]/55 bg-[#2A1B16] px-3.5 py-2.5 text-xs text-[#FFD2C2]">
          <Clock size={14} className="shrink-0 text-[#FF7F50]" />
          <span>
            You tried multiple times. Please try again later.{' '}
            <strong className="font-mono text-white">({lockoutSeconds}s)</strong>
          </span>
        </div>
      ) : (
        <>
          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-red-400/40 bg-red-950/50 px-3.5 py-2.5 text-xs text-red-200">
              <AlertCircle size={14} className="shrink-0 text-red-400" />
              <span>{error}</span>
            </div>
          )}
          {notice && (
            <div className="mt-4 rounded-2xl border border-[#D4AF37]/50 bg-[#16261E] px-3.5 py-2.5 text-xs text-[#E8C468]">
              {notice}
            </div>
          )}
        </>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
        {mode === 'signup' && (
          <div>
            <label className="block text-xs font-semibold text-[#F3EADB]">Full Name</label>
            <div className="relative mt-1">
              <User size={15} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-[#E8C468]" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Rohan Malhotra"
                className="w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] py-2.5 pr-4 pl-10 text-sm text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-[#F3EADB]">Email Address</label>
          <div className="relative mt-1">
            <Mail size={15} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-[#E8C468]" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] py-2.5 pr-4 pl-10 text-sm text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="block text-xs font-semibold text-[#F3EADB]">Password</label>
            {mode === 'login' && (
              <button
                type="button"
                onClick={handleResetPassword}
                disabled={submitting || lockoutSeconds > 0}
                className="text-[11px] font-semibold text-[#E8C468] hover:text-[#FF7F50]"
              >
                Forgot Password?
              </button>
            )}
          </div>
          <div className="relative mt-1">
            <Lock size={15} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-[#E8C468]" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-[#3B5C4B] bg-[#16261E] py-2.5 pr-10 pl-10 text-sm text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((p) => !p)}
              aria-label="Toggle password visibility"
              className="absolute top-1/2 right-3 -translate-y-1/2 text-[#CFC4B2] hover:text-white"
            >
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting || lockoutSeconds > 0}
          className="w-full rounded-full bg-[#E55A2B] py-3 text-xs font-bold text-white shadow-md shadow-[#E55A2B]/30 transition hover:bg-[#FF7F50] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {lockoutSeconds > 0
            ? `Try again in ${lockoutSeconds}s`
            : submitting
              ? 'Verifying role...'
              : mode === 'login'
                ? 'Sign In'
                : 'Create Account'}
        </button>
      </form>

      <div className="my-4 flex items-center gap-3">
        <span className="h-[1px] flex-1 bg-[#355545]" />
        <span className="text-[11px] font-medium text-[#9BB0A3] uppercase">or</span>
        <span className="h-[1px] flex-1 bg-[#355545]" />
      </div>

      {/* Google Sign-In */}
      <button
        type="button"
        disabled={submitting || lockoutSeconds > 0}
        onClick={handleGoogle}
        className="flex w-full items-center justify-center gap-2.5 rounded-full border border-[#D4AF37]/45 bg-[#F3EADB] py-2.5 text-xs font-bold text-[#16261E] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
          />
        </svg>
        Continue with Google
      </button>
    </div>
  );
}
