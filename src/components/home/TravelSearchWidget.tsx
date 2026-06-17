"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Plane, Hotel, Map, Car, Search, Users, Calendar, type LucideIcon } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "flights", label: "Flights", icon: Plane, href: "/travel/flights" },
  { id: "hotels", label: "Hotels", icon: Hotel, href: "/travel/hotels" },
  { id: "packages", label: "Holiday Packages", icon: Map, href: "/travel/holiday-packages" },
  { id: "cabs", label: "Cabs", icon: Car, href: "/travel/cabs" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const travellerOptions = [
  { value: "1", label: "1 Adult" },
  { value: "2", label: "2 Adults" },
  { value: "2-1", label: "2 Adults, 1 Child" },
  { value: "2-2", label: "2 Adults, 2 Children" },
  { value: "group", label: "Group (5+)" },
];

export function TravelSearchWidget() {
  const [activeTab, setActiveTab] = useState<TabId>("flights");
  const [travellers, setTravellers] = useState("1");
  const active = tabs.find((t) => t.id === activeTab)!;

  return (
    <div className="relative z-20 w-full px-[var(--container-padding)] -mb-16 sm:-mb-20 md:-mb-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[var(--container-max)]"
      >
        <div className="bg-white rounded-2xl shadow-2xl shadow-navy-950/25 border border-cream-200">
          <div className="flex border-b border-cream-200 overflow-x-auto scrollbar-none">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-4 sm:px-5 py-3.5 sm:py-4 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-px shrink-0",
                  activeTab === tab.id
                    ? "text-navy-900 border-gold-500 bg-cream-50/50"
                    : "text-muted border-transparent hover:text-navy-900 hover:bg-cream-50/30"
                )}
              >
                <tab.icon size={16} className="shrink-0" />
                <span className="hidden xs:inline sm:inline">{tab.label}</span>
                <span className="xs:hidden sm:hidden">
                  {tab.id === "packages" ? "Packages" : tab.label.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>

          <div className="p-4 sm:p-5 md:p-6">
            {activeTab === "flights" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
                <Field label="From" placeholder="Departure city" />
                <Field label="To" placeholder="Destination city" />
                <Field label="Depart" type="date" />
                <Field label="Return" type="date" />
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-muted mb-1.5">
                    Travellers
                  </label>
                  <CustomSelect
                    value={travellers}
                    onChange={setTravellers}
                    options={travellerOptions}
                    placeholder="1 Adult"
                    size="compact"
                  />
                </div>
              </div>
            )}
            {activeTab === "hotels" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <Field label="Destination" placeholder="City or hotel name" className="lg:col-span-2" />
                <Field label="Check-in" type="date" />
                <Field label="Check-out" type="date" />
              </div>
            )}
            {activeTab === "packages" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <Field label="Destination" placeholder="Where to?" className="lg:col-span-2" />
                <Field label="Travel Date" type="date" icon={Calendar} />
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-muted mb-1.5">
                    Travellers
                  </label>
                  <CustomSelect
                    value={travellers}
                    onChange={setTravellers}
                    options={travellerOptions}
                    placeholder="2 Adults"
                    size="compact"
                  />
                </div>
              </div>
            )}
            {activeTab === "cabs" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <Field label="Pickup" placeholder="Pickup location" />
                <Field label="Drop" placeholder="Drop location" />
              </div>
            )}

            <div className="mt-4 sm:mt-5 flex justify-stretch sm:justify-end">
              <Link href={active.href} className="w-full sm:w-auto">
                <MagneticButton size="md" className="gap-2 w-full sm:w-auto justify-center">
                  <Search size={16} />
                  Search {active.label}
                </MagneticButton>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
  icon: Icon,
  className,
}: {
  label: string;
  placeholder?: string;
  type?: string;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-[10px] uppercase tracking-[0.15em] text-muted mb-1.5">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
        )}
        <input
          type={type}
          placeholder={placeholder}
          className={cn(
            "w-full px-3 py-3 rounded-lg border border-cream-200 bg-cream-50/50 text-sm text-navy-900",
            "placeholder:text-navy-900/30 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 transition-colors",
            type === "date" && "min-h-[46px]",
            Icon && "pl-9"
          )}
        />
      </div>
    </div>
  );
}
