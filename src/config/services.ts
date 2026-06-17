import { images } from "./images";

export interface ServiceDetail {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  heroImage: string;
  features: string[];
  highlights: { title: string; description: string }[];
  cta: string;
}

export const travelServiceDetails: Record<string, ServiceDetail> = {
  "holiday-packages": {
    slug: "holiday-packages",
    title: "Holiday Packages",
    tagline: "Domestic & International",
    description:
      "Customized itineraries crafted around your pace, preferences, and budget. From weekend getaways to month-long world tours — every journey is uniquely yours.",
    heroImage: images.destinations.bali.hero,
    features: [
      "Fully customized itineraries",
      "Domestic & international destinations",
      "Group & family packages",
      "Honeymoon & anniversary specials",
      "All-inclusive options available",
      "Dedicated travel coordinator",
    ],
    highlights: [
      {
        title: "Curated Experiences",
        description: "Hand-picked hotels, activities, and dining — no generic tour packages.",
      },
      {
        title: "Flexible Planning",
        description: "Modify dates, add destinations, or upgrade accommodations anytime.",
      },
      {
        title: "Best Price Guarantee",
        description: "We match or beat any comparable quote from authorized agents.",
      },
    ],
    cta: "Get Custom Itinerary",
  },
  flights: {
    slug: "flights",
    title: "Flight Booking",
    tagline: "All Major Airlines",
    description:
      "Access live fares from GDS systems, consolidator APIs, and direct airline partnerships. Domestic, international, and multi-city bookings with instant confirmation.",
    heroImage: images.hero.poster,
    features: [
      "GDS integration (Amadeus / Sabre)",
      "Consolidator API access (TBO Holidays)",
      "Direct airline partnerships",
      "Multi-city & open-jaw bookings",
      "Group fare negotiations",
      "24/7 rebooking support",
    ],
    highlights: [
      {
        title: "Live Fares",
        description: "Real-time pricing from multiple sources — always the best available rate.",
      },
      {
        title: "Instant Ticketing",
        description: "E-tickets issued immediately upon payment confirmation.",
      },
      {
        title: "Flexible Changes",
        description: "Date changes, cancellations, and upgrades handled by our team.",
      },
    ],
    cta: "Search Flights",
  },
  hotels: {
    slug: "hotels",
    title: "Hotel Booking",
    tagline: "Budget to Luxury",
    description:
      "From boutique homestays to five-star resorts — we secure the best rates across 500,000+ properties worldwide with exclusive agent discounts.",
    heroImage: images.destinations.maldives.hero,
    features: [
      "500,000+ properties worldwide",
      "Budget to 5-star luxury",
      "Exclusive agent rates",
      "Free cancellation options",
      "Honeymoon & suite upgrades",
      "Verified guest reviews",
    ],
    highlights: [
      {
        title: "Personally Vetted",
        description: "Our team inspects properties before recommending them to clients.",
      },
      {
        title: "Price Match",
        description: "Found a lower rate? We'll match it or refund the difference.",
      },
      {
        title: "Special Requests",
        description: "Room upgrades, early check-in, celebrations — we arrange it all.",
      },
    ],
    cta: "Find Hotels",
  },
  cabs: {
    slug: "cabs",
    title: "Cabs & Transfers",
    tagline: "Airport, Local & Outstation",
    description:
      "Reliable, comfortable transfers for every leg of your journey. Airport pickups, city tours, and inter-city travel with professional chauffeurs.",
    heroImage: images.destinations.dubai.card,
    features: [
      "Airport pickup & drop",
      "Local city sightseeing",
      "Outstation round trips",
      "Luxury & economy fleet",
      "GPS-tracked vehicles",
      "Meet & greet service",
    ],
    highlights: [
      {
        title: "On-Time Guarantee",
        description: "Flight tracking ensures your driver is waiting when you land.",
      },
      {
        title: "Verified Drivers",
        description: "Background-checked, professionally trained chauffeurs.",
      },
      {
        title: "Transparent Pricing",
        description: "Fixed fares quoted upfront — no surge pricing surprises.",
      },
    ],
    cta: "Book Transfer",
  },
  "passport-assistance": {
    slug: "passport-assistance",
    title: "Passport Assistance",
    tagline: "New & Renewal Applications",
    description:
      "Navigate passport applications with confidence. We handle documentation, appointment booking, and follow-ups for new passports and renewals.",
    heroImage: images.about.office,
    features: [
      "New passport applications",
      "Renewal & reissue",
      "Document verification",
      "Appointment booking",
      "Tatkal (urgent) processing",
      "Status tracking & follow-up",
    ],
    highlights: [
      {
        title: "Error-Free Applications",
        description: "We review every document to prevent rejections and delays.",
      },
      {
        title: "Fast-Track Options",
        description: "Tatkal appointments secured for urgent travel needs.",
      },
      {
        title: "End-to-End Support",
        description: "From form filling to passport delivery — we manage everything.",
      },
    ],
    cta: "Apply for Passport",
  },
  "visa-assistance": {
    slug: "visa-assistance",
    title: "Visa Assistance",
    tagline: "Tourist, Business & Group",
    description:
      "Expert visa processing for 50+ countries. Tourist, business, student, and group visas with high approval rates and transparent timelines.",
    heroImage: images.destinations.switzerland.hero,
    features: [
      "50+ countries covered",
      "Tourist & business visas",
      "Group visa processing",
      "Document preparation",
      "Interview coaching",
      "Express processing available",
    ],
    highlights: [
      {
        title: "High Approval Rate",
        description: "Meticulous documentation gives you the best chance of approval.",
      },
      {
        title: "Clear Timelines",
        description: "Know exactly when to expect your visa — no guesswork.",
      },
      {
        title: "Expert Guidance",
        description: "Country-specific advice from our experienced visa consultants.",
      },
    ],
    cta: "Apply for Visa",
  },
};

