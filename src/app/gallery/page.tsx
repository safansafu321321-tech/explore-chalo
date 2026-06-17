import type { Metadata } from "next";
import { GalleryGrid } from "./GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse our gallery of destination weddings, luxury travel experiences, and corporate events crafted by Explore Chalo.",
};

export default function GalleryPage() {
  return <GalleryGrid />;
}
