"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Shield, Award, Clock, Headphones } from "lucide-react";

const trustIcons = [Shield, Award, Clock, Headphones];

export function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".trust-badge", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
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
      className="py-[var(--space-section-sm)] bg-navy-900 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5">
        <Image
          src={images.about.office}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>

      <Container className="relative z-10">
        <div className="text-center mb-12">
          <p className="text-gold-400 text-xs uppercase tracking-[0.3em] mb-4">
            Why Explore Chalo
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-cream-50">
            Trusted by thousands of discerning travellers
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.trustBadges.map((badge, i) => {
            const Icon = trustIcons[i];
            return (
              <div
                key={badge.title}
                className="trust-badge group p-8 rounded-xl border border-cream-50/10 bg-cream-50/5 backdrop-blur-sm hover:border-gold-500/30 transition-all duration-500 text-center"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gold-500/10 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
                  <Icon size={22} className="text-gold-400" />
                </div>
                <p className="text-sm uppercase tracking-[0.12em] text-cream-50/90 mb-2">
                  {badge.title}
                </p>
                <p className="text-xs text-cream-50/50 leading-relaxed">
                  {badge.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
