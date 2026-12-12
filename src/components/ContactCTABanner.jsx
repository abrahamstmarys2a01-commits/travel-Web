import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ContactCTABanner({
  heading = 'Ready for Your Next Adventure?',
  subheading = 'Get in touch with us for your dream trip!',
  buttonLabel = 'Contact Us',
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#071630] via-[#091B3A] to-[#0E2752] py-10 text-white">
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
