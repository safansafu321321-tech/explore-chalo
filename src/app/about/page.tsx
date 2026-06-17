import type { Metadata } from "next";
import Image from "next/image";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";
import { Container, Section } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { CharReveal } from "@/components/ui/CharReveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Explore Chalo — luxury travel curators with 15+ years of crafting bespoke journeys across 48 countries.",
};

const values = [
  {
    title: "Bespoke, Always",
    description:
      "No off-the-shelf packages. Every itinerary is designed from scratch around your preferences, pace, and passions.",
  },
  {
    title: "Personally Vetted",
    description:
      "Our team visits every hotel, resort, and experience we recommend. If we wouldn't stay there, we won't send you.",
  },
  {
    title: "End-to-End Care",
    description:
      "From visa assistance to 24/7 concierge support on the ground — we're with you at every step of the journey.",
  },
  {
    title: "Transparent Pricing",
    description:
      "No hidden fees, no surprise charges. Detailed proposals with clear breakdowns before you commit.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-40 pb-20 bg-navy-950 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src={images.about.team}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <Container className="relative z-10">
          <Badge variant="outline" className="mb-6">
            Our Story
          </Badge>
          <h1 className="font-display text-5xl md:text-7xl text-cream-50 max-w-4xl leading-tight">
            <CharReveal text="Crafting journeys" as="span" className="block" />
            <CharReveal
              text="since 2009"
              as="span"
              className="block text-gradient-gold"
              delay={0.2}
            />
          </h1>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={images.about.team}
                alt="Explore Chalo team"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-navy-900 mb-6">
                Born from a belief that travel should transform, not merely
                transport
              </h2>
              <div className="space-y-4 text-muted text-lg leading-relaxed">
                <p>
                  Explore Chalo began in Mumbai with a simple conviction: luxury
                  travel isn&apos;t about thread counts and infinity pools — it&apos;s
                  about moments that change you. A sunrise over the Swiss Alps.
                  A vow exchanged in a Rajasthani palace. A child&apos;s first
                  glimpse of the ocean.
                </p>
                <p>
                  Over 15 years and 12,000 journeys, we&apos;ve grown from a
                  boutique agency into one of India&apos;s most trusted luxury travel
                  brands — without ever compromising the personal touch that
                  defined us from day one.
                </p>
                <p>
                  Today, our team of 40 travel architects, wedding specialists,
                  and on-ground concierges operate across 48 countries, but every
                  client still gets a dedicated planner who knows their name,
                  their preferences, and their dreams.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-cream-100">
        <Container>
          <h2 className="font-display text-4xl text-navy-900 text-center mb-16">
            What we stand for
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, i) => (
              <div
                key={value.title}
                className="p-8 rounded-2xl bg-white border border-cream-200"
              >
                <span className="font-display text-5xl text-gold-500/20">
                  0{i + 1}
                </span>
                <h3 className="font-display text-2xl text-navy-900 mt-2 mb-3">
                  {value.title}
                </h3>
                <p className="text-muted leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-navy-900">
        <Container>
          <div className="text-center">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {siteConfig.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-4xl md:text-5xl text-gold-400 mb-2">
                    {stat.value}
                  </p>
                  <p className="text-sm uppercase tracking-[0.15em] text-cream-50/50">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
