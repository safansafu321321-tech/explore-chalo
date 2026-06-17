"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { CharReveal } from "@/components/ui/CharReveal";

export function WorldExplorer() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".world-parallax", {
        yPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.from(".stat-item", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stats-grid",
          start: "top 85%",
        },
      });

      gsap.from(".world-pin", {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        stagger: 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".world-map",
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const pins = [
    { top: "30%", left: "25%", label: "Europe" },
    { top: "45%", left: "55%", label: "Asia" },
    { top: "60%", left: "35%", label: "Africa" },
    { top: "35%", left: "75%", label: "Pacific" },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-[var(--space-section)] bg-navy-950 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="world-parallax absolute inset-[-20%]">
          <Image
            src={images.world.globe}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
      </div>

      <Container className="relative z-10">
        <div className="text-center mb-20">
          <p className="text-gold-400 text-xs uppercase tracking-[0.3em] mb-6">
            Global Reach
          </p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-cream-50">
            <CharReveal text="48 countries." as="span" className="block" />
            <CharReveal
              text="Infinite possibilities."
              as="span"
              className="block text-gradient-gold"
              delay={0.3}
            />
          </h2>
        </div>

        <div className="world-map relative aspect-[2/1] max-w-4xl mx-auto mb-20 rounded-2xl overflow-hidden border border-cream-50/10">
          <Image
            src={images.world.map}
            alt="World map"
            fill
            className="object-cover opacity-60"
            sizes="(max-width: 896px) 100vw, 896px"
          />
          {pins.map((pin) => (
            <div
              key={pin.label}
              className="world-pin absolute"
              style={{ top: pin.top, left: pin.left }}
            >
              <div className="relative">
                <div className="w-3 h-3 bg-gold-500 rounded-full" />
                <div className="absolute inset-0 w-3 h-3 bg-gold-500 rounded-full animate-pulse-ring" />
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-xs text-cream-50 whitespace-nowrap uppercase tracking-wider">
                  {pin.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="stats-grid grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label} className="stat-item text-center">
              <p className="font-display text-4xl md:text-5xl text-gold-400 mb-2">
                {stat.value}
              </p>
              <p className="text-sm uppercase tracking-[0.15em] text-cream-50/50">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
