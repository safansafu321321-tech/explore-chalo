"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";

const items = [
  "Maldives",
  "Switzerland",
  "Bali",
  "Dubai",
  "Destination Weddings",
  "Honeymoons",
  "Family Adventures",
  "Luxury Cruises",
  "Safari Expeditions",
  "Culinary Tours",
];

export function MarqueeSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 90%",
        },
      });
    });
    return () => ctx.revert();
  }, []);

  const doubled = [...items, ...items];

  return (
    <div
      ref={ref}
      className="pt-20 sm:pt-24 md:pt-28 pb-12 bg-navy-950 border-y border-cream-50/5 overflow-hidden"
    >
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center mx-8 text-cream-50/30 font-display text-3xl md:text-5xl"
          >
            {item}
            <span className="mx-8 text-gold-500 text-2xl">&#9670;</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function EnquiryCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-content > *", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-[var(--space-section)] bg-navy-950 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,98,0.08),transparent_70%)]" />

      <Container className="relative z-10">
        <div className="cta-content max-w-3xl mx-auto text-center">
          <p className="text-gold-400 text-xs uppercase tracking-[0.3em] mb-6">
            Start Planning
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-cream-50 leading-tight mb-6">
            Your extraordinary journey begins with a conversation
          </h2>
          <p className="text-cream-50/60 text-lg mb-10 max-w-xl mx-auto">
            Share your vision with our travel architects. We&apos;ll craft a
            bespoke itinerary within 48 hours — no obligation, no generic
            packages.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <MagneticButton size="lg">Request Itinerary</MagneticButton>
            </Link>
            <Link href="/contact">
              <MagneticButton variant="secondary" size="lg">
                Speak with an expert
              </MagneticButton>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
