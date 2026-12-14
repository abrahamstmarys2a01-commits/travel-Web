'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  MapPinned,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import ContactCTABanner from '../components/ContactCTABanner';
import { COMPANY_CONFIG } from '../config/company';
import { WHY_CHOOSE_US } from '../data/toursData';
import aboutStoryImg from '../assets/about-story.jpg';

const PLANNING_STEPS = [
  {
    step: '01',
    title: 'Understand Your Preferences',
    description:
      'Share your preferred destination, travel dates, group size, and comfort expectations via our quick WhatsApp enquiry.',
  },
  {
    step: '02',
    title: 'Curate a Tailored Itinerary',
    description:
      'Our destination specialists design a balanced route covering stays, safe transport, sightseeing highlights, and meals.',
  },
  {
    step: '03',
    title: 'Refine Every Detail Together',
    description:
      'We personalize hotel categories, room arrangements, and pacing until every member of your group feels excited.',
  },
  {
    step: '04',
    title: 'Travel With Complete Support',
    description:
      'Enjoy seamless transfers, warm hospitality, and dedicated on-trip phone & WhatsApp assistance until you return home.',
  },
];

const STATS = [
  { value: '12+', label: 'Years of Travel Excellence' },
  { value: '8,500+', label: 'Happy Travellers Guided' },
  { value: '45+', label: 'Local & Global Destinations' },
  { value: '99%', label: 'Guest Satisfaction Rate' },
];

const ICON_MAP = {
  ShieldCheck,
  Sparkles,
  Award,
  Headphones: HeartHandshake,
};

export default function AboutView() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="About SS Holidays"
        title="Crafting Memorable Journeys With Care"
        subtitle="More than a travel agency—we are your trusted planning partner dedicated to safe, comfortable, and unforgettable travel experiences."
        backgroundImage="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80"
      />

      {/* Company Introduction & Our Story */}
      <section className="bg-[#FAF6EE] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C8993B]/30 bg-white px-4 py-1.5 text-xs font-semibold tracking-wider text-[#091B3A] uppercase">
              <Compass className="h-4 w-4 text-[#C8993B]" />
              <span>Established {COMPANY_CONFIG.establishedYear}</span>
            </div>
            <h2 className="font-display text-3xl font-bold leading-tight text-[#091B3A] sm:text-4xl">
              Our Story: Built on Trust, Warmth &amp; Attention to Detail
            </h2>
            <p className="text-base leading-relaxed text-[#3E4B63]">
              Founded in {COMPANY_CONFIG.establishedYear},{' '}
              <strong className="text-[#091B3A]">{COMPANY_CONFIG.fullName}</strong> began with a
              simple belief: great holidays should feel effortless from the very first conversation.
              What started as a boutique regional tour planner organizing family hill-station
              retreats has grown into a full-service agency guiding travellers across Tamil Nadu,
              India, and premier international destinations.
            </p>
            <p className="text-base leading-relaxed text-[#3E4B63]">
              Whether it is a weekend getaway to Ooty, a multi-generation family vacation in
              Kerala or Kashmir, or an international holiday in Dubai, Singapore, or the Maldives,
              we treat every itinerary as our personal responsibility—plus we assist with Passport
              &amp; Visa processing, Cab rentals, and Train ticket bookings under one roof.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full bg-[#091B3A] px-6 py-3 text-sm font-semibold text-[#F4CC75] shadow-md transition hover:bg-[#0F2952]"
              >
                <MapPinned className="h-4 w-4" />
                <span>Explore Tour Categories</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#091B3A]/25 bg-white px-6 py-3 text-sm font-semibold text-[#091B3A] transition hover:border-[#C8993B] hover:bg-[#F3ECDD]"
              >
                <span>Speak With a Planner</span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
              <img
                src={aboutStoryImg.src}
                alt="SS Holidays travellers onboard a luxury cruise holding the SS Holidays banner"
                className="h-[380px] w-full object-cover object-[50%_32%] sm:h-[450px]"
              />
            </div>
            <div className="mt-4 rounded-2xl border border-[#E5B85B]/35 bg-[#091B3A] px-5 py-4 text-white shadow-xl sm:absolute sm:-bottom-7 sm:left-6 sm:mt-0 sm:max-w-xs">
              <p className="font-display text-xl font-bold text-[#F4CC75]">
                &ldquo;Your Journey, Our Responsibility.&rdquo;
              </p>
              <p className="mt-1 text-xs text-white/75">
                Personal concierge guidance before, during, and after every trip.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Mission & Vision"
            subtitle="Guiding principles behind every itinerary we design"
          />

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-[#E5B85B]/30 bg-[#FAF6EE] p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#091B3A] text-[#F4CC75]">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-5 text-2xl font-bold text-[#091B3A]">Our Mission</h3>
              <p className="mt-3 leading-relaxed text-[#4B5870]">
                To deliver safe, well-paced, and genuinely memorable local, domestic, and
                international travel experiences—combining dependable transport, quality
                hospitality, and transparent personal planning so every guest travels worry-free.
              </p>
            </div>

            <div className="rounded-3xl border border-[#E5B85B]/30 bg-[#091B3A] p-8 text-white shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E5B85B] text-[#091B3A]">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-5 text-2xl font-bold text-[#F4CC75]">Our Vision</h3>
              <p className="mt-3 leading-relaxed text-white/80">
                To be the most trusted family and group travel partner known for heartfelt care,
                thoughtfully curated destinations, and enduring relationships built one remarkable
                journey at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Planning Approach */}
      <section className="bg-[#FAF6EE] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Travel Planning Approach"
            subtitle="A seamless four-step journey from your first enquiry to safe return"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANNING_STEPS.map((item) => (
              <div
                key={item.step}
                className="group rounded-2xl border border-[#E5B85B]/25 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C8993B] hover:shadow-lg"
              >
                <span className="font-display inline-block text-3xl font-bold text-[#C8993B]">
                  {item.step}
                </span>
                <h3 className="font-display mt-3 text-xl font-bold text-[#091B3A]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5870]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Satisfaction & Metrics */}
      <section className="bg-[#091B3A] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-[#F4CC75] uppercase">
                Guest Satisfaction
              </span>
              <h2 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
                Trusted by Families, Couples &amp; Corporate Groups
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                Every tour is followed up personally by our coordination team. From child-friendly
                hotel rooms and senior-friendly pacing to celebratory arrangements on honeymoons
                and anniversaries, customer satisfaction guides every decision we make.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-white/90">
                {[
                  'Hand-checked hotels, clean vehicles & courteous chauffeurs',
                  'Flexible itineraries adapted to your comfort & dietary needs',
                  'Direct WhatsApp assistance with zero automated runaround',
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E5B85B]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#E5B85B]/25 bg-white/5 p-6 text-center backdrop-blur-sm"
                >
                  <p className="font-display text-3xl font-bold text-[#F4CC75] sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs font-medium tracking-wide text-white/80 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Travel Agency */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Why Choose SS Holidays"
            subtitle="Thoughtful service standards that turn trips into cherished memories"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item) => {
              const IconComp = ICON_MAP[item.icon] || Users;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E5B85B]/25 bg-[#FAF6EE] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#091B3A] text-[#F4CC75]">
                    <IconComp className="h-5 w-5" />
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

      <ContactCTABanner />
    </PageTransition>
  );
}
