import type { Metadata } from "next";
import Image from "next/image";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";
import { Container, Section } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { OpenChatButton } from "@/components/layout/OpenChatButton";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Explore Chalo to plan your luxury travel experience. Request a bespoke itinerary or speak with our travel architects.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative h-[50vh] min-h-[400px] flex items-end overflow-hidden">
        <Image
          src={images.contact.hero}
          alt="Contact Explore Chalo"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 video-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 to-transparent" />
        <Container className="relative z-10 pb-12 pt-32">
          <Badge variant="outline" className="mb-4">
            Contact
          </Badge>
          <h1 className="font-display text-5xl md:text-6xl text-cream-50">
            Let&apos;s plan something extraordinary
          </h1>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-display text-3xl text-navy-900 mb-4">
                  Speak with a travel architect
                </h2>
                <p className="text-muted text-lg leading-relaxed">
                  Whether you have a clear vision or just a spark of
                  inspiration — share it with us. We respond within 24 hours
                  with a tailored proposal.
                </p>
              </div>

              <div className="space-y-6">
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-cream-100 flex items-center justify-center shrink-0 group-hover:bg-gold-500/10 transition-colors">
                    <Phone size={20} className="text-gold-600" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-muted mb-1">
                      Phone
                    </p>
                    <p className="text-navy-900 group-hover:text-gold-600 transition-colors">
                      {siteConfig.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-cream-100 flex items-center justify-center shrink-0 group-hover:bg-gold-500/10 transition-colors">
                    <Mail size={20} className="text-gold-600" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-muted mb-1">
                      Email
                    </p>
                    <p className="text-navy-900 group-hover:text-gold-600 transition-colors">
                      {siteConfig.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-cream-100 flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-gold-600" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-muted mb-1">
                      Office
                    </p>
                    <p className="text-navy-900">{siteConfig.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-cream-100 flex items-center justify-center shrink-0">
                    <Clock size={20} className="text-gold-600" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-muted mb-1">
                      Hours
                    </p>
                    <p className="text-navy-900">
                      Mon–Sat: 9:00 AM – 8:00 PM IST
                    </p>
                    <p className="text-sm text-muted">
                      24/7 emergency support for active travellers
                    </p>
                  </div>
                </div>
              </div>

              <OpenChatButton
                variant="inline"
                className="w-full mt-2 px-9 py-4 text-base tracking-wide font-medium uppercase tracking-[0.15em] rounded-full bg-gold-500 text-navy-900 hover:bg-gold-400 border border-gold-500 transition-colors justify-center"
              >
                Chat with our team
              </OpenChatButton>
            </div>

            <div className="lg:col-span-3">
              <EnquiryForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
