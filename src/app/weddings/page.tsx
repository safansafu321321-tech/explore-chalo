import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { images } from "@/config/images";
import { Container, Section } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { Heart, Users, Palette, Music } from "lucide-react";

export const metadata: Metadata = {
  title: "Destination Weddings",
  description:
    "Plan your dream destination wedding with Explore Chalo. Palace weddings in Udaipur, beach ceremonies in Goa, and luxury celebrations across the world.",
};

const services = [
  {
    icon: Heart,
    title: "Full Wedding Planning",
    description:
      "Venue selection, vendor coordination, timeline management, and day-of execution — we handle every detail.",
  },
  {
    icon: Users,
    title: "Guest Logistics",
    description:
      "Flights, accommodations, transfers, and welcome experiences for every guest. Seamless from arrival to farewell.",
  },
  {
    icon: Palette,
    title: "Design & Décor",
    description:
      "Custom themes, floral installations, lighting design, and stage décor that transforms venues into masterpieces.",
  },
  {
    icon: Music,
    title: "Entertainment & Catering",
    description:
      "Live performers, DJs, celebrity chefs, and curated menus that celebrate your heritage and taste.",
  },
];

const packages = [
  {
    name: "Intimate Celebration",
    guests: "Up to 50 guests",
    venues: "Goa, Kerala, Thailand",
    price: "From ₹15 Lakhs",
    includes: [
      "Venue & décor",
      "Photography & videography",
      "Guest accommodation (2 nights)",
      "Welcome dinner",
    ],
  },
  {
    name: "Grand Affair",
    guests: "50–200 guests",
    venues: "Udaipur, Jaipur, Dubai",
    price: "From ₹45 Lakhs",
    includes: [
      "Palace or luxury venue",
      "Multi-day celebrations",
      "Guest travel coordination",
      "Entertainment & catering",
      "Pre-wedding events",
    ],
  },
  {
    name: "Royal Extravaganza",
    guests: "200+ guests",
    venues: "Udaipur, Jaipur, International",
    price: "Custom pricing",
    includes: [
      "Heritage palace buyout",
      "Full production team",
      "International guest logistics",
      "Celebrity entertainment",
      "Post-wedding experiences",
    ],
  },
];

export default function WeddingsPage() {
  return (
    <>
      <section className="relative h-[80vh] min-h-[600px] flex items-end overflow-hidden">
        <Image
          src={images.weddings.hero}
          alt="Destination wedding"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 video-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-navy-950/20" />
        <Container className="relative z-10 pb-20 pt-32">
          <Badge variant="outline" className="mb-6">
            <Heart size={12} className="mr-1" />
            Destination Weddings
          </Badge>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-cream-50 max-w-4xl leading-[0.95]">
            Where love meets
            <span className="text-gradient-gold"> legend</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-cream-50/70 max-w-2xl">
            From royal palaces to sun-kissed beaches — we orchestrate weddings
            that become family folklore.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-display text-4xl md:text-5xl text-navy-900 mb-6">
              Every celebration, meticulously crafted
            </h2>
            <p className="text-muted text-lg">
              Our wedding specialists have orchestrated over 500 destination
              celebrations. We don&apos;t do templates — every wedding is a
              one-of-a-kind production.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="p-8 rounded-2xl bg-cream-100 hover:bg-cream-200 transition-colors duration-500 group"
              >
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mb-6 group-hover:bg-gold-500/20 transition-colors">
                  <service.icon size={22} className="text-gold-600" />
                </div>
                <h3 className="font-display text-xl text-navy-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-navy-950">
        <Container>
          <h2 className="font-display text-4xl md:text-5xl text-cream-50 text-center mb-16">
            Wedding packages
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <div
                key={pkg.name}
                className={`p-8 rounded-2xl border transition-all duration-500 ${
                  i === 1
                    ? "bg-gold-500/10 border-gold-500/30 scale-105"
                    : "bg-navy-800/50 border-navy-700 hover:border-gold-500/20"
                }`}
              >
                <h3 className="font-display text-2xl text-cream-50 mb-2">
                  {pkg.name}
                </h3>
                <p className="text-gold-400 text-sm mb-1">{pkg.guests}</p>
                <p className="text-cream-50/50 text-sm mb-6">{pkg.venues}</p>
                <p className="font-display text-3xl text-gold-400 mb-6">
                  {pkg.price}
                </p>
                <ul className="space-y-3 mb-8">
                  {pkg.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-cream-50/70"
                    >
                      <span className="w-1 h-1 rounded-full bg-gold-500" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <MagneticButton
                    variant={i === 1 ? "primary" : "secondary"}
                    className="w-full"
                  >
                    Enquire Now
                  </MagneticButton>
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {[
          images.weddings.udaipur,
          images.weddings.goa,
          images.weddings.jaipur,
          images.weddings.thailand,
        ].map((img, i) => (
          <div key={i} className="relative aspect-square overflow-hidden">
            <Image
              src={img}
              alt="Wedding venue"
              fill
              className="object-cover hover:scale-110 transition-transform duration-700"
              sizes="25vw"
            />
          </div>
        ))}
      </div>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-display text-4xl text-navy-900 mb-4">
                Begin planning your celebration
              </h2>
              <p className="text-muted text-lg leading-relaxed mb-8">
                Share your vision — guest count, preferred dates, dream venue —
                and our wedding specialists will craft a proposal within 72
                hours.
              </p>
              <div className="space-y-4 text-sm text-navy-900">
                <p className="flex items-center gap-3">
                  <Users size={18} className="text-gold-500" />
                  Dedicated wedding coordinator assigned
                </p>
                <p className="flex items-center gap-3">
                  <Heart size={18} className="text-gold-500" />
                  Complimentary venue scouting trip
                </p>
              </div>
            </div>
            <EnquiryForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
