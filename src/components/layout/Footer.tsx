import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { mainNav, travelServices, eventServices } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { socialIcons } from "@/components/ui/SocialIcons";
import { OpenChatButton } from "@/components/layout/OpenChatButton";

const socialLinks = [
  { icon: socialIcons.Instagram, href: siteConfig.social.instagram, label: "Instagram" },
  { icon: socialIcons.Facebook, href: siteConfig.social.facebook, label: "Facebook" },
  { icon: socialIcons.Youtube, href: siteConfig.social.youtube, label: "YouTube" },
  { icon: socialIcons.Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="bg-navy-950 text-cream-50 pt-[var(--space-section)] pb-8">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-1">
            <Link href="/" className="font-display text-3xl">
              Explore<span className="text-gold-500"> Chalo</span>
            </Link>
            <p className="mt-4 text-cream-50/60 text-sm leading-relaxed max-w-xs">
              {siteConfig.description}
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-cream-50/15 flex items-center justify-center text-cream-50/60 hover:text-gold-400 hover:border-gold-500/50 transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold-500 mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              {mainNav
                .filter((item) => !item.children)
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-cream-50/60 hover:text-cream-50 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold-500 mb-6">
              Travel
            </h4>
            <ul className="space-y-3">
              {travelServices.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-cream-50/60 hover:text-cream-50 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold-500 mb-6">
              Events
            </h4>
            <ul className="space-y-3">
              {eventServices.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-cream-50/60 hover:text-cream-50 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold-500 mb-6">
              Get in Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-cream-50/60">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold-500" />
                {siteConfig.address}
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="flex items-center gap-3 text-sm text-cream-50/60 hover:text-cream-50 transition-colors"
                >
                  <Phone size={16} className="shrink-0 text-gold-500" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 text-sm text-cream-50/60 hover:text-cream-50 transition-colors"
                >
                  <Mail size={16} className="shrink-0 text-gold-500" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <OpenChatButton />
              </li>
            </ul>
          </div>
        </div>

        <div className="section-divider mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream-50/40">
          <p>&copy; {new Date().getFullYear()} Explore Chalo. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-cream-50 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-cream-50 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
