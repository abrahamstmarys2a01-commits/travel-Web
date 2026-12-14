import heroParadiseImg from '../assets/hero-paradise.jpg';
import galleryCruiseGroup from '../assets/gallery/cruise-group.jpg';
import galleryCruiseDuo from '../assets/gallery/cruise-duo.jpg';
import galleryCruiseFounder from '../assets/gallery/cruise-founder.jpg';
import galleryCruiseOceanTrio from '../assets/gallery/cruise-ocean-trio.jpg';
import galleryOfficeDesk from '../assets/gallery/office-desk.jpg';
import galleryHillStationGroup from '../assets/gallery/hill-station-group.jpg';
import galleryTourBusGroup from '../assets/gallery/tour-bus-group.jpg';
import galleryKeralaBoatRide from '../assets/gallery/kerala-boat-ride.jpg';
import galleryCoachInteriorGroup from '../assets/gallery/coach-interior-group.jpg';
import gallerySanctuaryThailand from '../assets/gallery/sanctuary-thailand.jpg';
import galleryMerdekaMalaysia from '../assets/gallery/merdeka-malaysia.jpg';
import galleryPetronasFamily from '../assets/gallery/petronas-family.jpg';
import galleryHouseboatDining from '../assets/gallery/houseboat-dining.jpg';
import galleryCruiseShipDock from '../assets/gallery/cruise-ship-dock.jpg';

export const HERO_SLIDES = [
  {
    id: 'tropical-lagoon',
    image: heroParadiseImg,
    alt: 'Turquoise ocean paradise, overwater bungalows and soaring jetliner',
    scriptNote: 'Travel More...\nLive Better...',
  },
  {
    id: 'overwater-escape',
    image:
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1920&q=85',
    alt: 'Maldives overwater villas over crystal blue lagoon',
    scriptNote: 'Crafted Journeys,\nTimeless Memories...',
  },
  {
    id: 'misty-highlands',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=85',
    alt: 'Scenic mountain valley landscape at golden hour',
    scriptNote: 'Explore Far,\nTravel Safe...',
  },
];

export const POPULAR_DESTINATIONS = [
  {
    id: 'ooty',
    name: 'Ooty',
    category: 'Local Tour',
    region: 'Tamil Nadu Hills',
    image:
      'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=900&q=80',
    tagline: 'Misty tea estates & Nilgiri mountain charm',
  },
  {
    id: 'kerala',
    name: 'Kerala',
    category: 'Domestic Tour',
    region: 'God’s Own Country',
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80',
    tagline: 'Serene backwaters, houseboats & lush greenery',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    category: 'International Tour',
    region: 'United Arab Emirates',
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
    tagline: 'Iconic skylines, desert safaris & luxury experiences',
  },
  {
    id: 'singapore',
    name: 'Singapore',
    category: 'International Tour',
    region: 'Lion City',
    image:
      'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=80',
    tagline: 'Futuristic gardens, Marina Bay & family attractions',
  },
  {
    id: 'bali',
    name: 'Bali',
    category: 'International Tour',
    region: 'Indonesia',
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80',
    tagline: 'Sacred temples, emerald terraces & coastal sunsets',
  },
];

export const TRAVEL_SERVICES = [
  {
    id: 'transport',
    title: 'Comfortable Transportation',
    subtitle: 'Safe & reliable travel',
    description:
      'Well-maintained AC coaches, luxury sedans, tempo travellers, and coordinated airport transfers with experienced chauffeurs.',
    icon: 'Bus',
  },
  {
    id: 'accommodation',
    title: 'Premium Accommodation',
    subtitle: 'Stay in the best hotels',
    description:
      'Handpicked 3-star, 4-star, and 5-star resorts, boutique heritage stays, and scenic villas vetted for hygiene and comfort.',
    icon: 'BedDouble',
  },
  {
    id: 'food',
    title: 'Delicious Food',
    subtitle: 'Local & international cuisine',
    description:
      'Thoughtfully curated dining options featuring authentic regional dishes, hygienic vegetarian/non-veg meals, and special dietary care.',
    icon: 'Utensils',
  },
  {
    id: 'sightseeing',
    title: 'Sightseeing',
    subtitle: 'Explore more, experience more',
    description:
      'Unrushed guided itineraries covering iconic landmarks, hidden local gems, cultural shows, and scenic photo stops.',
    icon: 'Camera',
  },
];

