'use client';

import { motion } from 'framer-motion';

export default function PageHeader({ eyebrow, title, subtitle, backgroundImage }) {
  const bgSrc =
    backgroundImage && typeof backgroundImage !== 'string'
      ? backgroundImage.src
      : backgroundImage;

  return (
    <section className="relative overflow-hidden bg-[#091B3A] py-20 text-white sm:py-24">
      {bgSrc && (
        <img
          src={bgSrc}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-[#061329]/95 via-[#091B3A]/85 to-[#091B3A]/75" />

      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl"
        >
          {eyebrow && (
            <span className="inline-block rounded-full border border-[#E5B85B]/40 bg-[#E5B85B]/10 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#F4CC75] uppercase">
              {eyebrow}
            </span>
          )}
          <h1 className="font-display mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
