"use client";

import { useState } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface EnquiryFormProps {
  variant?: "light" | "dark";
  className?: string;
  source?: string;
}

const destinationOptions = [
  { value: "maldives", label: "Maldives" },
  { value: "switzerland", label: "Switzerland" },
  { value: "bali", label: "Bali" },
  { value: "dubai", label: "Dubai" },
  { value: "goa", label: "Goa" },
  { value: "kashmir", label: "Kashmir" },
  { value: "kerala", label: "Kerala" },
  { value: "wedding", label: "Destination Wedding" },
  { value: "other", label: "Other" },
];

const travelerOptions = [
  { value: "1-2", label: "1–2 travellers" },
  { value: "3-5", label: "3–5 travellers" },
  { value: "6-10", label: "6–10 travellers" },
  { value: "10+", label: "10+ travellers" },
];

export function EnquiryForm({ variant = "light", className, source = "Website" }: EnquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [destination, setDestination] = useState("");
  const [travelers, setTravelers] = useState("");
  const isDark = variant === "dark";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          phone: formData.get("phone"),
          email: formData.get("email"),
          destination: destination
            ? destinationOptions.find((o) => o.value === destination)?.label
            : undefined,
          travelers: travelers
            ? travelerOptions.find((o) => o.value === travelers)?.label
            : undefined,
          message: formData.get("message"),
          source,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to send enquiry");

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div
        className={cn(
          "p-10 rounded-2xl text-center",
          isDark ? "bg-navy-800" : "bg-cream-100",
          className
        )}
      >
        <p className="font-display text-2xl text-gold-500 mb-2">Thank you</p>
        <p className={isDark ? "text-cream-50/70" : "text-muted"}>
          Our travel architects will reach out within 24 hours to begin crafting
          your journey. A confirmation has been sent to your email.
        </p>
      </div>
    );
  }

  const inputClass = cn(
    "w-full px-4 py-3.5 rounded-lg border text-sm transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-gold-500/50",
    isDark
      ? "bg-navy-800 border-navy-700 text-cream-50 placeholder:text-cream-50/30"
      : "bg-white border-cream-200 text-navy-900 placeholder:text-navy-900/30"
  );

  const labelClass = cn(
    "block text-xs uppercase tracking-[0.15em] mb-2",
    isDark ? "text-cream-50/60" : "text-muted"
  );

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "p-6 sm:p-8 md:p-10 rounded-2xl space-y-5",
        isDark ? "bg-navy-800/80 backdrop-blur-sm border border-navy-700" : "bg-white shadow-xl shadow-navy-900/5",
        className
      )}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder={siteConfig.phone}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@email.com"
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="destination" className={labelClass}>
            Destination Interest
          </label>
          <CustomSelect
            id="destination"
            value={destination}
            onChange={setDestination}
            options={destinationOptions}
            placeholder="Select destination"
            variant={variant}
          />
        </div>
        <div>
          <label htmlFor="travelers" className={labelClass}>
            Travellers
          </label>
          <CustomSelect
            id="travelers"
            value={travelers}
            onChange={setTravelers}
            options={travelerOptions}
            placeholder="Number of travellers"
            variant={variant}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Tell us about your dream journey
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Dates, preferences, special occasions..."
          className={cn(inputClass, "resize-none")}
        />
      </div>

      {error && (
        <p className="text-sm text-red-500 bg-red-50 px-4 py-3 rounded-lg">{error}</p>
      )}

      <MagneticButton type="submit" size="lg" className="w-full" disabled={loading}>
        {loading ? "Sending…" : "Send Enquiry"}
      </MagneticButton>
    </form>
  );
}
