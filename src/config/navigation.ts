export interface NavChild {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Travel",
    href: "/travel",
    children: [
      {
        label: "Holiday Packages",
        href: "/travel/holiday-packages",
        description: "Customized domestic & international itineraries",
      },
      {
        label: "Flight Booking",
        href: "/travel/flights",
        description: "All major airlines, best fares guaranteed",
      },
      {
        label: "Hotel Booking",
        href: "/travel/hotels",
        description: "Budget to luxury stays worldwide",
      },
      {
        label: "Cabs & Transfers",
        href: "/travel/cabs",
        description: "Airport, local & outstation transfers",
      },
      {
        label: "Passport Assistance",
        href: "/travel/passport-assistance",
        description: "New applications & renewals made easy",
      },
      {
        label: "Visa Assistance",
        href: "/travel/visa-assistance",
        description: "Tourist, business & group visa support",
      },
    ],
  },
  {
    label: "Events",
    href: "/events",
    children: [
      {
        label: "Weddings",
        href: "/weddings",
        description: "Destination weddings & complete planning",
      },
      {
        label: "Corporate Events",
        href: "/events/corporate",
        description: "Conferences, seminars & product launches",
      },
      {
        label: "Guest Management",
        href: "/events/guest-management",
        description: "Travel, stay & hospitality for your guests",
      },
      {
        label: "Artists Management",
        href: "/events/artists",
        description: "Celebrities, DJs & live performers",
      },
      {
        label: "Sound & Lighting",
        href: "/events/sound-lighting",
        description: "Stage, LED walls & special effects",
      },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const travelServices = mainNav.find((n) => n.label === "Travel")!.children!;
export const eventServices = mainNav.find((n) => n.label === "Events")!.children!;
