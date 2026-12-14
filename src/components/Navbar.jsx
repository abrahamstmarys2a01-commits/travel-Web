'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Send, X } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import ssHolidaysLogo from '../assets/ss-holidays-logo.png';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export function BrandLogo({ compact = false }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3 focus:outline-none">
      <img
        src={ssHolidaysLogo.src}
        alt="SS Holidays — Exploring the World"
        className="h-12 w-12 shrink-0 rounded-full object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-105 sm:h-13 sm:w-13"
      />
      <div className="flex flex-col leading-none">
        <span className="font-display text-xl font-bold tracking-wide text-white sm:text-2xl">
          {COMPANY_CONFIG.brandName}
        </span>
        {!compact && (
          <span className="mt-1 text-[10px] font-semibold tracking-[0.18em] text-[#F4CC75] uppercase">
            {COMPANY_CONFIG.brandSubname}
          </span>
        )}
      </div>
    </Link>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5B85B]/20 bg-[#091B3A]/95 shadow-lg backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                href={item.to}
                className={`relative py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive ? 'text-[#F4CC75]' : 'text-white/90 hover:text-[#F4CC75]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-[#E5B85B] transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E5B85B] to-[#F4CC75] px-5 py-2.5 text-sm font-semibold text-[#091B3A] shadow-md shadow-black/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:brightness-105"
          >
            <Send className="h-4 w-4 fill-[#091B3A]" />
            <span>Plan Your Trip</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-lg border border-[#E5B85B]/30 p-2 text-white transition hover:bg-white/10 md:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#091B3A] px-4 pt-3 pb-6 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => {
              const isActive = item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  href={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-4 py-3 text-base font-medium transition ${
                    isActive
                      ? 'bg-white/10 text-[#F4CC75]'
                      : 'text-white/90 hover:bg-white/5 hover:text-[#F4CC75]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E5B85B] to-[#F4CC75] px-5 py-3 text-sm font-semibold text-[#091B3A] shadow-md"
            >
              <Send className="h-4 w-4 fill-[#091B3A]" />
              <span>Plan Your Trip</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
