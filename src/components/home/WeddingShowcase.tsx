"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { images } from "@/config/images";
import { Container } from "@/components/ui/Container";
import { TextReveal } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Heart } from "lucide-react";

const venues = [
  {
    name: "Udaipur Palaces",
    location: "Rajasthan, India",
    image: images.weddings.udaipur,
    guests: "50–300 guests",
  },
  {
    name: "Goa Beachfront",
    location: "Goa, India",
    image: images.weddings.goa,
    guests: "30–150 guests",
  },
  {
    name: "Jaipur Heritage",
    location: "Rajasthan, India",
    image: images.weddings.jaipur,
    guests: "100–500 guests",
  },
  {
    name: "Thai Paradise",
    location: "Phuket, Thailand",
    image: images.weddings.thailand,
    guests: "20–200 guests",
  },
];

export function WeddingShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".wedding-card", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".wedding-grid",
          start: "top 80%",
        },
      });

      gsap.from(".wedding-feature", {
        x: -60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".wedding-feature",
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-[var(--space-section)] bg-cream-100 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold-500/5 to-transparent pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-20">
          <div className="wedding-feature relative aspect-[3/4] rounded-2xl overflow-hidden">
            <Image
              src={images.weddings.hero}
              alt="Destination wedding"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="flex items-center gap-2 text-gold-400 mb-3">
                <Heart size={16} fill="currentColor" />
                <span className="text-xs uppercase tracking-[0.2em]">
                  Destination Weddings
                </span>
              </div>
              <p className="font-display text-2xl text-cream-50">
                &ldquo;Every detail orchestrated. Every moment unforgettable.&rdquo;
              </p>
            </div>
          </div>

          <div>
            <TextReveal
              as="h2"
              className="font-display text-4xl md:text-5xl lg:text-6xl text-navy-900 leading-tight mb-6"
            >
              Your love story deserves a masterpiece setting
            </TextReveal>
            <p className="text-muted text-lg leading-relaxed mb-8 max-w-lg">
              From royal palaces in Rajasthan to pristine beaches in Thailand, we
              transform wedding dreams into cinematic celebrations. Full-service
              planning, guest logistics, and flawless execution — so you can
              simply be present.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                "End-to-end wedding planning & coordination",
                "Guest travel & accommodation management",
                "Custom décor, catering & entertainment",
                "Pre & post-wedding experiences",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-navy-900"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/weddings">
              <MagneticButton variant="ghost" size="lg">
                Plan Your Wedding
              </MagneticButton>
            </Link>
          </div>
        </div>

        <div className="wedding-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {venues.map((venue) => (
            <Link
              key={venue.name}
              href="/weddings"
              className="wedding-card group relative aspect-[3/4] rounded-xl overflow-hidden card-lift"
            >
              <Image
                src={venue.image}
                alt={venue.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-gold-400 text-xs uppercase tracking-[0.15em] mb-1">
                  {venue.location}
                </p>
                <h3 className="font-display text-xl text-cream-50 mb-1">
                  {venue.name}
                </h3>
                <p className="text-cream-50/50 text-sm">{venue.guests}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
