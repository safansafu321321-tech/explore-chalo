import type { Metadata } from "next";
import { eventServiceDetails } from "@/config/services";
import {
  ServicePageLayout,
  getServiceOrNotFound,
} from "@/components/services/ServicePageLayout";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(eventServiceDetails).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = eventServiceDetails[slug];
  if (!service) return { title: "Event Service" };
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function EventServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceOrNotFound(eventServiceDetails, slug);
  return <ServicePageLayout service={service} basePath="events" />;
}
