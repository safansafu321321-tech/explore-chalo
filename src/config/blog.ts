import { images } from "./images";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "ultimate-goa-travel-guide-2026",
    title: "The Ultimate Goa Travel Guide for 2026",
    excerpt:
      "From hidden beaches to the best shacks — everything you need for a perfect Goa getaway, curated by our travel experts.",
    category: "Travel Tips",
    date: "2026-05-12",
    readTime: "8 min read",
    image: images.packages.goa,
    author: "Explore Chalo Team",
  },
  {
    slug: "destination-wedding-udaipur",
    title: "Why Udaipur Is India's Premier Wedding Destination",
    excerpt:
      "Palace venues, royal hospitality, and timeless romance — discover why couples choose the City of Lakes for their big day.",
    category: "Weddings",
    date: "2026-04-28",
    readTime: "6 min read",
    image: images.weddings.udaipur,
    author: "Explore Chalo Events",
  },
  {
    slug: "visa-tips-schengen-2026",
    title: "Schengen Visa Tips: What You Need to Know in 2026",
    excerpt:
      "Updated requirements, documentation checklists, and insider advice to maximize your approval chances.",
    category: "Visa Guide",
    date: "2026-04-15",
    readTime: "10 min read",
    image: images.destinations.switzerland.card,
    author: "Explore Chalo Visa Desk",
  },
  {
    slug: "corporate-offsite-destinations",
    title: "Top 5 Destinations for Corporate Offsites in India",
    excerpt:
      "Inspire your team with stunning venues that blend productivity and relaxation — from Rishikesh to Lonavala.",
    category: "Corporate",
    date: "2026-03-30",
    readTime: "5 min read",
    image: images.about.office,
    author: "Explore Chalo Corporate",
  },
  {
    slug: "maldives-honeymoon-planning",
    title: "Planning the Perfect Maldives Honeymoon",
    excerpt:
      "Overwater villas, private dining, and sunset cruises — a step-by-step guide to your dream honeymoon.",
    category: "Honeymoon",
    date: "2026-03-18",
    readTime: "7 min read",
    image: images.destinations.maldives.card,
    author: "Explore Chalo Team",
  },
  {
    slug: "kashmir-summer-itinerary",
    title: "Kashmir in Summer: A 5-Day Itinerary",
    excerpt:
      "Dal Lake houseboats, Gulmarg meadows, and Pahalgam valleys — experience Kashmir at its most breathtaking.",
    category: "Itineraries",
    date: "2026-02-22",
    readTime: "9 min read",
    image: images.packages.kashmir,
    author: "Explore Chalo Team",
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
