export const COMPANY_CONFIG = {
  brandName: 'SkyVoyage',
  brandSubname: 'Tours',
  fullName: 'SkyVoyage Tours',
  tagline: 'Your Journey, Our Responsibility.',
  subTagline: 'Discover the world with comfortable, safe and memorable travel experiences.',
  establishedYear: 2014,
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappNumber: '919876543210', // Digits only with country code for https://wa.me/
  whatsappDisplay: '+91 98765 43210',
  email: 'enquiries@skyvoyagetours.com',
  officeAddress: {
    line1: 'No. 42, 2nd Floor, Thillai Nagar Main Road',
    line2: 'Tiruchirappalli, Tamil Nadu 620018, India',
    full: 'No. 42, 2nd Floor, Thillai Nagar Main Road, Tiruchirappalli, Tamil Nadu 620018, India',
  },
  workingHours: 'Mon – Sat: 9:30 AM – 8:00 PM | Sun: 10:30 AM – 4:00 PM',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Thillai+Nagar,+Tiruchirappalli,+Tamil+Nadu&output=embed',
  socialLinks: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
  },
};

export function buildWhatsAppUrl(message) {
  const cleanNumber = COMPANY_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
