'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageHeader from '../components/PageHeader';
import { COMPANY_CONFIG, buildWhatsAppUrl } from '../config/company';
import { CATEGORY_DESTINATIONS } from '../data/toursData';

const TOUR_CATEGORY_OPTIONS = [
  'Local Tour',
  'Domestic Tour',
  'International Tour',
  'Customized Tour',
  'Passport & Visa',
  'Cab & Car Rental',
  'Train Ticket Booking',
];

const BUDGET_OPTIONS = [
  'Economy / Comfort',
  'Standard 3-Star Package',
  'Premium 4-Star Experience',
  'Luxury 5-Star / Resort',
  'Flexible — Need Guidance',
];

function resolveInitialSelection(searchParams) {
  const rawCategory = searchParams.get('category') || 'Local Tour';
  const validCategory = TOUR_CATEGORY_OPTIONS.includes(rawCategory) ? rawCategory : 'Local Tour';
  const destinations = CATEGORY_DESTINATIONS[validCategory] || [];
  const rawDestination = searchParams.get('destination') || '';
  const matchedDestination = destinations.includes(rawDestination)
    ? rawDestination
    : destinations[0] || '';
  return { category: validCategory, destination: matchedDestination };
}

export default function ContactView() {
  const searchParams = useSearchParams();
  const initial = resolveInitialSelection(searchParams);

  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    tourCategory: initial.category,
    destination: initial.destination,
    travellers: '2',
    travelDate: '',
    budget: BUDGET_OPTIONS[1],
    requirements: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionState, setSubmissionState] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const resolved = resolveInitialSelection(searchParams);
    setFormData((prev) => ({
      ...prev,
      tourCategory: resolved.category,
      destination: resolved.destination,
    }));
  }, [searchParams]);

  const availableDestinations = CATEGORY_DESTINATIONS[formData.tourCategory] || [];

  const handleCategoryChange = (e) => {
    const nextCategory = e.target.value;
    const nextDestinations = CATEGORY_DESTINATIONS[nextCategory] || [];
    setFormData((prev) => ({
      ...prev,
      tourCategory: nextCategory,
      destination: nextDestinations[0] || '',
    }));
    setSubmissionState(null);
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const digitsOnly = formData.mobileNumber.replace(/[^0-9]/g, '');
    if (!digitsOnly || digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.mobileNumber = 'Please enter a valid 10 to 15 digit mobile / WhatsApp number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const formatClientFallbackMessage = () => {
    const lines = [
      `*New Tour Enquiry — ${COMPANY_CONFIG.fullName}*`,
      `----------------------------------`,
      `*Full Name:* ${formData.fullName.trim()}`,
      `*Mobile Number:* ${formData.mobileNumber.trim()}`,
      `*Tour Category:* ${formData.tourCategory}`,
      `*Preferred Destination:* ${formData.destination}`,
      `*Number of Travellers:* ${formData.travellers || 'Not specified'}`,
      `*Preferred Travel Date:* ${formData.travelDate || 'Flexible'}`,
      `*Expected Budget:* ${formData.budget || 'Flexible'}`,
      `*Additional Requirements:* ${formData.requirements.trim() || 'None'}`,
      `----------------------------------`,
      `Sent from ${COMPANY_CONFIG.fullName} Website`,
    ];
    return lines.join('\n');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      setSubmissionState({
        type: 'error',
        text: 'Please complete the highlighted required fields before sending your enquiry.',
      });
      return;
    }

    setSubmitting(true);
    let whatsappUrl = '';
    let message = '';
    let enquiryId = '';
    let savedToDb = false;

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        setSubmissionState({
          type: 'error',
          text: result.error || 'Unable to process your enquiry. Please check your details.',
        });
        setSubmitting(false);
        return;
      }
      whatsappUrl = result.whatsappUrl;
      message = result.message;
      enquiryId = result.enquiryId || '';
      savedToDb = Boolean(result.savedToDb);
    } catch {
      message = formatClientFallbackMessage();
      whatsappUrl = buildWhatsAppUrl(message);
    } finally {
      setSubmitting(false);
    }

    setSubmissionState({
      type: 'success',
      text: savedToDb
        ? `Your tour enquiry (${enquiryId}) has been saved! WhatsApp is opening with your details—please review and tap Send in WhatsApp.`
        : 'Your tour enquiry has been formatted! WhatsApp is opening with your details—please review and tap Send in WhatsApp.',
      whatsappUrl,
      message,
    });

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!submissionState?.message) return;
    try {
      await navigator.clipboard.writeText(submissionState.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Plan Your Journey"
        title="Contact & Tour Enquiry"
        subtitle="Select your preferred category and destination below—your enquiry opens directly in WhatsApp so our travel specialists can assist you promptly."
        backgroundImage="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="bg-[#FAF6EE] py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#E5B85B]/30 bg-[#091B3A] p-7 text-white shadow-xl sm:p-8">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#F4CC75] uppercase">
                Travel Desk
              </span>
              <h2 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
                Get in Touch With {COMPANY_CONFIG.fullName}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                Have questions about itineraries, group sizes, hotel standards, or custom packages?
                Reach our team directly via phone, email, or WhatsApp.
              </p>

              <div className="mt-7 space-y-5 text-sm">
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5B85B] text-[#091B3A]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#F4CC75] uppercase">Phone Numbers</p>
                    <div className="mt-1 flex flex-col gap-1">
                      {COMPANY_CONFIG.phones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          className="text-base font-semibold text-white transition hover:text-[#F4CC75]"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    'Hello SS Holidays! I would like to discuss a travel enquiry.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-[#25D366]/60 hover:bg-white/10"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#F4CC75] uppercase">WhatsApp Desk</p>
                    <p className="mt-0.5 text-base font-semibold text-white">
                      {COMPANY_CONFIG.whatsappDisplay}
                    </p>
                    <p className="text-xs text-white/65">Tap to open WhatsApp chat</p>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_CONFIG.email}`}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-[#E5B85B]/50 hover:bg-white/10"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5B85B] text-[#091B3A]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#F4CC75] uppercase">Email Address</p>
                    <p className="mt-0.5 break-all text-base font-semibold text-white">
                      {COMPANY_CONFIG.email}
                    </p>
                    <p className="text-xs text-white/65">Tap to send us an email</p>
                  </div>
                </a>

                <a
                  href={COMPANY_CONFIG.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-[#E5B85B]/50 hover:bg-white/10"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white">
                    <Instagram className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#F4CC75] uppercase">Instagram</p>
                    <p className="mt-0.5 text-base font-semibold text-white">
                      {COMPANY_CONFIG.instagramHandle}
                    </p>
                    <p className="text-xs text-white/65">Tap to follow on Instagram</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5B85B] text-[#091B3A]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#F4CC75] uppercase">Office Address</p>
                    <p className="mt-0.5 leading-relaxed text-white/90">
                      {COMPANY_CONFIG.officeAddress.line1}
                      <br />
                      {COMPANY_CONFIG.officeAddress.line2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 px-1 pt-1 text-xs text-white/75">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B85B]" />
                  <span>{COMPANY_CONFIG.workingHours}</span>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#E5B85B]/30 bg-white shadow-md">
              <div className="border-b border-[#E5B85B]/20 px-5 py-3">
                <h3 className="font-display text-base font-bold text-[#091B3A]">
                  Visit Our Office
                </h3>
              </div>
              <iframe
                title="SS Holidays Office Location"
                src={COMPANY_CONFIG.mapEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E5B85B]/35 bg-white p-6 shadow-xl sm:p-10">
              <div className="border-b border-[#E5B85B]/20 pb-5">
                <span className="text-xs font-bold tracking-[0.2em] text-[#C8993B] uppercase">
                  Instant WhatsApp Enquiry
                </span>
                <h2 className="font-display mt-1.5 text-2xl font-bold text-[#091B3A] sm:text-3xl">
                  Send Your Travel Requirements
                </h2>
                <p className="mt-1.5 text-sm text-[#4B5870]">
                  Fill in your trip preferences below. Submitting prepares a pre-filled WhatsApp
                  message for you to review and send directly to our travel desk.
                </p>
              </div>

              {submissionState && (
                <div
                  role="alert"
                  className={`mt-6 rounded-2xl border p-4 text-sm ${
                    submissionState.type === 'success'
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-red-300 bg-red-50 text-red-900'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {submissionState.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium">{submissionState.text}</p>
                      {submissionState.whatsappUrl && (
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          <a
                            href={submissionState.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:brightness-95"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Open in WhatsApp</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyMessage}
                            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400 bg-white px-4 py-2 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-100"
                          >
                            <Copy className="h-3.5 w-3.5" />
                            <span>{copied ? 'Copied Message!' : 'Copy Enquiry Text'}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-[#091B3A]"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      placeholder="e.g. Karthik Subramanian"
                      value={formData.fullName}
                      onChange={handleChange('fullName')}
                      className={`mt-1.5 w-full rounded-xl border bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#091B3A] transition focus:bg-white focus:outline-none ${
                        errors.fullName
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-[#091B3A]/20 focus:border-[#C8993B]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="mobileNumber"
                      className="block text-sm font-semibold text-[#091B3A]"
                    >
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="mobileNumber"
                      name="mobileNumber"
                      type="tel"
                      required
                      placeholder="e.g. +91 94431 04545"
                      value={formData.mobileNumber}
                      onChange={handleChange('mobileNumber')}
                      className={`mt-1.5 w-full rounded-xl border bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#091B3A] transition focus:bg-white focus:outline-none ${
                        errors.mobileNumber
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-[#091B3A]/20 focus:border-[#C8993B]'
                      }`}
                    />
                    {errors.mobileNumber && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.mobileNumber}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="tourCategory"
                      className="block text-sm font-semibold text-[#091B3A]"
                    >
                      Tour Category
                    </label>
                    <select
                      id="tourCategory"
                      name="tourCategory"
                      value={formData.tourCategory}
                      onChange={handleCategoryChange}
                      className="mt-1.5 w-full rounded-xl border border-[#091B3A]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#091B3A] transition focus:border-[#C8993B] focus:bg-white focus:outline-none"
                    >
                      {TOUR_CATEGORY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="destination"
                      className="block text-sm font-semibold text-[#091B3A]"
                    >
                      Destination
                    </label>
                    <select
                      id="destination"
                      name="destination"
                      value={formData.destination}
                      onChange={handleChange('destination')}
                      className="mt-1.5 w-full rounded-xl border border-[#091B3A]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#091B3A] transition focus:border-[#C8993B] focus:bg-white focus:outline-none"
                    >
                      {availableDestinations.map((dest) => (
                        <option key={dest} value={dest}>
                          {dest}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="travellers"
                      className="block text-sm font-semibold text-[#091B3A]"
                    >
                      Number of Travellers
                    </label>
                    <input
                      id="travellers"
                      name="travellers"
                      type="number"
                      min="1"
                      max="200"
                      placeholder="e.g. 4"
                      value={formData.travellers}
                      onChange={handleChange('travellers')}
                      className="mt-1.5 w-full rounded-xl border border-[#091B3A]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#091B3A] transition focus:border-[#C8993B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="travelDate"
                      className="block text-sm font-semibold text-[#091B3A]"
                    >
                      Preferred Travel Date
                    </label>
                    <input
                      id="travelDate"
                      name="travelDate"
                      type="date"
                      value={formData.travelDate}
                      onChange={handleChange('travelDate')}
                      className="mt-1.5 w-full rounded-xl border border-[#091B3A]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#091B3A] transition focus:border-[#C8993B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-sm font-semibold text-[#091B3A]"
                    >
                      Expected Budget
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange('budget')}
                      className="mt-1.5 w-full rounded-xl border border-[#091B3A]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#091B3A] transition focus:border-[#C8993B] focus:bg-white focus:outline-none"
                    >
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="requirements"
                    className="block text-sm font-semibold text-[#091B3A]"
                  >
                    Additional Requirements
                  </label>
                  <textarea
                    id="requirements"
                    name="requirements"
                    rows={4}
                    placeholder="Mention hotel preferences, pickup city, dietary needs, special occasions, or sightseeing requests..."
                    value={formData.requirements}
                    onChange={handleChange('requirements')}
                    className="mt-1.5 w-full rounded-xl border border-[#091B3A]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#091B3A] transition focus:border-[#C8993B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#091B3A] to-[#133163] px-8 py-4 text-base font-semibold text-[#F4CC75] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-65"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? 'Preparing Enquiry...' : 'Send Enquiry via WhatsApp'}</span>
                  </button>
                  <p className="mt-3 text-center text-xs text-[#6B768B]">
                    Clicking submit opens WhatsApp with your formatted enquiry so you can review
                    and send it directly.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
