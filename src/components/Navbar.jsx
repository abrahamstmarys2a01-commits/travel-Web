import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Send, X } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export function BrandLogo({ compact = false }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5 focus:outline-none">
      <div className="relative flex h-10 w-10 items-center justify-center">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 transition-transform duration-300 group-hover:scale-105"
          aria-hidden="true"
        >
          <path
            d="M8 31C12.5 36.5 22 39 33 34.5C38.5 32.2 42 28 43 24"
            stroke="#E5B85B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M11 24C14 15.5 23 11 32 13.5"
            stroke="#F4CC75"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="3 3"
          />
          <path
            d="M36.5 11.5L23.5 18.2L17.5 15.6L14.5 17.2L19.8 21.8L15.8 27L12 26.2L10.2 28L15.4 30.8L18.2 35.8L20 34L19.2 30.2L24.4 26.2L29 31.5L30.6 28.5L28 22.5L36.5 11.5Z"
            fill="#F4CC75"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-xl font-bold tracking-wide text-white sm:text-2xl">
          {COMPANY_CONFIG.brandName}
        </span>
        {!compact && (
          <span className="mt-0.5 text-center text-[11px] font-medium tracking-[0.22em] text-[#E5B85B] uppercase">
            {COMPANY_CONFIG.brandSubname}
          </span>
        )}
      </div>
    </Link>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5B85B]/20 bg-[#091B3A]/95 shadow-lg backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive ? 'text-[#F4CC75]' : 'text-white/90 hover:text-[#F4CC75]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    className={`absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-[#E5B85B] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            to="/contact"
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
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 text-base font-medium transition ${
                    isActive
                      ? 'bg-white/10 text-[#F4CC75]'
                      : 'text-white/90 hover:bg-white/5 hover:text-[#F4CC75]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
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
