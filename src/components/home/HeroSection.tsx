"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { images } from "@/config/images";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Badge } from "@/components/ui/Badge";
import { ChevronDown } from "lucide-react";
import { TravelSearchWidget } from "@/components/home/TravelSearchWidget";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        y: 120,
        opacity: 0,
        duration: 1.4,
        stagger: 0.15,
        delay: 2.4,
        ease: "power4.out",
      });

      gsap.from(".hero-sub", {
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 3.2,
        ease: "power3.out",
      });

      gsap.from(".hero-cta", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 3.6,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.to(".hero-scroll", {
        y: 8,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: 4,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col overflow-visible"
    >
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={images.hero.poster}
          className="absolute inset-0 w-full h-full object-cover scale-110"
        >
          <source src={images.hero.video} type="video/mp4" />
        </video>
        <div className="absolute inset-0 video-overlay" />
        <div className="absolute inset-0 video-overlay-radial" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
      </div>

      <div className="absolute top-1/3 right-[10%] hidden xl:block animate-float">
        <div className="w-32 h-32 rounded-full border border-gold-500/20 flex items-center justify-center">
          <div className="w-20 h-20 rounded-full border border-gold-500/40 flex items-center justify-center">
            <span className="text-xs uppercase tracking-[0.2em] text-gold-400 text-center leading-relaxed">
              Since
              <br />
              2009
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex-1 flex items-end w-full pb-8 md:pb-12 px-[var(--container-padding)] max-w-[var(--container-max)] mx-auto">
        <div className="w-full">
        <Badge variant="outline" className="hero-cta mb-8">
          Luxury Travel Curators
        </Badge>

        <h1
          ref={titleRef}
          className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] text-cream-50 max-w-4xl uppercase tracking-tight"
        >
          <span className="hero-line block overflow-hidden">
            <span className="inline-block">Explore the world.</span>
          </span>
          <span className="hero-line block overflow-hidden">
            <span className="inline-block text-gradient-gold">Celebrate every moment.</span>
          </span>
        </h1>

        <p className="hero-sub mt-6 text-lg md:text-xl text-cream-50/70 max-w-xl leading-relaxed">
          Luxury travel, flight bookings, holiday packages, and unforgettable
          events — all under one roof.
        </p>

        <div className="flex flex-wrap gap-4 mt-8">
          <Link href="/travel" className="hero-cta">
            <MagneticButton size="lg">Plan Your Trip</MagneticButton>
          </Link>
          <Link href="/events" className="hero-cta">
            <MagneticButton variant="secondary" size="lg">
              Plan Your Event
            </MagneticButton>
          </Link>
        </div>
        </div>
      </div>

      <TravelSearchWidget />

      <motion.div
        className="hero-scroll absolute bottom-[140px] sm:bottom-[160px] md:bottom-[180px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream-50/50 z-10 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4 }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}
