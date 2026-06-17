"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { topPackages } from "@/config/packages";
import { Container, Section } from "@/components/ui/Container";
import { TextReveal } from "@/components/ui/TextReveal";
import { Badge } from "@/components/ui/Badge";
import { ArrowUpRight } from "lucide-react";

export function TopPackages() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".package-card", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: gridRef.current, start: "top 85%" },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <Section className="pt-32">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <Badge variant="dark" className="mb-4">
              Popular Packages
            </Badge>
            <TextReveal
              as="h2"
              className="font-display text-4xl md:text-5xl text-navy-900"
            >
              Explore our top packages
            </TextReveal>
          </div>
          <Link
            href="/travel/holiday-packages"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-navy-900 hover:text-gold-600 transition-colors group"
          >
            View all packages
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topPackages.map((pkg) => (
            <Link
              key={pkg.id}
              href={pkg.href}
              className="package-card group relative rounded-2xl overflow-hidden card-lift bg-navy-900"
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={pkg.image}
                  alt={pkg.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-[10px] uppercase tracking-[0.15em] bg-gold-500 text-navy-900 rounded-full font-medium">
                    {pkg.tag}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-display text-2xl text-cream-50 mb-1">
                    {pkg.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-cream-50/60 text-sm">{pkg.duration}</span>
                    <span className="text-gold-400 font-medium text-sm">
                      from {pkg.price}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
