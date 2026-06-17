import { images } from "./images";

export const topPackages = [
  {
    id: "goa",
    name: "Goa",
    duration: "3D / 2N",
    price: "₹12,999",
    image: images.packages.goa,
    href: "/travel/holiday-packages",
    tag: "Beach Escape",
  },
  {
    id: "kashmir",
    name: "Kashmir",
    duration: "5D / 4N",
    price: "₹24,999",
    image: images.packages.kashmir,
    href: "/travel/holiday-packages",
    tag: "Paradise Valley",
  },
  {
    id: "dubai",
    name: "Dubai",
    duration: "4D / 3N",
    price: "₹45,999",
    image: images.destinations.dubai.card,
    href: "/travel/holiday-packages",
    tag: "Desert Luxury",
  },
  {
    id: "bali",
    name: "Bali",
    duration: "5D / 4N",
    price: "₹38,999",
    image: images.destinations.bali.card,
    href: "/travel/holiday-packages",
    tag: "Island Retreat",
  },
] as const;