export const TOUR_CATEGORIES = [
  {
    id: 'local',
    category: 'Local Tour',
    title: 'Local Tours',
    badge: 'Regional Escapes',
    duration: '1 – 4 Days',
    shortDescription:
      'Refreshing weekend getaways, misty hill retreats, and coastal heritage trails designed for effortless family and group travel.',
    image:
      'https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=1200&q=80',
    destinations: ['Ooty', 'Kodaikanal', 'Yercaud', 'Mahabalipuram'],
    highlights: [
      'Doorstep pickup & comfortable AC vehicles',
      'Curated sightseeing & scenic viewpoints',
      'Ideal for families, couples & weekend groups',
    ],
  },
  {
    id: 'domestic',
    category: 'Domestic Tour',
    title: 'Domestic Tours',
    badge: 'Incredible India',
    duration: '4 – 9 Days',
    shortDescription:
      'Explore India’s finest landscapes—from serene Kerala backwaters and snowy Himalayan peaks to royal Rajasthan forts.',
    image:
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80',
    destinations: ['Kerala', 'Goa', 'Kashmir', 'Manali', 'Rajasthan'],
    highlights: [
      'Flight / train assistance & private local transfers',
      'Handpicked resorts & cultural experiences',
      '24/7 tour coordinator support throughout',
    ],
  },
  {
    id: 'international',
    category: 'International Tour',
    title: 'International Tours',
    badge: 'Global Horizons',
    duration: '5 – 10 Days',
    shortDescription:
      'Seamless overseas holidays with visa guidance, quality hotels, Indian & local meal options, and guided city tours.',
    image:
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80',
    destinations: ['Dubai', 'Singapore', 'Malaysia', 'Thailand', 'Maldives', 'Bali'],
    highlights: [
      'End-to-end visa & flight itinerary assistance',
      'Top attraction passes & multilingual guides',
      'Carefully paced schedules with leisure time',
    ],
  },
  {
    id: 'customized',
    category: 'Customized Tour',
    title: 'Customized Tours',
    badge: 'Bespoke Planning',
    duration: 'Flexible Duration',
    shortDescription:
      'Tailor-made private itineraries built around your dates, pace, hotel preferences, celebration milestones, and group size.',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
    destinations: [
      'Honeymoon Specials',
      'Family Luxury Getaway',
      'Corporate Group Retreat',
      'Spiritual & Heritage Trail',
    ],
    highlights: [
      '100% personalized pace & resort selection',
      'Dedicated travel planner from enquiry to return',
      'Special arrangements for anniversaries & groups',
    ],
  },
];

export const CATEGORY_DESTINATIONS = {
  'Local Tour': ['Ooty', 'Kodaikanal', 'Yercaud', 'Mahabalipuram', 'Other Local Destination'],
  'Domestic Tour': ['Kerala', 'Goa', 'Kashmir', 'Manali', 'Rajasthan', 'Other Domestic Destination'],
  'International Tour': [
    'Dubai',
    'Singapore',
    'Malaysia',
    'Thailand',
    'Maldives',
    'Bali',
    'Other International Destination',
  ],
  'Customized Tour': [
    'Honeymoon Specials',
    'Family Luxury Getaway',
    'Corporate Group Retreat',
    'Spiritual & Heritage Trail',
    'Custom Multi-Destination Plan',
  ],
  'Passport & Visa': [
    'New Passport Application',
    'Passport Renewal',
    'Tourist / Visit Visa',
    'Dubai / UAE Visa',
    'Singapore / Malaysia / Thailand Visa',
  ],
  'Cab & Car Rental': [
    'Airport Pickup & Drop',
    'Local City Sightseeing Cab',
    'Outstation Sedan / SUV',
    'Tempo Traveller / Coach',
  ],
  'Train Ticket Booking': [
    'Domestic Express / Sleeper / AC',
    'Family & Group Rail Booking',
    'Tatkal & Emergency Assistance',
    'Station Transfer + Train Package',
  ],
};

