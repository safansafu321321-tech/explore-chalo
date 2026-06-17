"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { galleryImages } from "@/config/services";
import { Container, Section } from "@/components/ui/Container";
import { TextReveal } from "@/components/ui/TextReveal";
import { Badge } from "@/components/ui/Badge";
import { MagneticButton } from "@/components/ui/MagneticButton";

const eventImages = galleryImages.filter((img) => img.category === "Weddings").slice(0, 4);

export function EventsWeCreate() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".event-photo", {
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-[var(--space-section)] bg-navy-950 overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <Badge variant="outline" className="mb-4">
              Events
            </Badge>
            <TextReveal
              as="h2"
              className="font-display text-4xl md:text-5xl text-cream-50 leading-tight mb-4"
            >
              Events we create
            </TextReveal>
            <p className="text-cream-50/60 text-lg leading-relaxed mb-6">
              From fairy-tale weddings to high-energy concerts and corporate
              galas — we bring your vision to life with world-class production.
            </p>
            <Link href="/events">
              <MagneticButton variant="secondary">Explore Events</MagneticButton>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {eventImages.map((img, i) => (
              <div
                key={img.title}
                className={`event-photo relative rounded-xl overflow-hidden ${
                  i === 0 ? "col-span-2 aspect-[2/1]" : "aspect-square"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs text-cream-50/80">
                  {img.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
