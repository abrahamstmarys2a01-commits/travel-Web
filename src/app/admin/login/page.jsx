'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AlertCircle, ArrowLeft, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import ssHolidaysLogo from '../../../assets/ss-holidays-logo.png';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        cache: 'no-store',
        body: JSON.stringify({ email: email.trim(), password: password.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Invalid credentials.');
        setLoading(false);
        return;
      }
      window.location.replace('/admin');
    } catch {
      setError('Unable to reach server. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#061329] via-[#091B3A] to-[#0F2952] px-4 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#E5B85B]/35 bg-white shadow-2xl">
        <div className="bg-[#091B3A] px-8 py-7 text-center text-white">
          <img
            src={ssHolidaysLogo.src}
            alt="SS Holidays"
            className="mx-auto h-16 w-16 rounded-full object-contain shadow-md"
          />
          <h1 className="font-display mt-3 text-2xl font-bold text-[#F4CC75]">
            SS Holidays Admin
          </h1>
          <p className="mt-1 text-xs text-white/75">
            Sign in to manage customer enquiries &amp; gallery photos
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-7 sm:p-8">
          {error && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-xs font-bold tracking-wider text-[#091B3A] uppercase">
              Admin Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B768B]" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sstravels3636@gmail.com"
                className="w-full rounded-xl border border-[#091B3A]/20 bg-[#FAF6EE]/60 py-3 pr-4 pl-10 text-sm text-[#091B3A] focus:border-[#C8993B] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-bold tracking-wider text-[#091B3A] uppercase">
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B768B]" />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-xl border border-[#091B3A]/20 bg-[#FAF6EE]/60 py-3 pr-11 pl-10 text-sm text-[#091B3A] focus:border-[#C8993B] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                title={showPassword ? 'Hide password' : 'Show password'}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 right-2.5 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#091B3A]/70 transition hover:bg-[#FAF6EE] hover:text-[#091B3A]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-gradient-to-r from-[#091B3A] to-[#133163] py-3.5 text-sm font-semibold text-[#F4CC75] shadow-md transition hover:brightness-110 disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In to Dashboard'}
          </button>

          <div className="pt-2 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5870] transition hover:text-[#091B3A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to SS Holidays Website</span>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