export const BOOKING_FACILITIES = [
  {
    id: 'passport-visa',
    category: 'Passport & Visa',
    defaultOption: 'Tourist / Visit Visa',
    title: 'Passport & Visa Assistance',
    subtitle: 'Hassle-free documentation & approvals',
    description:
      'Complete support for fresh passport applications, renewals, appointment scheduling, and tourist/visit visa processing for Dubai, Singapore, Malaysia, Thailand, and worldwide travel.',
    highlights: ['New & Renewal Passport Guidance', 'Global Tourist Visa Processing', 'Document Verification Support'],
    icon: 'FileCheck2',
  },
  {
    id: 'cabs',
    category: 'Cab & Car Rental',
    defaultOption: 'Outstation Sedan / SUV',
    title: 'Cab & Car Rentals',
    subtitle: 'Reliable local, airport & outstation rides',
    description:
      'Clean, comfortable AC sedans, Innova Crystas, SUVs, and Tempo Travellers with experienced drivers for airport transfers, temple circuits, corporate travel, and outstation holidays.',
    highlights: ['24/7 Airport Pickup & Drop', 'Local & Outstation Packages', 'Sedan, SUV & Tempo Travellers'],
    icon: 'CarFront',
  },
  {
    id: 'trains',
    category: 'Train Ticket Booking',
    defaultOption: 'Domestic Express / Sleeper / AC',
    title: 'Train Ticket Bookings',
    subtitle: 'Seamless domestic railway reservations',
    description:
      'Convenient rail ticketing assistance for Sleeper, 3AC, 2AC, 1AC, Vande Bharat, and group train journeys across India, coordinated smoothly with your tour itinerary.',
    highlights: ['Individual & Group Rail Tickets', 'Tatkal & Route Guidance', 'Station Pickup Coordination'],
    icon: 'TrainFront',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Safety & Comfort First',
    description:
      'Verified drivers, clean modern fleets, and reputable hotel partners ensure complete peace of mind for every traveller.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Transparent Planning',
    description:
      'Clear itinerary breakdowns with zero hidden surprises, tailored directly around your expectations and comfort level.',
    icon: 'Sparkles',
  },
  {
    title: '12+ Years of Experience',
    description:
      'Over a decade of organizing thousands of joyful local, national, and international group & private holidays.',
    icon: 'Award',
  },
  {
    title: 'Dedicated On-Trip Support',
    description:
      'Direct WhatsApp and phone assistance from departure until you arrive safely back home.',
    icon: 'Headphones',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Karthik & Priya Subramanian',
    trip: 'Maldives & Dubai Customized Tour',
    quote:
      'Every single transfer, hotel check-in, and sightseeing tour was handled effortlessly. We didn’t have to worry about a thing—truly felt like our journey was their responsibility.',
    rating: 5,
  },
  {
    name: 'Dr. Anandhi Rajesh',
    trip: 'Kerala Family Holiday (12 Travellers)',
    quote:
      'Travelling with elderly parents and kids can be challenging, but SS Holidays arranged an amazing AC tempo traveller, peaceful Munnar stays, and an unforgettable Alleppey houseboat.',
    rating: 5,
  },
  {
    name: 'Senthil Kumar & Team',
    trip: 'Singapore & Malaysia Group Tour',
    quote:
      'From visa guidance to Indian meals and Universal Studios passes, everything ran on time with warmth and professionalism. Highly recommend their international tour team!',
    rating: 5,
  },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Cordelia Cruise Group Expedition',
    location: 'Luxury Sea Cruise Tour',
    category: 'Cruise Tours',
    image: galleryCruiseGroup,
    portrait: false,
  },
  {
    id: 2,
    title: 'Sanctuary of Truth Heritage Visit',
    location: 'Pattaya, Thailand',
    category: 'International',
    image: gallerySanctuaryThailand,
    portrait: true,
  },
  {
    id: 3,
    title: 'Petronas Twin Towers Night Tour',
    location: 'Kuala Lumpur, Malaysia',
    category: 'International',
    image: galleryPetronasFamily,
    portrait: true,
  },
  {
    id: 4,
    title: 'Merdeka Square City Tour',
    location: 'Kuala Lumpur, Malaysia',
    category: 'International',
    image: galleryMerdekaMalaysia,
    portrait: false,
  },
  {
    id: 5,
    title: 'Hill Station Family & Group Tour',
    location: 'Western Ghats & Kerala',
    category: 'Group Tours',
    image: galleryHillStationGroup,
    portrait: false,
  },
  {
    id: 6,
    title: 'Kerala Houseboat Dining Experience',
    location: 'Alleppey Backwaters, Kerala',
    category: 'Group Tours',
    image: galleryHouseboatDining,
    portrait: false,
  },
  {
    id: 7,
    title: 'Kerala Backwaters Boat Ride',
    location: 'Alleppey, Kerala',
    category: 'Group Tours',
    image: galleryKeralaBoatRide,
    portrait: false,
  },
  {
    id: 8,
    title: 'Luxury AC Coach Group Departure',
    location: 'South India Tour Package',
    category: 'Group Tours',
    image: galleryTourBusGroup,
    portrait: false,
  },
  {
    id: 9,
    title: 'Happy Travellers En Route',
    location: 'Comfortable AC Tempo Traveller',
    category: 'Group Tours',
    image: galleryCoachInteriorGroup,
    portrait: false,
  },
  {
    id: 10,
    title: 'Ocean Horizon Cruise Moments',
    location: 'Arabian Sea Cruise',
    category: 'Cruise Tours',
    image: galleryCruiseOceanTrio,
    portrait: true,
  },
  {
    id: 11,
    title: 'Onboard Cruise Deck Memories',
    location: 'Cordelia Cruises',
    category: 'Cruise Tours',
    image: galleryCruiseDuo,
    portrait: true,
  },
  {
    id: 12,
    title: 'SS Holidays Cruise Voyage',
    location: 'High Seas Holiday Experience',
    category: 'Cruise Tours',
    image: galleryCruiseFounder,
    portrait: true,
  },
  {
    id: 13,
    title: 'SS Holidays Travel Desk',
    location: 'Crawford Colony, Tiruchirappalli',
    category: 'Our Office',
    image: galleryOfficeDesk,
    portrait: true,
  },
  {
    id: 14,
    title: 'Cordelia Cruise Ship Boarding',
    location: 'Port Dock Departure',
    category: 'Cruise Tours',
    image: galleryCruiseShipDock,
    portrait: true,
  },
];
