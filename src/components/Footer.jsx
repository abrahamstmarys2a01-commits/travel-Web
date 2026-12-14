import Link from 'next/link';
import { Clock, Instagram, Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { COMPANY_CONFIG, buildWhatsAppUrl } from '../config/company';
import { BrandLogo } from './Navbar';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5B85B]/25 bg-[#061329] text-white/85">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-2.5">
            <BrandLogo />
            <p className="text-xs leading-relaxed text-white/70">
              {COMPANY_CONFIG.subTagline} Local, Domestic &amp; International tours, Passport &amp;
              Visa assistance, Cabs, and Train bookings since {COMPANY_CONFIG.establishedYear}.
            </p>
            <a
              href={buildWhatsAppUrl(
                'Hello SS Holidays! I would like to enquire about upcoming tour packages and travel services.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E5B85B]/40 bg-[#091B3A] px-3.5 py-1.5 text-xs font-semibold text-[#F4CC75] transition hover:border-[#F4CC75] hover:bg-[#E5B85B] hover:text-[#091B3A]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp Travel Desk</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-base font-semibold text-[#F4CC75]">Quick Links</h3>
            <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Tour Services', to: '/services' },
                { label: 'Photo Gallery', to: '/gallery' },
                { label: 'Contact & Enquiry', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    href={link.to}
                    className="inline-flex items-center text-white/75 transition hover:translate-x-1 hover:text-[#F4CC75]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tour Categories */}
          <div>
            <h3 className="font-display text-base font-semibold text-[#F4CC75]">Tour Categories</h3>
            <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm">
              {[
                { label: 'Local Tours (Ooty, Kodaikanal)', category: 'Local Tour', dest: 'Ooty' },
                {
                  label: 'Domestic Tours (Kerala, Kashmir)',
                  category: 'Domestic Tour',
                  dest: 'Kerala',
                },
                {
                  label: 'International Tours (Dubai, Singapore)',
                  category: 'International Tour',
                  dest: 'Dubai',
                },
                {
                  label: 'Customized Honeymoon & Family Trips',
                  category: 'Customized Tour',
                  dest: 'Honeymoon Specials',
                },
              ].map((item) => (
                <li key={item.category}>
                  <Link
                    href={`/contact?category=${encodeURIComponent(item.category)}&destination=${encodeURIComponent(item.dest)}`}
                    className="inline-flex items-center text-white/75 transition hover:translate-x-1 hover:text-[#F4CC75]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-base font-semibold text-[#F4CC75]">Reach Us</h3>
            <ul className="mt-2.5 space-y-2 text-xs text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E5B85B]" />
                <span className="leading-snug">
                  {COMPANY_CONFIG.officeAddress.line1}
                  <br />
                  {COMPANY_CONFIG.officeAddress.line2}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E5B85B]" />
                <div className="flex flex-wrap gap-x-2.5 gap-y-0.5">
                  {COMPANY_CONFIG.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="transition hover:text-[#F4CC75]"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#E5B85B]" />
                <a
                  href={`mailto:${COMPANY_CONFIG.email}`}
                  className="break-all transition hover:text-[#F4CC75]"
                >
                  {COMPANY_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="h-3.5 w-3.5 shrink-0 text-[#E5B85B]" />
                <a
                  href={COMPANY_CONFIG.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#F4CC75]"
                >
                  {COMPANY_CONFIG.instagramHandle}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E5B85B]" />
                <span className="leading-snug text-white/65">
                  {COMPANY_CONFIG.workingHours}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-white/55 sm:flex-row">
          <p>
            &copy; {currentYear} {COMPANY_CONFIG.fullName}. All rights reserved.
          </p>
          <p>Curated Local, Domestic &amp; International Travel Enquiries</p>
        </div>
      </div>
    </footer>
  );
}
