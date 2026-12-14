import './globals.css';
import SiteChrome from '../components/SiteChrome';

export const metadata = {
  title: {
    default: 'SS Holidays — Your Journey, Our Responsibility',
    template: '%s | SS Holidays',
  },
  description:
    'SS Holidays organizes curated Local, Domestic, International, and Customized tours along with Passport & Visa assistance, Cab rentals, and Train ticket bookings.',
  keywords: [
    'SS Holidays',
    'exploring the world',
    'travel agency Tiruchirappalli',
    'Crawford Colony',
    'local tours',
    'domestic tours',
    'international tours',
    'passport and visa assistance',
    'cab booking',
    'train ticket booking',
  ],
  icons: {
    icon: '/ss-holidays-logo.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Caveat:wght@600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#FAF6EE] text-[#091B3A] antialiased selection:bg-[#E5B85B]/30 selection:text-[#091B3A]">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
