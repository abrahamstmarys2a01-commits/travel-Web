export const COMPANY_CONFIG = {
  brandName: 'SS Holidays',
  brandSubname: 'Exploring the World',
  fullName: 'SS Holidays',
  tagline: 'Your Journey, Our Responsibility.',
  subTagline: 'Discover the world with comfortable, safe and memorable travel experiences.',
  establishedYear: 2014,
  phones: [
    { display: '+91 94431 04545', href: 'tel:+919443104545' },
    { display: '+91 75984 02424', href: 'tel:+917598402424' },
  ],
  phoneDisplay: '+91 94431 04545',
  phoneHref: 'tel:+919443104545',
  whatsappNumber: '919443104545', // Digits only with country code for https://wa.me/
  whatsappDisplay: '+91 94431 04545 / +91 75984 02424',
  email: 'sstravels3636@gmail.com',
  officeAddress: {
    line1: 'No. 3, Noor Ali Complex, Madurai Main Rd,',
    line2: 'Bharathi Nagar, Crawford Colony, Tiruchirappalli - 620012',
    full: 'No. 3, Noor Ali Complex, Madurai Main Rd, Bharathi Nagar, Crawford Colony, Tiruchirappalli - 620012, Tamil Nadu',
  },
  workingHours: 'Mon – Sat: 9:30 AM – 8:00 PM | Sun: 10:30 AM – 4:00 PM',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Noor+Ali+Complex,+Madurai+Main+Rd,+Crawford+Colony,+Tiruchirappalli,+620012&output=embed',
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
