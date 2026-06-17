import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatWhatsAppUrl(
  phone: string,
  message: string = "Hello Explore Chalo, I'd like to plan a journey."
) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
