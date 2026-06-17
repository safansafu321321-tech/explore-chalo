"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryImages } from "@/config/services";
import { Container, Section } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const categories = ["All", "Weddings", "Travel", "Corporate"] as const;
type Category = (typeof categories)[number];

export function GalleryGrid() {
  const [filter, setFilter] = useState<Category>("All");

  const filtered =
    filter === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === filter);

  return (
    <>
      <section className="relative pt-40 pb-16 bg-navy-950">
        <Container>
          <Badge variant="outline" className="mb-4">
            Gallery
          </Badge>
          <h1 className="font-display text-5xl md:text-7xl text-cream-50">
            Moments we&apos;ve crafted
          </h1>
          <p className="mt-4 text-cream-50/60 text-lg max-w-xl">
            A glimpse into the weddings, journeys, and events that define Explore Chalo.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="flex flex-wrap gap-3 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-5 py-2 rounded-full text-xs uppercase tracking-[0.15em] transition-all duration-300",
                  filter === cat
                    ? "bg-navy-900 text-cream-50"
                    : "bg-cream-100 text-muted hover:bg-cream-200"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((img) => (
              <div
                key={img.title}
                className="break-inside-avoid relative rounded-xl overflow-hidden group"
              >
                <Image
                  src={img.src}
                  alt={img.title}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-[10px] uppercase tracking-[0.15em] text-gold-400">
                    {img.category}
                  </span>
                  <p className="text-cream-50 font-display text-lg">{img.title}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
