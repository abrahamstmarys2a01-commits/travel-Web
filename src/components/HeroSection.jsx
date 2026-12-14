'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Globe, MapPin, Plane } from 'lucide-react';
import { HERO_SLIDES } from '../data/toursData';

const QUICK_CATEGORIES = [
  { label: 'Local Tours', to: '/services#local', icon: Globe },
  { label: 'Domestic Tours', to: '/services#domestic', icon: MapPin },
  { label: 'International Tours', to: '/services#international', icon: Plane },
];

export default function HeroSection({ slides = HERO_SLIDES }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const currentSlide = slides[activeSlide] || slides[0];

  return (
    <section className="relative min-h-[78vh] w-full overflow-hidden bg-[#061329] text-white sm:min-h-[84vh]">
      {/* Background Slides */}
      {slides.map((slide, index) => {
        const imgSrc = typeof slide.image === 'string' ? slide.image : slide.image.src;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === activeSlide ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <img
              src={imgSrc}
              alt={slide.alt}
              className="h-full w-full object-cover object-center"
            />
          </div>
        );
      })}

      {/* Navy Vignette Overlay matching luxury hero layout */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#061329]/92 via-[#091B3A]/68 to-[#091B3A]/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#061329]/75 via-transparent to-[#061329]/30" />

      {/* Content Container */}
      <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-4 py-16 sm:min-h-[84vh] sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
            Your Journey,
            <span className="mt-1 block text-[#F4CC75]">Our Responsibility.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
            Discover the world with comfortable, safe and memorable travel experiences.
          </p>

          {/* Primary Gold Pill CTA */}
          <div className="mt-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#E5B85B] to-[#F4CC75] px-8 py-3.5 text-base font-semibold text-[#091B3A] shadow-xl shadow-black/30 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
            >
              <span>Explore Tours</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Inline Category Quick Links */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-white/95">
            {QUICK_CATEGORIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-6">
                  <Link
                    href={item.to}
                    className="group inline-flex items-center gap-2.5 transition hover:text-[#F4CC75]"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5B85B]/70 bg-[#091B3A]/60 text-[#F4CC75] transition group-hover:bg-[#E5B85B] group-hover:text-[#091B3A]">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                  {idx < QUICK_CATEGORIES.length - 1 && (
                    <span className="hidden h-4 w-px bg-white/30 sm:inline-block" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Script Travel Quote Accent on Right (desktop) */}
        <div
          className="pointer-events-none absolute right-8 bottom-24 hidden -rotate-6 text-right select-none lg:block"
          aria-hidden="true"
        >
          <p className="font-[Caveat] text-3xl leading-tight whitespace-pre-line text-white/95 drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
            {currentSlide.scriptNote}
          </p>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="absolute right-0 bottom-6 left-0 flex items-center justify-center gap-2.5">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`View hero slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === activeSlide
                  ? 'w-7 bg-[#F4CC75]'
                  : 'w-2.5 bg-white/55 hover:bg-white/90'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