export const eventServiceDetails: Record<string, ServiceDetail> = {
  corporate: {
    slug: "corporate",
    title: "Corporate Events",
    tagline: "Conferences & Product Launches",
    description:
      "Elevate your brand with professionally managed corporate events. Conferences, seminars, team offsites, and product launches executed with precision.",
    heroImage: images.about.team,
    features: [
      "Conference & seminar planning",
      "Product launch events",
      "Team offsite coordination",
      "Venue & AV management",
      "Delegate registration",
      "Branding & collateral",
    ],
    highlights: [
      {
        title: "Brand-Aligned",
        description: "Every detail reflects your corporate identity and objectives.",
      },
      {
        title: "Seamless Logistics",
        description: "Travel, accommodation, and scheduling for hundreds of delegates.",
      },
      {
        title: "ROI Focused",
        description: "Events designed to deliver measurable business outcomes.",
      },
    ],
    cta: "Plan Corporate Event",
  },
  "guest-management": {
    slug: "guest-management",
    title: "Guest Management",
    tagline: "Travel, Stay & Hospitality",
    description:
      "End-to-end guest management for weddings and corporate events. Flights, hotels, transfers, welcome experiences, and on-ground hospitality.",
    heroImage: images.weddings.goa,
    features: [
      "Guest flight bookings",
      "Hotel block reservations",
      "Airport transfers",
      "Welcome kits & hampers",
      "RSVP & seating management",
      "On-ground concierge",
    ],
    highlights: [
      {
        title: "Stress-Free Hosting",
        description: "Your guests arrive relaxed — we handle every travel detail.",
      },
      {
        title: "Group Coordination",
        description: "Manage 50 to 500+ guests with centralized communication.",
      },
      {
        title: "VIP Treatment",
        description: "Special arrangements for elders, VIPs, and international guests.",
      },
    ],
    cta: "Manage Your Guests",
  },
  artists: {
    slug: "artists",
    title: "Artists Management",
    tagline: "Celebrities, DJs & Performers",
    description:
      "Book the perfect entertainment for your event. Bollywood celebrities, international DJs, live bands, and cultural performers — all managed end-to-end.",
    heroImage: images.weddings.jaipur,
    features: [
      "Celebrity bookings",
      "DJ & live band arrangements",
      "Cultural performers",
      "Contract & logistics management",
      "Technical rider coordination",
      "Backup artist options",
    ],
    highlights: [
      {
        title: "Curated Roster",
        description: "Access to verified artists across genres and budget ranges.",
      },
      {
        title: "Full Management",
        description: "Contracts, travel, accommodation, and performance logistics.",
      },
      {
        title: "Event-Matched",
        description: "We recommend artists that fit your event vibe and audience.",
      },
    ],
    cta: "Book Artists",
  },
  "sound-lighting": {
    slug: "sound-lighting",
    title: "Sound & Lighting",
    tagline: "Stage, LED Walls & Effects",
    description:
      "Transform any venue into a spectacle. Professional sound systems, intelligent lighting, LED walls, pyrotechnics, and special effects for unforgettable events.",
    heroImage: images.weddings.thailand,
    features: [
      "Professional sound systems",
      "Intelligent stage lighting",
      "LED walls & projection mapping",
      "Special effects & pyrotechnics",
      "Stage design & setup",
      "Technical crew on-site",
    ],
    highlights: [
      {
        title: "Production Quality",
        description: "Concert-grade equipment for events of any scale.",
      },
      {
        title: "Creative Design",
        description: "Custom lighting programs synced to your event timeline.",
      },
      {
        title: "Reliable Execution",
        description: "Experienced technicians ensure zero technical failures.",
      },
    ],
    cta: "Get Production Quote",
  },
};

export const galleryImages = [
  { src: images.weddings.udaipur, category: "Weddings", title: "Palace Wedding, Udaipur" },
  { src: images.weddings.goa, category: "Weddings", title: "Beach Ceremony, Goa" },
  { src: images.weddings.jaipur, category: "Weddings", title: "Heritage Venue, Jaipur" },
  { src: images.weddings.thailand, category: "Weddings", title: "Tropical Wedding, Thailand" },
  { src: images.destinations.maldives.card, category: "Travel", title: "Maldives Escape" },
  { src: images.destinations.bali.card, category: "Travel", title: "Bali Retreat" },
  { src: images.destinations.dubai.card, category: "Travel", title: "Dubai Skyline" },
  { src: images.packages.goa, category: "Travel", title: "Goa Beaches" },
  { src: images.packages.kashmir, category: "Travel", title: "Kashmir Valley" },
  { src: images.destinations.switzerland.card, category: "Travel", title: "Swiss Alps" },
  { src: images.about.team, category: "Corporate", title: "Corporate Offsite" },
  { src: images.about.office, category: "Corporate", title: "Conference Setup" },
] as const;

export const bookingWorkflow = [
  { step: "01", title: "Search", description: "Enter your travel details — destination, dates, and preferences." },
  { step: "02", title: "API Connect", description: "We query GDS, consolidators, and airline systems for live fares." },
  { step: "03", title: "Live Fares", description: "Compare real-time pricing and select the best option for you." },
  { step: "04", title: "Book & Pay", description: "Secure payment with instant confirmation and e-ticket delivery." },
  { step: "05", title: "Ticket Issued", description: "Receive your e-ticket and travel documents via email." },
] as const;
