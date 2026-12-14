'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ExternalLink,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import ssHolidaysLogo from '../../assets/ss-holidays-logo.png';

const ADMIN_NAV = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/enquiries', label: 'Enquiries', icon: Inbox },
  { href: '/admin/gallery', label: 'Gallery Uploads', icon: ImageIcon },
];

export default function AdminShell({ title, subtitle, children }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'include',
        cache: 'no-store',
      });
    } finally {
      window.location.replace('/admin/login');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#091B3A]">
      <header className="sticky top-0 z-40 border-b border-[#E5B85B]/25 bg-[#091B3A] text-white shadow-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="inline-flex items-center gap-2.5">
              <img
                src={ssHolidaysLogo.src}
                alt="SS Holidays"
                className="h-10 w-10 rounded-full object-contain"
              />
              <div className="leading-none">
                <span className="font-display text-lg font-bold text-white">SS Holidays</span>
                <span className="mt-0.5 block text-[10px] font-semibold tracking-[0.18em] text-[#F4CC75] uppercase">
                  Admin Panel
                </span>
              </div>
            </Link>
          </div>

          <nav className="hidden items-center gap-2 md:flex">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#E5B85B] text-[#091B3A] shadow-sm'
                      : 'text-white/85 hover:bg-white/10 hover:text-[#F4CC75]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium text-white/85 transition hover:border-[#E5B85B] hover:text-[#F4CC75]"
            >
              <span>View Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-400/35 bg-red-500/15 px-3.5 py-1.5 text-xs font-semibold text-red-200 transition hover:bg-red-500 hover:text-white disabled:opacity-60"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{loggingOut ? 'Signing out...' : 'Logout'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-lg border border-white/20 p-2 text-white md:hidden"
            aria-label="Toggle admin menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#091B3A] px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1.5">
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-[#E5B85B] text-[#091B3A]' : 'text-white/85 hover:bg-white/10'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2">
                <Link href="/" target="_blank" className="text-xs text-[#F4CC75]">
                  View Public Website →
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg bg-red-500/20 px-3 py-1.5 text-xs font-semibold text-red-200"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="mb-8 border-b border-[#E5B85B]/25 pb-5">
            {title && (
              <h1 className="font-display text-2xl font-bold text-[#091B3A] sm:text-3xl">
                {title}
              </h1>
            )}
            {subtitle && <p className="mt-1 text-sm text-[#4B5870]">{subtitle}</p>}
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
