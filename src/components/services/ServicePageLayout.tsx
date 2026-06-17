import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Section } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import type { ServiceDetail } from "@/config/services";
import { Check } from "lucide-react";

interface ServicePageProps {
  service: ServiceDetail;
  basePath: "travel" | "events";
}

export function ServicePageLayout({ service, basePath }: ServicePageProps) {
  return (
    <>
      <section className="relative h-[55vh] min-h-[420px] flex items-end overflow-hidden">
        <Image
          src={service.heroImage}
          alt={service.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 video-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-transparent" />
        <Container className="relative z-10 pb-12 pt-32">
          <Badge variant="outline" className="mb-4">
            {service.tagline}
          </Badge>
          <h1 className="font-display text-5xl md:text-6xl text-cream-50 max-w-3xl">
            {service.title}
          </h1>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <p className="text-xl text-muted leading-relaxed mb-10">
                {service.description}
              </p>

              <h2 className="font-display text-2xl text-navy-900 mb-6">
                What&apos;s included
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check size={18} className="text-gold-500 shrink-0 mt-0.5" />
                    <span className="text-navy-900">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-6">
                {service.highlights.map((h) => (
                  <div
                    key={h.title}
                    className="p-6 rounded-xl bg-cream-100 border border-cream-200"
                  >
                    <h3 className="font-display text-xl text-navy-900 mb-2">
                      {h.title}
                    </h3>
                    <p className="text-muted leading-relaxed">{h.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28">
                <EnquiryForm />
                <Link href={`/${basePath}`} className="block mt-4 text-center text-sm text-muted hover:text-gold-600 transition-colors">
                  ← Back to all {basePath} services
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-navy-950">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl text-cream-50 mb-4">
              Ready to get started?
            </h2>
            <p className="text-cream-50/60 mb-8">
              Speak with our team and receive a tailored proposal within 24–48 hours.
            </p>
            <Link href="/contact">
              <MagneticButton size="lg">{service.cta}</MagneticButton>
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}

export function getServiceOrNotFound<T extends Record<string, ServiceDetail>>(
  map: T,
  slug: string
): ServiceDetail {
  const service = map[slug];
  if (!service) notFound();
  return service;
}
