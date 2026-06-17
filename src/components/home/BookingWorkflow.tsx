"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { bookingWorkflow } from "@/config/services";
import { Container, Section } from "@/components/ui/Container";
import { TextReveal } from "@/components/ui/TextReveal";
import { Badge } from "@/components/ui/Badge";
import { Search, Link2, TrendingUp, CreditCard, Ticket } from "lucide-react";

const stepIcons = [Search, Link2, TrendingUp, CreditCard, Ticket];

export function BookingWorkflow() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".workflow-step", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <Section className="bg-cream-100">
      <Container>
        <div ref={sectionRef}>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge variant="dark" className="mb-4">
            How It Works
          </Badge>
          <TextReveal
            as="h2"
            className="font-display text-4xl md:text-5xl text-navy-900 mb-4"
          >
            Seamless flight booking
          </TextReveal>
          <p className="text-muted text-lg">
            Powered by GDS integration, consolidator APIs, and direct airline
            partnerships for live fares and instant ticketing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative">
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-px bg-gold-500/20" />
          {bookingWorkflow.map((step, i) => {
            const Icon = stepIcons[i];
            return (
              <div key={step.step} className="workflow-step text-center relative">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white border border-cream-200 flex items-center justify-center relative z-10 shadow-sm">
                  <Icon size={28} className="text-gold-600" />
                  <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-gold-500 text-navy-900 text-xs font-bold flex items-center justify-center">
                    {step.step}
                  </span>
                </div>
                <h3 className="font-display text-xl text-navy-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
        </div>
      </Container>
    </Section>
  );
}
