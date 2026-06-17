import type { Metadata } from "next";
import { travelServiceDetails } from "@/config/services";
import {
  ServicePageLayout,
  getServiceOrNotFound,
} from "@/components/services/ServicePageLayout";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(travelServiceDetails).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = travelServiceDetails[slug];
  if (!service) return { title: "Travel Service" };
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function TravelServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceOrNotFound(travelServiceDetails, slug);
  return <ServicePageLayout service={service} basePath="travel" />;
}
