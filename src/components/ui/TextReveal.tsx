"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  splitBy?: "words" | "lines";
}

export function TextReveal({
  children,
  className,
  delay = 0,
  as: Tag = "h2",
  splitBy = "words",
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      el.style.opacity = "1";
      return;
    }

    const targets =
      splitBy === "words"
        ? el.querySelectorAll(".reveal-word")
        : el.querySelectorAll(".reveal-line");

    gsap.fromTo(
      targets,
      { y: "110%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 1,
        stagger: 0.04,
        delay,
        ease: "power4.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );
  }, [children, delay, splitBy]);

  const words = children.split(" ");

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <Tag>
        {splitBy === "words"
          ? words.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
                <span className="reveal-word inline-block">{word}</span>
              </span>
            ))
          : (
              <span className="reveal-line inline-block">{children}</span>
            )}
      </Tag>
    </div>
  );
}
