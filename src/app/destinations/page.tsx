import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { images } from "@/config/images";
import { Container, Section } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { ArrowUpRight, MapPin, Calendar, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore handpicked luxury destinations — Maldives, Switzerland, Bali, Dubai, and beyond. Bespoke itineraries crafted by Explore Chalo.",
};

const destinations = [
  {
    id: "maldives",
    name: "Maldives",
    region: "Indian Ocean",
    description:
      "Crystal lagoons, overwater villas, and private island exclusivity. The definitive honeymoon and anniversary destination.",
    image: images.destinations.maldives.hero,
    duration: "5–7 nights",
    price: "From ₹1,85,000",
    highlights: ["Overwater villas", "Private dining", "Snorkelling & diving"],
  },
  {
    id: "switzerland",
    name: "Switzerland",
    region: "Europe",
    description:
      "Alpine grandeur meets refined European culture. Glacier Express, lakeside chalets, and Michelin-starred mountain dining.",
    image: images.destinations.switzerland.hero,
    duration: "7–10 nights",
    price: "From ₹2,40,000",
    highlights: ["Glacier Express", "Lake Geneva", "Alpine hiking"],
  },
  {
    id: "bali",
    name: "Bali",
    region: "Southeast Asia",
    description:
      "Ancient temples, emerald rice terraces, and world-class wellness retreats on the Island of the Gods.",
    image: images.destinations.bali.hero,
    duration: "5–8 nights",
    price: "From ₹95,000",
    highlights: ["Ubud retreats", "Beach clubs", "Temple tours"],
  },
  {
    id: "dubai",
    name: "Dubai",
    region: "Middle East",
    description:
      "Futuristic skylines, desert safaris, and unparalleled luxury shopping in the crossroads of East and West.",
    image: images.destinations.dubai.hero,
    duration: "4–6 nights",
    price: "From ₹1,20,000",
    highlights: ["Burj Khalifa", "Desert camp", "Luxury malls"],
  },
  {
    id: "kerala",
    name: "Kerala",
    region: "South India",
    description:
      "Backwater houseboats, Ayurvedic spas, and lush hill stations in God's own country.",
    image: images.destinations.kerala.hero,
    duration: "4–7 nights",
    price: "From ₹65,000",
    highlights: ["Houseboat cruise", "Ayurveda", "Munnar hills"],
  },
  {
    id: "paris",
    name: "Paris",
    region: "Europe",
    description:
      "The eternal city of light — art, gastronomy, and romance along the Seine.",
    image: images.destinations.paris.hero,
    duration: "5–7 nights",
    price: "From ₹1,75,000",
    highlights: ["Louvre private tour", "Seine cruise", "Michelin dining"],
  },
];

export default function DestinationsPage() {
  return (
    <>
      <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
        <Image
          src={images.destinations.maldives.hero}
          alt="Luxury destinations"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 video-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-transparent" />
        <Container className="relative z-10 pb-16 pt-32">
          <Badge variant="outline" className="mb-6">
            Destinations
          </Badge>
          <h1 className="font-display text-5xl md:text-7xl text-cream-50 max-w-3xl leading-tight">
            Curated corners of the world
          </h1>
          <p className="mt-4 text-lg text-cream-50/70 max-w-xl">
            Every destination personally vetted. Every itinerary uniquely yours.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="space-y-24">
            {destinations.map((dest, i) => (
              <article
                key={dest.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  i % 2 === 1 ? "lg:direction-rtl" : ""
                }`}
              >
                <div
                  className={`relative aspect-[4/3] rounded-2xl overflow-hidden card-lift ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <p className="text-gold-600 text-xs uppercase tracking-[0.2em] mb-3">
                    {dest.region}
                  </p>
                  <h2 className="font-display text-4xl md:text-5xl text-navy-900 mb-4">
                    {dest.name}
                  </h2>
                  <p className="text-muted text-lg leading-relaxed mb-6">
                    {dest.description}
                  </p>
                  <div className="flex flex-wrap gap-6 mb-6 text-sm text-navy-900">
                    <span className="flex items-center gap-2">
                      <Calendar size={16} className="text-gold-500" />
                      {dest.duration}
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin size={16} className="text-gold-500" />
                      {dest.region}
                    </span>
                    <span className="flex items-center gap-2 font-medium">
                      {dest.price}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {dest.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-3 py-1 text-xs uppercase tracking-wider bg-cream-100 rounded-full text-navy-900"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                  <Link href="/contact">
                    <MagneticButton variant="ghost">
                      Plan {dest.name} Trip
                      <ArrowUpRight size={16} />
                    </MagneticButton>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-cream-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-4xl text-navy-900 mb-4">
                Can&apos;t find your destination?
              </h2>
              <p className="text-muted text-lg leading-relaxed">
                We craft bespoke itineraries to 48 countries. Tell us where you
                dream of going — our travel architects will make it happen.
              </p>
            </div>
            <EnquiryForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
