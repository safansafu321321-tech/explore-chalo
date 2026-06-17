import { siteConfig } from "@/config/site";
import { topPackages } from "@/config/packages";
import { mainNav } from "@/config/navigation";
import { travelServiceDetails, eventServiceDetails } from "@/config/services";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  quickReplies?: string[];
}

export const CHAT_QUICK_START = [
  "Holiday packages",
  "Flight booking",
  "Destination weddings",
  "Contact & pricing",
  "Visa assistance",
];

function packagesSummary() {
  return topPackages
    .map((p) => `• ${p.name} (${p.duration}) — ${p.price}`)
    .join("\n");
}

function servicesList(details: Record<string, { title: string; tagline: string }>) {
  return Object.values(details)
    .map((s) => `• **${s.title}** — ${s.tagline}`)
    .join("\n");
}

export function getChatbotResponse(input: string): { reply: string; quickReplies?: string[] } {
  const q = input.toLowerCase().trim();

  if (!q) {
    return {
      reply: "Please type your question — I'm here to help with travel, events, and bookings.",
      quickReplies: CHAT_QUICK_START,
    };
  }

  if (/^(hi|hello|hey|namaste|good\s*(morning|afternoon|evening))/.test(q)) {
    return {
      reply: `Hello! Welcome to **${siteConfig.name}**. I'm your virtual travel assistant. I can help with holiday packages, flights, hotels, destination weddings, corporate events, visa/passport support, and custom itineraries.\n\nHow can I help you today?`,
      quickReplies: CHAT_QUICK_START,
    };
  }

  if (/contact|phone|call|email|address|reach|location|office|where\s*are\s*you/.test(q)) {
    return {
      reply: `Here's how to reach us:\n\n📞 **Phone:** ${siteConfig.phone}\n📧 **Email:** ${siteConfig.email}\n📍 **Office:** ${siteConfig.address}\n\n**Hours:** Mon–Sat, 9 AM – 8 PM IST\n24/7 support for active travellers\n\nYou can also submit an enquiry on our [Contact page](/contact) — we respond within 24 hours.`,
      quickReplies: ["Request callback", "Holiday packages", "Wedding planning"],
    };
  }

  if (/price|cost|budget|afford|how much|₹|rupee|quote/.test(q)) {
    return {
      reply: `Pricing depends on destination, dates, and group size. Here are our popular starting packages:\n\n${packagesSummary()}\n\nInternational trips (Maldives, Switzerland, Dubai, Bali) start from ₹95,000 per person. For an exact quote, share your dates and traveller count — our architects respond within 24–48 hours.`,
      quickReplies: ["Get custom quote", "Goa package", "Maldives trip"],
    };
  }

  if (/package|holiday|trip|tour|itinerary|vacation|getaway/.test(q)) {
    return {
      reply: `We craft **fully customized holiday packages** — domestic and international.\n\n**Popular packages:**\n${packagesSummary()}\n\n**Top destinations:** Maldives, Switzerland, Bali, Dubai, Kerala, Paris\n\nEvery itinerary is bespoke — no generic tour buses. [View all packages](/travel/holiday-packages) or tell me your dream destination!`,
      quickReplies: ["Maldives", "Switzerland", "Custom itinerary"],
    };
  }

  if (/flight|airline|air\s*ticket|fly|booking/.test(q)) {
    const s = travelServiceDetails.flights;
    return {
      reply: `**${s.title}** — ${s.description}\n\n✈ Live fares from GDS & airline partners\n✈ Domestic, international & multi-city\n✈ Instant e-ticketing & 24/7 rebooking support\n\n[Search flights](/travel/flights) or share your route and dates for a quote.`,
      quickReplies: ["International flights", "Group booking", "Contact us"],
    };
  }

  if (/hotel|stay|resort|accommodation|room/.test(q)) {
    const s = travelServiceDetails.hotels;
    return {
      reply: `**${s.title}** — ${s.description}\n\n🏨 500,000+ properties worldwide\n🏨 Budget to 5-star luxury\n🏨 Exclusive agent rates & free cancellation options\n\n[Find hotels](/travel/hotels) or tell me your destination and dates.`,
      quickReplies: ["Luxury resorts", "Honeymoon stay", "Get quote"],
    };
  }

  if (/cab|transfer|airport|pickup|chauffeur|taxi/.test(q)) {
    const s = travelServiceDetails.cabs;
    return {
      reply: `**${s.title}** — ${s.description}\n\n🚗 Airport pickup & drop\n🚗 Local sightseeing & outstation trips\n🚗 Luxury & economy fleet with GPS tracking\n\n[Book transfers](/travel/cabs) — fixed upfront pricing, no surge surprises.`,
      quickReplies: ["Airport transfer", "Outstation cab", "Contact us"],
    };
  }

  if (/visa/.test(q)) {
    const s = travelServiceDetails["visa-assistance"];
    return {
      reply: `**${s.title}** — ${s.description}\n\n🛂 50+ countries covered\n🛂 Tourist, business & group visas\n🛂 High approval rates with expert documentation\n\n[Apply for visa](/travel/visa-assistance) — share your destination for timeline & requirements.`,
      quickReplies: ["Schengen visa", "US visa", "Document checklist"],
    };
  }

  if (/passport/.test(q)) {
    const s = travelServiceDetails["passport-assistance"];
    return {
      reply: `**${s.title}** — ${s.description}\n\n📋 New applications & renewals\n📋 Tatkal (urgent) processing available\n📋 End-to-end document support\n\n[Passport assistance](/travel/passport-assistance)`,
      quickReplies: ["New passport", "Renewal", "Tatkal urgent"],
    };
  }

  if (/wedding|marriage|bride|groom|destination wedding|shaadi/.test(q)) {
    return {
      reply: `**Destination Weddings** are our signature!\n\n💍 Complete wedding planning — venues, décor, catering\n💍 Guest travel, hotels & transfers managed end-to-end\n💍 Popular venues: Udaipur, Goa, Jaipur, Thailand, Maldives\n\n[Explore weddings](/weddings) — from intimate ceremonies to 500+ guest celebrations.`,
      quickReplies: ["Udaipur wedding", "Beach wedding", "Guest management"],
    };
  }

  if (/corporate|conference|seminar|offsite|product launch/.test(q)) {
    const s = eventServiceDetails.corporate;
    return {
      reply: `**${s.title}** — ${s.description}\n\n🏢 Conferences, seminars & team offsites\n🏢 Delegate travel & accommodation\n🏢 AV, branding & venue management\n\n[Corporate events](/events/corporate)`,
      quickReplies: ["Team offsite", "Conference planning", "Get quote"],
    };
  }

  if (/event|party|celebration|anniversary|birthday/.test(q)) {
    return {
      reply: `We create unforgettable **events** of every scale:\n\n${servicesList(eventServiceDetails)}\n\n[View all events](/events) — tell me about your occasion and guest count!`,
      quickReplies: ["Wedding", "Corporate event", "Sound & lighting"],
    };
  }

  if (/maldives|swiss|switzerland|bali|dubai|kerala|paris|goa|kashmir/.test(q)) {
    const dest = q.includes("swiss") ? "switzerland" : q.match(/maldives|switzerland|bali|dubai|kerala|paris|goa|kashmir/)?.[0] ?? "";
    const names: Record<string, string> = {
      maldives: "Maldives — overwater villas, private islands, from ₹1,85,000",
      switzerland: "Switzerland — alpine luxury, scenic trains, from ₹2,40,000",
      bali: "Bali — temples, rice terraces, beach clubs, from ₹95,000",
      dubai: "Dubai — desert safaris, skyline luxury, from ₹1,20,000",
      kerala: "Kerala — backwaters, houseboats, Ayurveda, from ₹65,000",
      paris: "Paris — romance, art & cuisine, custom pricing",
      goa: "Goa — beaches & nightlife, 3D/2N from ₹12,999",
      kashmir: "Kashmir — valleys & houseboats, 5D/4N from ₹24,999",
    };
    return {
      reply: `**${names[dest] ?? "Great choice!"}**\n\nWe design bespoke itineraries with hand-picked hotels, private transfers, and curated experiences. [Explore destinations](/destinations)\n\nShare your travel dates and group size for a personalized quote!`,
      quickReplies: ["Get quote", "Honeymoon package", "Family trip"],
    };
  }

  if (/honeymoon|couple|romantic/.test(q)) {
    return {
      reply: `Perfect for honeymoons! Our most romantic picks:\n\n💕 **Maldives** — overwater bungalows\n💕 **Bali** — private villas & spa retreats\n💕 **Switzerland** — alpine chalets\n💕 **Paris** — city of love\n\nAll packages include surprises, upgrades & flexible planning. [Contact us](/contact) to start planning!`,
      quickReplies: ["Maldives honeymoon", "Bali honeymoon", "Request itinerary"],
    };
  }

  if (/about|who|story|experience|trust|reliable/.test(q)) {
    return {
      reply: `**${siteConfig.name}** — ${siteConfig.tagline}\n\n${siteConfig.description}\n\n✅ ${siteConfig.stats[2].value} ${siteConfig.stats[2].label}\n✅ ${siteConfig.stats[0].value} ${siteConfig.stats[0].label}\n✅ ${siteConfig.stats[1].value} ${siteConfig.stats[1].label}\n\n[About us](/about) | Best price guarantee | 24/7 support`,
      quickReplies: ["Our services", "Contact", "Packages"],
    };
  }

  if (/gallery|photo|picture/.test(q)) {
    return {
      reply: `Browse our portfolio of weddings, travel, and corporate events on the [Gallery](/gallery) page — real celebrations we've crafted across India and abroad.`,
      quickReplies: ["Weddings", "Travel", "Contact us"],
    };
  }

  if (/blog|article|tip|guide/.test(q)) {
    return {
      reply: `Read travel inspiration, destination guides, and event planning tips on our [Blog](/blog).`,
      quickReplies: ["Holiday packages", "Destinations", "Contact"],
    };
  }

  if (/enquir|book|reserve|plan|callback|quote|itinerary|request/.test(q)) {
    return {
      reply: `I'd love to connect you with our travel architects!\n\n📋 **[Submit an enquiry](/contact)** — share your vision, we respond within 24 hours\n📞 **Call:** ${siteConfig.phone}\n📧 **Email:** ${siteConfig.email}\n\nOr tell me your destination, dates, and number of travellers right here — I'll guide you to the right package!`,
      quickReplies: ["Maldives trip", "Wedding planning", "Flight booking"],
    };
  }

  if (/hour|open|timing|when/.test(q)) {
    return {
      reply: `**Office hours:** Mon–Sat, 9:00 AM – 8:00 PM IST\n\n**24/7 emergency support** for travellers on active trips.\n\n📍 ${siteConfig.address}\n📞 ${siteConfig.phone}`,
      quickReplies: ["Contact us", "Holiday packages", "Wedding"],
    };
  }

  if (/thank|thanks|bye|goodbye/.test(q)) {
    return {
      reply: `You're welcome! Safe travels and happy celebrations. Reach us anytime at ${siteConfig.phone} or ${siteConfig.email}. 🌏`,
      quickReplies: CHAT_QUICK_START,
    };
  }

  const travelLinks = mainNav.find((n) => n.label === "Travel")?.children ?? [];
  const eventLinks = mainNav.find((n) => n.label === "Events")?.children ?? [];

  return {
    reply: `I'm not sure I caught that, but I can help with:\n\n**Travel:**\n${travelLinks.map((l) => `• [${l.label}](${l.href})`).join("\n")}\n\n**Events:**\n${eventLinks.map((l) => `• [${l.label}](${l.href})`).join("\n")}\n\nOr ask about packages, pricing, destinations, or [contact us](/contact) directly!\n\n📞 ${siteConfig.phone} | 📧 ${siteConfig.email}`,
    quickReplies: CHAT_QUICK_START,
  };
}
