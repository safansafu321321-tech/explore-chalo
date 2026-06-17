"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { images } from "@/config/images";
import { Container, Section } from "@/components/ui/Container";
import { TextReveal } from "@/components/ui/TextReveal";
import { Badge } from "@/components/ui/Badge";
import { ArrowUpRight } from "lucide-react";

const destinations = [
  {
    id: "maldives",
    name: "Maldives",
    tagline: "Overwater sanctuaries",
    image: images.destinations.maldives.card,
    price: "From ₹1,85,000",
  },
  {
    id: "switzerland",
    name: "Switzerland",
    tagline: "Alpine elegance",
    image: images.destinations.switzerland.card,
    price: "From ₹2,40,000",
  },
  {
    id: "bali",
    name: "Bali",
    tagline: "Island of the gods",
    image: images.destinations.bali.card,
    price: "From ₹95,000",
  },
  {
    id: "dubai",
    name: "Dubai",
    tagline: "Desert opulence",
    image: images.destinations.dubai.card,
    price: "From ₹1,20,000",
  },
  {
    id: "kerala",
    name: "Kerala",
    tagline: "God's own country",
    image: images.destinations.kerala.card,
    price: "From ₹65,000",
  },
  {
    id: "paris",
    name: "Paris",
    tagline: "City of light",
    image: images.destinations.paris.card,
    price: "From ₹1,75,000",
  },
];

export function DestinationDiscovery() {
  const [active, setActive] = useState(0);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".dest-card", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 80%",
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <Section id="destinations">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <Badge variant="dark" className="mb-6">
              Curated Destinations
            </Badge>
            <TextReveal
              as="h2"
              className="font-display text-4xl md:text-6xl text-navy-900 leading-tight"
            >
              Where will your next chapter unfold?
            </TextReveal>
          </div>
          <p className="text-muted max-w-md text-lg leading-relaxed lg:text-right">
            Each destination is hand-selected and personally vetted by our travel
            architects. No generic packages — only experiences worth remembering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px] rounded-2xl overflow-hidden group">
            {destinations.map((dest, i) => (
              <div
                key={dest.id}
                className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active === i ? "opacity-100 scale-100" : "opacity-0 scale-105"
                }`}
              >
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  priority={i === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="text-gold-400 text-sm uppercase tracking-[0.2em] mb-2">
                    {dest.tagline}
                  </p>
                  <h3 className="font-display text-4xl md:text-5xl text-cream-50">
                    {dest.name}
                  </h3>
                  <p className="text-cream-50/60 mt-2">{dest.price} per person</p>
                </div>
              </div>
            ))}
          </div>

          <div ref={cardsRef} className="lg:col-span-5 flex flex-col gap-3">
            {destinations.map((dest, i) => (
              <button
                key={dest.id}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={`dest-card group flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-500 ${
                  active === i
                    ? "bg-navy-900 text-cream-50"
                    : "bg-cream-100 text-navy-900 hover:bg-cream-200"
                }`}
              >
                <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-display text-xl">{dest.name}</h4>
                  <p
                    className={`text-sm ${
                      active === i ? "text-cream-50/60" : "text-muted"
                    }`}
                  >
                    {dest.tagline}
                  </p>
                </div>
                <ArrowUpRight
                  size={20}
                  className={`shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                    active === i ? "text-gold-400" : "text-navy-900/30"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-navy-900 hover:text-gold-600 transition-colors group"
          >
            View all destinations
            <ArrowUpRight
              size={16}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
