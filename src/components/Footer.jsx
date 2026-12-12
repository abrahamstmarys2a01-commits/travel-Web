import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { COMPANY_CONFIG, buildWhatsAppUrl } from '../config/company';
import { BrandLogo } from './Navbar';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5B85B]/25 bg-[#061329] text-white/85">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-white/70">
              {COMPANY_CONFIG.subTagline} Crafting thoughtful Local, Domestic &amp; International
              tours along with Passport &amp; Visa assistance, Cabs, and Train bookings since{' '}
              {COMPANY_CONFIG.establishedYear}.
            </p>
            <a
              href={buildWhatsAppUrl(
                'Hello SS Holidays! I would like to enquire about upcoming tour packages and travel services.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#E5B85B]/40 bg-[#091B3A] px-4 py-2 text-xs font-semibold text-[#F4CC75] transition hover:border-[#F4CC75] hover:bg-[#E5B85B] hover:text-[#091B3A]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Travel Desk</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F4CC75]">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Tour Services', to: '/services' },
                { label: 'Photo Gallery', to: '/gallery' },
                { label: 'Contact & Enquiry', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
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
            <h3 className="font-display text-lg font-semibold text-[#F4CC75]">Tour Categories</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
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
                    to={`/contact?category=${encodeURIComponent(item.category)}&destination=${encodeURIComponent(item.dest)}`}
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
            <h3 className="font-display text-lg font-semibold text-[#F4CC75]">Reach Us</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B85B]" />
                <span className="leading-relaxed">
                  {COMPANY_CONFIG.officeAddress.line1}
                  <br />
                  {COMPANY_CONFIG.officeAddress.line2}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B85B]" />
                <div className="flex flex-col gap-1">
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
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#E5B85B]" />
                <a
                  href={`mailto:${COMPANY_CONFIG.email}`}
                  className="break-all transition hover:text-[#F4CC75]"
                >
                  {COMPANY_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B85B]" />
                <span className="text-xs leading-relaxed text-white/65">
                  {COMPANY_CONFIG.workingHours}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
          <p>
            &copy; {currentYear} {COMPANY_CONFIG.fullName}. All rights reserved.
          </p>
          <p>Curated Local, Domestic &amp; International Travel Enquiries</p>
        </div>
      </div>
    </footer>
  );
}
