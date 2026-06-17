import { HeroSection } from "@/components/home/HeroSection";
import { MarqueeSection } from "@/components/home/EnquiryCTA";
import { TopPackages } from "@/components/home/TopPackages";
import { DestinationDiscovery } from "@/components/home/DestinationDiscovery";
import { BookingWorkflow } from "@/components/home/BookingWorkflow";
import { EventsWeCreate } from "@/components/home/EventsWeCreate";
import { WorldExplorer } from "@/components/home/WorldExplorer";
import { ExperiencesSection } from "@/components/home/ExperiencesSection";
import { TrustSection } from "@/components/home/TrustSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { EnquiryCTA } from "@/components/home/EnquiryCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <TopPackages />
      <DestinationDiscovery />
      <BookingWorkflow />
      <EventsWeCreate />
      <WorldExplorer />
      <ExperiencesSection />
      <TrustSection />
      <TestimonialsSection />
      <EnquiryCTA />
    </>
  );
}
