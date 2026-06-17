"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-navy-950/95 backdrop-blur-xl py-3 shadow-lg shadow-navy-950/20"
            : "bg-transparent py-4"
        )}
      >
        <div className="mx-auto flex max-w-[var(--container-max)] items-center justify-between px-[var(--container-padding)]">
          <Link href="/" className="group relative z-50 shrink-0">
            <span className="font-display text-2xl md:text-3xl text-cream-50 tracking-tight">
              Explore
              <span className="text-gold-500 group-hover:text-gold-400 transition-colors">
                {" "}
                Chalo
              </span>
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-1">
            {mainNav.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1 px-3 py-2 text-xs uppercase tracking-[0.12em] text-cream-50/70 hover:text-gold-400 transition-colors duration-300",
                      openDropdown === item.label && "text-gold-400"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      className={cn(
                        "transition-transform duration-300",
                        openDropdown === item.label && "rotate-180"
                      )}
                    />
                  </Link>

                  <AnimatePresence>
                    {openDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 pt-2 w-80"
                      >
                        <div className="bg-navy-900/98 backdrop-blur-xl border border-cream-50/10 rounded-xl p-2 shadow-2xl shadow-navy-950/50">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block px-4 py-3 rounded-lg hover:bg-cream-50/5 transition-colors group"
                            >
                              <span className="block text-sm text-cream-50 group-hover:text-gold-400 transition-colors">
                                {child.label}
                              </span>
                              <span className="block text-xs text-cream-50/40 mt-0.5">
                                {child.description}
                              </span>
                            </Link>
                          ))}
                          <div className="border-t border-cream-50/10 mt-2 pt-2 px-4 pb-2">
                            <Link
                              href={item.href}
                              className="text-xs uppercase tracking-[0.15em] text-gold-500 hover:text-gold-400 transition-colors"
                            >
                              View all {item.label} →
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-xs uppercase tracking-[0.12em] text-cream-50/70 hover:text-gold-400 transition-colors duration-300"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden xl:flex items-center gap-4 shrink-0">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="flex items-center gap-2 text-sm text-cream-50/70 hover:text-gold-400 transition-colors"
              aria-label="Call us"
            >
              <Phone size={16} />
            </a>
            <Link href="/contact">
              <MagneticButton size="sm">Enquire Now</MagneticButton>
            </Link>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="xl:hidden relative z-50 p-2 text-cream-50"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-navy-950 overflow-y-auto pt-24 pb-12"
          >
            <nav className="px-[var(--container-padding)] max-w-lg mx-auto space-y-2">
              {mainNav.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {item.children ? (
                    <div>
                      <button
                        onClick={() =>
                          setMobileExpanded(
                            mobileExpanded === item.label ? null : item.label
                          )
                        }
                        className="flex items-center justify-between w-full py-3 font-display text-2xl text-cream-50"
                      >
                        {item.label}
                        <ChevronDown
                          size={20}
                          className={cn(
                            "transition-transform",
                            mobileExpanded === item.label && "rotate-180"
                          )}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileExpanded === item.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-4 space-y-1"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={() => setMenuOpen(false)}
                                className="block py-2 text-cream-50/60 hover:text-gold-400 transition-colors"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="block py-3 font-display text-2xl text-cream-50 hover:text-gold-400 transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </motion.div>
              ))}
              <div className="pt-8">
                <Link href="/contact" onClick={() => setMenuOpen(false)}>
                  <MagneticButton className="w-full">Enquire Now</MagneticButton>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
