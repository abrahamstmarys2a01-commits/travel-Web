import { buildWhatsAppUrl } from '../config/company';

export default function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    'Hello SkyVoyage Tours! I would like to enquire about planning a trip.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SkyVoyage Tours on WhatsApp"
      className="group fixed right-5 bottom-5 z-50 flex items-center gap-3 focus:outline-none"
    >
      <span className="hidden rounded-full bg-[#091B3A] px-3.5 py-1.5 text-xs font-medium text-[#F4CC75] opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100 sm:inline-block">
        Enquire on WhatsApp
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/30 ring-4 ring-white/80 transition-transform duration-300 group-hover:scale-110">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/35" />
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative h-7 w-7"
          aria-hidden="true"
        >
          <path d="M16.01 3C8.84 3 3 8.83 3 16c0 2.53.73 4.99 2.11 7.11L3.7 28.3l5.33-1.39A12.94 12.94 0 0016.01 29C23.17 29 29 23.17 29 16S23.17 3 16.01 3zm0 23.62c-2.21 0-4.37-.6-6.26-1.72l-.45-.27-3.16.82.84-3.08-.29-.46a10.56 10.56 0 01-1.63-5.66c0-5.85 4.76-10.61 10.61-10.61 2.83 0 5.49 1.1 7.5 3.1a10.54 10.54 0 013.11 7.5c0 5.86-4.76 10.62-10.61 10.62zm5.82-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.83 1.04-1.01 1.25-.19.22-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.22.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.15 3.09 1.31 3.3.16.21 2.26 3.45 5.48 4.84.77.33 1.37.53 1.84.68.77.24 1.48.21 2.04.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
        </svg>
      </span>
    </a>
  );
}
