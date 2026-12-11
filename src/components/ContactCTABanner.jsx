import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ContactCTABanner({
  heading = 'Ready for Your Next Adventure?',
  subheading = 'Get in touch with us for your dream trip!',
  buttonLabel = 'Contact Us',
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#071630] via-[#091B3A] to-[#0E2752] py-10 text-white">
      {/* Decorative Compass Rose Watermark (matches reference design) */}
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute -top-10 -left-10 h-56 w-56 text-[#E5B85B]/20"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="100" cy="100" r="64" stroke="currentColor" strokeWidth="1" />
        <path d="M100 12L114 86L188 100L114 114L100 188L86 114L12 100L86 86L100 12Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M40 40L90 90M160 40L110 90M40 160L90 110M160 160L110 110" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{heading}</h2>
          <p className="mt-1.5 text-sm text-white/80 sm:text-base">{subheading}</p>
        </div>

        <Link
          to="/contact"
          className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#E5B85B] to-[#F4CC75] px-7 py-3.5 text-sm font-semibold text-[#091B3A] shadow-lg shadow-black/30 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
        >
          <span>{buttonLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
