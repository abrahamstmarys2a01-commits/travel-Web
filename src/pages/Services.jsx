import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CarFront, Check, Clock, FileCheck2, MapPin, Sparkles, TrainFront } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import ContactCTABanner from '../components/ContactCTABanner';
import { BOOKING_FACILITIES, TOUR_CATEGORIES, TRAVEL_SERVICES } from '../data/toursData';

const FACILITY_ICONS = {
  FileCheck2,
  CarFront,
  TrainFront,
};

const FILTER_TABS = ['All', 'Local Tour', 'Domestic Tour', 'International Tour', 'Customized Tour'];

export default function Services() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');
  // Track selected destination chip per tour card so clicking Enquire Now prefills that exact destination
  const [selectedDestByCard, setSelectedDestByCard] = useState({});

  const filteredTours =
    activeFilter === 'All'
      ? TOUR_CATEGORIES
      : TOUR_CATEGORIES.filter((tour) => tour.category === activeFilter);

  const handleSelectDestination = (cardId, destination) => {
    setSelectedDestByCard((prev) => ({
      ...prev,
      [cardId]: destination,
    }));
  };

  const handleEnquireNow = (tour) => {
    const chosenDestination = selectedDestByCard[tour.id] || tour.destinations[0];
    const params = new URLSearchParams({
      category: tour.category,
      destination: chosenDestination,
    });
    navigate(`/contact?${params.toString()}`, {
      state: {
        category: tour.category,
        destination: chosenDestination,
      },
    });
  };

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Curated Tour Categories"
        title="Explore Our Travel Services"
        subtitle="From refreshing hill-station getaways to seamless international holidays—pick a category and destination to send your personalized enquiry via WhatsApp."
        backgroundImage="https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1600&q=80"
      />

      {/* Category Filter Bar */}
      <section className="bg-[#FAF6EE] pt-12 pb-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#091B3A] text-[#F4CC75] shadow-md'
                      : 'border border-[#091B3A]/15 bg-white text-[#091B3A] hover:border-[#C8993B] hover:bg-[#F3ECDD]'
                  }`}
                >
                  {tab === 'All' ? 'All Categories' : `${tab}s`}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tour Category Cards */}
      <section className="bg-[#FAF6EE] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {filteredTours.map((tour, idx) => {
              const selectedDestination = selectedDestByCard[tour.id] || tour.destinations[0];
              return (
                <motion.article
                  key={tour.id}
                  id={tour.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5B85B]/30 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Card Image */}
                  <div className="relative h-64 overflow-hidden sm:h-72">
                    <img
                      src={tour.image}
                      alt={`${tour.title} - ${tour.destinations.join(', ')}`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061329]/85 via-[#061329]/25 to-transparent" />

                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="rounded-full bg-[#091B3A]/90 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#F4CC75] uppercase backdrop-blur-sm">
                        {tour.badge}
                      </span>
                    </div>

                    <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#091B3A] shadow-sm">
                      <Clock className="h-3.5 w-3.5 text-[#C8993B]" />
                      <span>{tour.duration}</span>
                    </div>

                    <div className="absolute right-5 bottom-4 left-5">
                      <p className="text-xs font-semibold tracking-widest text-[#F4CC75] uppercase">
                        {tour.category}
                      </p>
                      <h2 className="font-display mt-0.5 text-2xl font-bold text-white sm:text-3xl">
                        {tour.title}
                      </h2>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <p className="text-sm leading-relaxed text-[#4B5870] sm:text-base">
                        {tour.shortDescription}
                      </p>

                      {/* Selectable Available Destinations */}
                      <div className="mt-5">
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#091B3A] uppercase">
                            <MapPin className="h-3.5 w-3.5 text-[#C8993B]" />
                            Available Destinations
                          </span>
                          <span className="text-[11px] text-[#6B768B]">
                            Click a destination to prefill enquiry
                          </span>
                        </div>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {tour.destinations.map((dest) => {
                            const isSelected = selectedDestination === dest;
                            return (
                              <button
                                key={dest}
                                type="button"
                                onClick={() => handleSelectDestination(tour.id, dest)}
                                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                                  isSelected
                                    ? 'bg-[#091B3A] text-[#F4CC75] shadow-sm ring-2 ring-[#E5B85B]/60'
                                    : 'border border-[#091B3A]/15 bg-[#FAF6EE] text-[#091B3A] hover:border-[#C8993B] hover:bg-[#F3ECDD]'
                                }`}
                              >
                                {isSelected && <Check className="h-3 w-3 text-[#F4CC75]" />}
                                <span>{dest}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Highlights */}
                      <ul className="mt-5 space-y-2 border-t border-[#E5B85B]/20 pt-4 text-xs text-[#4B5870] sm:text-sm">
                        {tour.highlights.map((hl) => (
                          <li key={hl} className="flex items-center gap-2">
                            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C8993B]" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Enquire Now CTA */}
                    <div className="mt-6 flex flex-col items-stretch justify-between gap-3 border-t border-[#E5B85B]/20 pt-5 sm:flex-row sm:items-center">
                      <div className="text-xs text-[#4B5870]">
                        Selected:{' '}
                        <strong className="font-semibold text-[#091B3A]">
                          {selectedDestination}
                        </strong>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleEnquireNow(tour)}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E5B85B] to-[#F4CC75] px-6 py-3 text-sm font-semibold text-[#091B3A] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:brightness-105"
                      >
                        <span>Enquire Now</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Included Travel Facilities */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Passport, Visa, Cabs & Train Bookings"
            subtitle="Complete travel desk support beyond tour packages"
          />

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {BOOKING_FACILITIES.map((fac) => {
              const Icon = FACILITY_ICONS[fac.icon] || FileCheck2;
              return (
                <div
                  key={fac.id}
                  className="flex flex-col justify-between rounded-3xl border border-[#E5B85B]/30 bg-[#FAF6EE] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#091B3A] text-[#F4CC75]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display mt-5 text-2xl font-bold text-[#091B3A]">
                      {fac.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#C8993B]">{fac.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4B5870]">{fac.description}</p>
                    <ul className="mt-4 space-y-2 border-t border-[#E5B85B]/20 pt-4 text-xs text-[#4B5870]">
                      {fac.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C8993B]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleEnquireNow({
                        id: fac.id,
                        category: fac.category,
                        destinations: [fac.defaultOption],
                      })
                    }
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#091B3A] px-5 py-3 text-sm font-semibold text-[#F4CC75] transition hover:bg-[#133163]"
                  >
                    <span>Enquire for {fac.title.split(' ')[0]}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-16">
            <SectionHeading
              title="Every Tour Includes"
              subtitle="End-to-end arrangements handled responsibly by our experienced team"
            />
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRAVEL_SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="rounded-2xl border border-[#E5B85B]/25 bg-[#FAF6EE] p-6 text-center shadow-sm"
              >
                <h3 className="font-display text-lg font-bold text-[#091B3A]">{srv.title}</h3>
                <p className="mt-1 text-xs font-semibold text-[#C8993B]">{srv.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5870]">{srv.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTABanner
        heading="Looking for a Custom Itinerary?"
        subheading="Tell us your preferred dates and destinations—we will prepare a tailor-made plan on WhatsApp."
        buttonLabel="Plan Your Custom Tour"
      />
    </PageTransition>
  );
}
