import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { images } from "@/config/images";
import { eventServices } from "@/config/navigation";
import { Container, Section } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  Heart,
  Building2,
  Users,
  Music,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Event Services",
  description:
    "Destination weddings, corporate events, guest management, artists, and sound & lighting — Explore Chalo creates unforgettable celebrations.",
};

const icons = [Heart, Building2, Users, Music, Lightbulb];

export default function EventsPage() {
  return (
    <>
      <section className="relative h-[60vh] min-h-[480px] flex items-end overflow-hidden">
        <Image
          src={images.weddings.hero}
          alt="Event services"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 video-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 to-transparent" />
        <Container className="relative z-10 pb-16 pt-32">
          <Badge variant="outline" className="mb-4">
            Events
          </Badge>
          <h1 className="font-display text-5xl md:text-7xl text-cream-50 max-w-3xl leading-tight">
            Celebrations that <span className="text-gradient-gold">live forever</span>
          </h1>
          <p className="mt-4 text-lg text-cream-50/70 max-w-xl">
            Weddings, corporate events, and world-class production — orchestrated
            with precision and passion.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eventServices.map((service, i) => {
              const Icon = icons[i];
              return (
                <Link
                  key={service.href}
                  href={service.href}
                  className="group p-8 rounded-2xl bg-cream-100 hover:bg-navy-900 border border-cream-200 hover:border-navy-900 transition-all duration-500 card-lift"
                >
                  <div className="w-12 h-12 rounded-full bg-gold-500/10 group-hover:bg-gold-500/20 flex items-center justify-center mb-6 transition-colors">
                    <Icon size={22} className="text-gold-600 group-hover:text-gold-400" />
                  </div>
                  <h2 className="font-display text-2xl text-navy-900 group-hover:text-cream-50 mb-2 transition-colors">
                    {service.label}
                  </h2>
                  <p className="text-muted group-hover:text-cream-50/60 text-sm leading-relaxed mb-4 transition-colors">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.15em] text-gold-600 group-hover:text-gold-400 transition-colors">
                    Learn more
                    <ArrowUpRight size={14} />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section className="bg-cream-100">
        <Container>
          <div className="text-center">
            <h2 className="font-display text-3xl text-navy-900 mb-4">
              Planning a celebration?
            </h2>
            <p className="text-muted mb-8 max-w-lg mx-auto">
              Share your vision — we&apos;ll craft a proposal within 72 hours.
            </p>
            <Link href="/contact">
              <MagneticButton size="lg">Start Planning</MagneticButton>
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
