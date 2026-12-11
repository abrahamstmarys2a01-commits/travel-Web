export default function SectionHeading({ title, subtitle, light = false }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="flex items-center justify-center gap-4">
        <span className="gold-divider-left h-[1.5px] w-12 sm:w-20" />
        <h2
          className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${
            light ? 'text-white' : 'text-[#091B3A]'
          }`}
        >
          {title}
        </h2>
        <span className="gold-divider-right h-[1.5px] w-12 sm:w-20" />
      </div>
      {subtitle && (
        <p className={`mt-2.5 text-sm sm:text-base ${light ? 'text-white/75' : 'text-[#4B5870]'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
