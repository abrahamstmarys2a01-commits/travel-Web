'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Maximize2, X } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageHeader from '../components/PageHeader';
import ContactCTABanner from '../components/ContactCTABanner';
import { GALLERY_ITEMS as STATIC_FALLBACK } from '../data/toursData';

const PREFERRED_ORDER = [
  'International',
  'Cruise Tours',
  'Group Tours',
  'Local',
  'Domestic',
  'Our Office',
];

function getImageSrc(img) {
  return typeof img === 'string' ? img : img.src;
}

export default function GalleryView({ items }) {
  const galleryItems = useMemo(() => {
    if (Array.isArray(items) && items.length > 0) return items;
    return STATIC_FALLBACK.map((item) => ({
      ...item,
      image: getImageSrc(item.image),
    }));
  }, [items]);

  const filterTabs = useMemo(() => {
    const present = new Set(galleryItems.map((i) => i.category));
    const ordered = PREFERRED_ORDER.filter((cat) => present.has(cat));
    for (const cat of present) {
      if (!ordered.includes(cat)) ordered.push(cat);
    }
    return ['All', ...ordered];
  }, [galleryItems]);

  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % visibleItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Travel Memories"
        title="Tour Moments & Destination Gallery"
        subtitle="Captured glimpses from our local hill-station escapes, scenic domestic tours, international holidays, and joyful group expeditions."
        backgroundImage="https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="bg-[#FAF6EE] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
            {filterTabs.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-[#091B3A] text-[#F4CC75] shadow-md'
                      : 'border border-[#091B3A]/15 bg-white text-[#091B3A] hover:border-[#C8993B] hover:bg-[#F3ECDD]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => {
              const src = getImageSrc(item.image);
              return (
                <motion.figure
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E5B85B]/25 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#091B3A]">
                    {item.portrait ? (
                      <>
                        <img
                          src={src}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-55 blur-lg"
                        />
                        <img
                          src={src}
                          alt={`${item.title} — ${item.location}`}
                          loading="lazy"
                          className="relative z-10 h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </>
                    ) : (
                      <img
                        src={src}
                        alt={`${item.title} — ${item.location}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute top-3.5 right-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#091B3A]/80 text-[#F4CC75] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </div>
                  </div>

                  <figcaption className="flex flex-1 flex-col justify-between border-t border-[#E5B85B]/25 bg-white px-4 py-3.5">
                    <div>
                      <span className="inline-block rounded-full bg-[#FAF6EE] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#C8993B] uppercase ring-1 ring-[#E5B85B]/40">
                        {item.category}
                      </span>
                      <h3 className="font-display mt-1.5 text-base font-bold leading-snug text-[#091B3A]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#4B5870]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C8993B]" />
                      <span>{item.location}</span>
                    </p>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061329]/92 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#E5B85B]/30 bg-[#091B3A] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#061329]/80 text-white transition hover:bg-[#E5B85B] hover:text-[#091B3A]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative bg-black">
                <img
                  src={getImageSrc(activePhoto.image)}
                  alt={activePhoto.title}
                  className="max-h-[72vh] w-full object-contain"
                />

                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (prev) => (prev - 1 + visibleItems.length) % visibleItems.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#061329]/80 text-white transition hover:bg-[#E5B85B] hover:text-[#091B3A]"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) => (prev + 1) % visibleItems.length)
                      }
                      aria-label="Next image"
                      className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#061329]/80 text-white transition hover:bg-[#E5B85B] hover:text-[#091B3A]"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col items-start justify-between gap-2 px-6 py-4 text-white sm:flex-row sm:items-center">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-[#F4CC75] uppercase">
                    {activePhoto.category}
                  </span>
                  <h3 className="font-display text-xl font-bold">{activePhoto.title}</h3>
                </div>
                <p className="flex items-center gap-1.5 text-sm text-white/80">
                  <MapPin className="h-4 w-4 text-[#E5B85B]" />
                  <span>{activePhoto.location}</span>
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactCTABanner
        heading="Inspired by These Destinations?"
        subheading="Let us plan a memorable tour for your family, friends, or corporate group."
      />
    </PageTransition>
  );
}
