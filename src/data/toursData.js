import heroParadiseImg from '../assets/hero-paradise.jpg';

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
    title: 'Misty Tea Plantations of Ooty',
    location: 'Ooty, Tamil Nadu',
    category: 'Local',
    image:
      'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1000&q=80',
    tall: true,
  },
  {
    id: 2,
    title: 'Alleppey Sunset Houseboat Cruise',
    location: 'Kerala Backwaters',
    category: 'Domestic',
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80',
    tall: false,
  },
  {
    id: 3,
    title: 'Golden Skyline Over Downtown Dubai',
    location: 'Dubai, UAE',
    category: 'International',
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80',
    tall: false,
  },
  {
    id: 4,
    title: 'Happy Travellers at Mountain Ridge',
    location: 'Manali Group Expedition',
    category: 'Group Memories',
    image:
      'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=1000&q=80',
    tall: true,
  },
  {
    id: 5,
    title: 'Marina Bay & Supertrees Twilight',
    location: 'Singapore',
    category: 'International',
    image:
      'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=80',
    tall: false,
  },
  {
    id: 6,
    title: 'Shore Temple Heritage Coastline',
    location: 'Mahabalipuram, Tamil Nadu',
    category: 'Local',
    image:
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1000&q=80',
    tall: false,
  },
  {
    id: 7,
    title: 'Royal Palaces & Desert Glow',
    location: 'Jaipur & Udaipur, Rajasthan',
    category: 'Domestic',
    image:
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=80',
    tall: true,
  },
  {
    id: 8,
    title: 'Overwater Lagoon Villas',
    location: 'Maldives Retreat',
    category: 'International',
    image:
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1000&q=80',
    tall: false,
  },
  {
    id: 9,
    title: 'Dal Lake Shikara Serenity',
    location: 'Srinagar, Kashmir',
    category: 'Domestic',
    image:
      'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1000&q=80',
    tall: false,
  },
  {
    id: 10,
    title: 'Friends Celebrating Summit Views',
    location: 'Kodaikanal Weekend Group',
    category: 'Group Memories',
    image:
      'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1000&q=80',
    tall: true,
  },
  {
    id: 11,
    title: 'Tropical Beaches & Limestone Bays',
    location: 'Phuket & Krabi, Thailand',
    category: 'International',
    image:
      'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1000&q=80',
    tall: false,
  },
  {
    id: 12,
    title: 'Family Sunset Walk by the Sea',
    location: 'South Goa Coastline',
    category: 'Group Memories',
    image:
      'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=80',
    tall: false,
  },
  {
    id: 13,
    title: 'Emerald Lake & Pine Woods',
    location: 'Yercaud Hills, Tamil Nadu',
    category: 'Local',
    image:
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
    tall: true,
  },
  {
    id: 14,
    title: 'Misty Waterfall Valley Trail',
    location: 'Kodaikanal, Tamil Nadu',
    category: 'Local',
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80',
    tall: false,
  },
  {
    id: 15,
    title: 'Snow-Capped Himalayan Peaks',
    location: 'Solang Valley, Manali',
    category: 'Domestic',
    image:
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=80',
    tall: true,
  },
  {
    id: 16,
    title: 'Palm-Lined Golden Beaches',
    location: 'North Goa, India',
    category: 'Domestic',
    image:
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80',
    tall: false,
  },
  {
    id: 17,
    title: 'Munnar Sunrise Over Tea Hills',
    location: 'Munnar, Kerala',
    category: 'Domestic',
    image:
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1000&q=80',
    tall: false,
  },
  {
    id: 18,
    title: 'Petronas Twin Towers Night Glow',
    location: 'Kuala Lumpur, Malaysia',
    category: 'International',
    image:
      'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1000&q=80',
    tall: true,
  },
  {
    id: 19,
    title: 'Sacred Temple & Ocean Cliffs',
    location: 'Uluwatu, Bali',
    category: 'International',
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
    tall: false,
  },
  {
    id: 20,
    title: 'Arabian Desert Sunset Safari',
    location: 'Dubai Desert Conservation, UAE',
    category: 'International',
    image:
      'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&w=1000&q=80',
    tall: false,
  },
  {
    id: 21,
    title: 'Joyful Group Boating Adventure',
    location: 'Alleppey Family Tour',
    category: 'Group Memories',
    image:
      'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1000&q=80',
    tall: true,
  },
  {
    id: 22,
    title: 'Friends Road Trip Along Scenic Roads',
    location: 'Nilgiris Custom Tour',
    category: 'Group Memories',
    image:
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80',
    tall: false,
  },
];
