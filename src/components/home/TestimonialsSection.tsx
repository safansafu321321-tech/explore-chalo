"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { images } from "@/config/images";
import { Container, Section } from "@/components/ui/Container";
import { TextReveal } from "@/components/ui/TextReveal";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya & Rahul Sharma",
    trip: "Maldives Honeymoon",
    image: images.testimonials.priya,
    quote:
      "Explore Chalo didn't just plan our honeymoon — they crafted an experience that exceeded every expectation. The overwater villa, private dinners, sunset cruises — every detail was perfection.",
    rating: 5,
  },
  {
    name: "Arjun Mehta",
    trip: "Swiss Alps Family Adventure",
    image: images.testimonials.arjun,
    quote:
      "Travelling with three kids seemed daunting until Explore Chalo took over. Seamless logistics, kid-friendly luxury, and experiences we'll talk about for generations. Truly world-class.",
    rating: 5,
  },
  {
    name: "Meera Kapoor",
    trip: "Udaipur Destination Wedding",
    image: images.testimonials.meera,
    quote:
      "Our 200-guest palace wedding in Udaipur was flawless. From guest flights to the final dance, Explore Chalo handled everything with grace and precision. Our families are still raving.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonial-content", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sliderRef.current,
          start: "top 80%",
        },
      });
    });
    return () => ctx.revert();
  }, []);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[current];

  return (
    <Section className="bg-cream-50">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <TextReveal
            as="h2"
            className="font-display text-4xl md:text-5xl text-navy-900 max-w-xl"
          >
            Stories from the road
          </TextReveal>
          <div className="flex gap-3">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full border border-navy-900/20 flex items-center justify-center hover:border-gold-500 hover:text-gold-600 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full border border-navy-900/20 flex items-center justify-center hover:border-gold-500 hover:text-gold-600 transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div ref={sliderRef} className="testimonial-content">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4">
              <div className="relative aspect-square max-w-sm mx-auto lg:mx-0 rounded-2xl overflow-hidden">
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 80vw, 320px"
                />
              </div>
            </div>
            <div className="lg:col-span-8">
              <Quote size={40} className="text-gold-500/30 mb-6" />
              <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl text-navy-900 leading-snug mb-8">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <p className="font-medium text-navy-900">{t.name}</p>
                  <p className="text-sm text-muted">{t.trip}</p>
                </div>
                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-gold-500"
                      fill="currentColor"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
