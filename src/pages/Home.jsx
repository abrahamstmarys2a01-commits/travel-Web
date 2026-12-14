import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BedDouble,
  Bus,
  Camera,
  CarFront,
  FileCheck2,
  Headphones,
  MapPin,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  TrainFront,
  Utensils,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import HeroSection from '../components/HeroSection';
import SectionHeading from '../components/SectionHeading';
import ContactCTABanner from '../components/ContactCTABanner';
import servicesSsHolidaysImg from '../assets/services-ss-holidays.jpg';
import introOfficeImg from '../assets/intro-office.jpg';
import { COMPANY_CONFIG } from '../config/company';
import {
  BOOKING_FACILITIES,
  HERO_SLIDES,
  POPULAR_DESTINATIONS,
  TESTIMONIALS,
  TOUR_CATEGORIES,
  TRAVEL_SERVICES,
  WHY_CHOOSE_US,
} from '../data/toursData';

const SERVICE_ICONS = {
  Bus,
  BedDouble,
  Utensils,
  Camera,
};

const FACILITY_ICONS = {
  FileCheck2,
  CarFront,
  TrainFront,
};

const WHY_ICONS = {
  ShieldCheck,
  Sparkles,
  Award,
  Headphones,
};

export default function Home({ heroSlides = HERO_SLIDES }) {
  const featuredCategories = TOUR_CATEGORIES.slice(0, 3);

  return (
    <PageTransition>
      {/* 1. Full-Screen Luxury Hero Section */}
      <HeroSection slides={heroSlides} />

      {/* 2. Popular Destinations (5-card row matching reference UI) */}
      <section className="bg-[#FAF6EE] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Popular Destinations"
            subtitle="Explore our most loved travel destinations"
          />

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {POPULAR_DESTINATIONS.map((dest, idx) => (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <Link
                  to={`/contact?category=${encodeURIComponent(dest.category)}&destination=${encodeURIComponent(dest.name)}`}
                  className="group relative block h-44 overflow-hidden rounded-2xl border border-[#E5B85B]/30 bg-[#091B3A] shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:h-48"
                >
                  <img
                    src={dest.image}
                    alt={`${dest.name} — ${dest.region}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061329]/90 via-[#061329]/20 to-transparent" />
                  <div className="absolute right-3 bottom-3 left-3 flex items-center gap-1.5 text-white">
                    <MapPin className="h-4 w-4 shrink-0 fill-[#F4CC75] text-[#091B3A]" />
                    <span className="font-display text-lg font-bold tracking-wide">
                      {dest.name}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Travel Services (Matching reference UI layout with curved right photo) */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#F4F6FA] via-[#FAF8F3] to-[#F3EDE0] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left/Center Cards */}
            <div className="lg:col-span-8">
              <SectionHeading
                title="Our Travel Services"
                subtitle="Complete travel solutions under one roof"
              />

              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {TRAVEL_SERVICES.map((srv, idx) => {
                  const Icon = SERVICE_ICONS[srv.icon] || Camera;
                  return (
                    <motion.div
                      key={srv.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.06 }}
                      className="flex flex-col items-center rounded-2xl border border-[#E5B85B]/25 bg-white px-4 py-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C8993B] hover:shadow-lg"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#091B3A] text-[#F4CC75] shadow-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display mt-4 text-base font-bold leading-snug text-[#091B3A]">
                        {srv.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#4B5870]">{srv.subtitle}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Curved Scenic Traveler Photo matching reference UI */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-4"
            >
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="overflow-hidden rounded-[2rem] rounded-tl-[5.5rem] border-4 border-[#E5B85B]/75 bg-white shadow-2xl">
                  <img
                    src={servicesSsHolidaysImg}
                    alt="SS Holidays representative holding the SS Holidays Exploring the World banner"
                    className="h-80 w-full object-cover object-top sm:h-[340px]"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Passport & Visa, Cabs, and Train Booking Facilities Strip */}
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {BOOKING_FACILITIES.map((fac) => {
              const Icon = FACILITY_ICONS[fac.icon] || FileCheck2;
              return (
                <Link
                  key={fac.id}
                  to={`/contact?category=${encodeURIComponent(fac.category)}&destination=${encodeURIComponent(fac.defaultOption)}`}
                  className="group flex items-start gap-4 rounded-2xl border border-[#E5B85B]/35 bg-white/95 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C8993B] hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#091B3A] text-[#F4CC75] transition group-hover:bg-[#E5B85B] group-hover:text-[#091B3A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-bold text-[#091B3A]">{fac.title}</h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#C8993B]">{fac.subtitle}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B5870]">
                      {fac.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Company Introduction */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="overflow-hidden rounded-3xl border border-[#E5B85B]/35 shadow-xl">
              <img
                src={introOfficeImg}
                alt="SS Holidays office travel desk with SS Holidays Exploring the World backdrop"
                className="h-[360px] w-full object-cover object-[50%_22%] sm:h-[440px]"
              />
            </div>
            <div className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-[#E5B85B]/35 bg-[#091B3A] px-5 py-3.5 text-white shadow-lg sm:absolute sm:-right-4 sm:-bottom-5 sm:mt-0">
              <span className="font-display text-3xl font-bold text-[#F4CC75]">
                {new Date().getFullYear() - COMPANY_CONFIG.establishedYear}+
              </span>
              <span className="text-xs leading-snug text-white/85">
                Years Organizing
                <br />
                Memorable Tours
              </span>
            </div>
          </div>

          <div className="space-y-5">
            <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#C8993B] uppercase">
              Welcome to {COMPANY_CONFIG.fullName}
            </span>
            <h2 className="font-display text-3xl font-bold leading-tight text-[#091B3A] sm:text-4xl">
              Thoughtfully Planned Tours for Families, Couples &amp; Groups
            </h2>
            <p className="text-base leading-relaxed text-[#4B5870]">
              At {COMPANY_CONFIG.fullName}, we believe a memorable vacation begins with genuine
              care. Whether you are planning a relaxing weekend hill retreat nearby, a cultural
              journey across India, or an international holiday abroad, our team handles every
              transfer, stay, and sightseeing detail so you can simply enjoy the journey.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#091B3A] px-6 py-3 text-sm font-semibold text-[#F4CC75] shadow-md transition hover:bg-[#133163]"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 rounded-full border border-[#091B3A]/20 bg-[#FAF6EE] px-6 py-3 text-sm font-semibold text-[#091B3A] transition hover:border-[#C8993B]"
              >
                <span>View Travel Gallery</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Local, Domestic & International Tour Categories */}
      <section className="bg-[#FAF6EE] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Tour Categories"
            subtitle="Local retreats, incredible domestic circuits, and seamless international holidays"
          />

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {featuredCategories.map((tour, idx) => (
              <motion.article
                key={tour.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5B85B]/30 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061329]/80 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-[#091B3A]/90 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#F4CC75] uppercase">
                    {tour.badge}
                  </span>
                  <h3 className="font-display absolute bottom-4 left-5 text-2xl font-bold text-white">
                    {tour.title}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-sm leading-relaxed text-[#4B5870]">
                      {tour.shortDescription}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {tour.destinations.map((d) => (
                        <span
                          key={d}
                          className="rounded-full border border-[#E5B85B]/35 bg-[#FAF6EE] px-2.5 py-1 text-xs font-medium text-[#091B3A]"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E5B85B]/20 pt-4">
                    <Link
                      to={`/services#${tour.id}`}
                      className="text-xs font-semibold text-[#091B3A] underline-offset-4 hover:text-[#C8993B] hover:underline"
                    >
                      View Details
                    </Link>
                    <Link
                      to={`/contact?category=${encodeURIComponent(tour.category)}&destination=${encodeURIComponent(tour.destinations[0])}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E5B85B] to-[#F4CC75] px-4 py-2 text-xs font-semibold text-[#091B3A] shadow-sm transition hover:brightness-105"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-[#091B3A]/20 bg-white px-7 py-3 text-sm font-semibold text-[#091B3A] shadow-sm transition hover:border-[#C8993B] hover:bg-[#091B3A] hover:text-[#F4CC75]"
            >
              <span>Explore All Tour Categories &amp; Custom Tours</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Why Choose Us"
            subtitle="Dependable service standards that keep families travelling with us year after year"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = WHY_ICONS[item.icon] || ShieldCheck;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E5B85B]/25 bg-[#FAF6EE] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#091B3A] text-[#F4CC75]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-4 text-lg font-bold text-[#091B3A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5870]">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials */}
      <section className="bg-[#FAF6EE] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Customer Testimonials"
            subtitle="Stories from travellers who explored the world with SS Holidays"
          />

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {TESTIMONIALS.map((review) => (
              <div
                key={review.name}
                className="flex flex-col justify-between rounded-3xl border border-[#E5B85B]/30 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-[#E5B85B] text-[#E5B85B]"
                        />
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-[#E5B85B]/45" />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#3E4B63]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E5B85B]/20 pt-4">
                  <p className="font-display text-base font-bold text-[#091B3A]">{review.name}</p>
                  <p className="text-xs font-medium text-[#C8993B]">{review.trip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact CTA Banner */}
      <ContactCTABanner />
    </PageTransition>
  );
}
