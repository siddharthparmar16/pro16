import React from "react";
import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { GYM_BRAND, NAV_ITEMS } from "@/data/gym-config";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  const mapsUrl = GYM_BRAND.mapsUrl;
  const telUrl = `tel:${GYM_BRAND.phonePlaceholder.replace(/\D/g, "")}`;

  return (
    <footer className="border-t border-white/10 bg-[#0D0D0F] text-[#F5F5F5]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid gap-6 sm:gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <BrandLogo className="h-14 w-auto sm:h-16" />
            <p className="mt-3 text-type-secondary leading-[1.55] line-clamp-3 text-[#A1A1AA] sm:mt-4 sm:text-sm sm:leading-relaxed sm:line-clamp-none">
              {GYM_BRAND.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={telUrl}
                aria-label="Call Pro 16 Fitness"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#1E1E24] text-[#D4D4D8] transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00]"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Pro 16 Fitness on Google Maps"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#1E1E24] text-[#D4D4D8] transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00]"
              >
                <MapPin className="h-4 w-4" />
              </a>
              <a
                href={GYM_BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pro 16 Fitness on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#1E1E24] text-[#D4D4D8] transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-type-card font-bold uppercase tracking-label-mobile text-white sm:text-xl sm:tracking-wider">
              Explore Club
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#C8FF00]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Club Hours */}
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-type-card font-bold uppercase tracking-label-mobile text-white sm:text-xl sm:tracking-wider">
              Club Hours
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {GYM_BRAND.hours.map((row) => (
                <li key={row.days} className="flex items-start gap-2.5 text-[#A1A1AA]">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D92626]" />
                  <div>
                    <span className="block font-semibold text-[#F5F5F5]">{row.days}</span>
                    <span>{row.time}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-type-card font-bold uppercase tracking-label-mobile text-white sm:text-xl sm:tracking-wider">
              Location & Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#A1A1AA]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D92626]" />
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#C8FF00]"
                >
                  {GYM_BRAND.addressPlaceholder}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D92626]" />
                <a href={telUrl} className="transition-colors hover:text-[#C8FF00]">
                  {GYM_BRAND.phonePlaceholder}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#71717A] sm:mt-14 sm:flex-row sm:items-center sm:gap-4 sm:pt-8">
          <p>
            © {GYM_BRAND.copyrightYear} {GYM_BRAND.fullName} • {GYM_BRAND.tagline}
          </p>
          <p>{GYM_BRAND.cityPlaceholder}, Gujarat</p>
        </div>
      </div>
    </footer>
  );
}
