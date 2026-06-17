"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { images } from "@/config/images";
import { Container, Section } from "@/components/ui/Container";
import { TextReveal } from "@/components/ui/TextReveal";
import { Badge } from "@/components/ui/Badge";

const experiences = [
  {
    title: "Wildlife Safari",
    description: "Track the Big Five across Kenya's golden savannas with private guides and luxury tented camps.",
    image: images.experiences.safari,
    span: "lg:col-span-7 lg:row-span-2",
  },
  {
    title: "Ocean Voyages",
    description: "Private yacht charters through the Mediterranean and Caribbean.",
    image: images.experiences.cruise,
    span: "lg:col-span-5",
  },
  {
    title: "Alpine Treks",
    description: "Guided expeditions through the Swiss Alps with glacier helicopter transfers.",
    image: images.experiences.trek,
    span: "lg:col-span-5",
  },
  {
    title: "Culinary Journeys",
    description: "Michelin-starred tastings from Tokyo to Tuscany with master chefs.",
    image: images.experiences.culinary,
    span: "lg:col-span-7",
  },
];

export function ExperiencesSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".exp-card", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <Section id="experiences">
      <Container>
        <div className="max-w-3xl mb-16">
          <Badge variant="dark" className="mb-6">
            Signature Experiences
          </Badge>
          <TextReveal
            as="h2"
            className="font-display text-4xl md:text-6xl text-navy-900 leading-tight"
          >
            Beyond sightseeing. Into the extraordinary.
          </TextReveal>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 auto-rows-[280px] lg:auto-rows-[200px]"
        >
          {experiences.map((exp) => (
            <div
              key={exp.title}
              className={`exp-card group relative rounded-2xl overflow-hidden ${exp.span}`}
            >
              <Image
                src={exp.image}
                alt={exp.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-navy-950/10 transition-opacity duration-500 group-hover:from-navy-950/95" />
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <h3 className="font-display text-2xl md:text-3xl text-cream-50 mb-2 transform transition-transform duration-500 group-hover:-translate-y-1">
                  {exp.title}
                </h3>
                <p className="text-cream-50/60 text-sm md:text-base max-w-md opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
