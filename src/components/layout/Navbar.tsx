"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MapPin, Phone, ArrowRight } from "lucide-react";
import { GYM_BRAND, NAV_ITEMS } from "@/data/gym-config";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import type { OpenModalOptions } from "@/components/layout/SiteShell";

interface NavbarProps {
  onOpenModal: (options?: OpenModalOptions) => void;
}

export function Navbar({ onOpenModal }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const mapsUrl = GYM_BRAND.mapsUrl;
  const telUrl = `tel:${GYM_BRAND.phonePlaceholder.replace(/\D/g, "")}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top local utility strip (hidden on small mobile) */}
      <div className="hidden border-b border-white/10 bg-[#0D0D0F] text-xs text-[#A1A1AA] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C8FF00]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#D92626]" />
              {GYM_BRAND.addressPlaceholder}
            </a>
            <a
              href={telUrl}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C8FF00]"
            >
              <Phone className="h-3.5 w-3.5 text-[#D92626]" />
              {GYM_BRAND.phonePlaceholder}
            </a>
          </div>
          <span className="font-medium text-[#D4D4D8]">
            Today: <strong className="text-[#C8FF00]">{GYM_BRAND.hours[0].time}</strong>
          </span>
        </div>
      </div>

      {/* Main sticky nav bar */}
      <nav
        aria-label="Primary navigation"
        className={`border-b transition-all duration-200 ${scrolled
          ? "border-white/15 bg-[#0D0D0F]/95 shadow-xl backdrop-blur-md"
          : "border-white/10 bg-[#0D0D0F]/90 backdrop-blur-sm"
          }`}
      >
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-18 sm:px-6">
          {/* Brand Logo */}
          <BrandLogo className="h-11 w-auto sm:h-15" priority />

          {/* Desktop nav links */}
          <div className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-semibold uppercase tracking-wider transition-colors hover:text-[#C8FF00] ${isActive ? "text-[#C8FF00]" : "text-[#E4E4E7]"
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-3 md:flex">
            <Button
              variant="outlineLight"
              size="sm"
              onClick={() => onOpenModal({ mode: "freePass" })}
            >
              Free Pass
            </Button>
            <Button
              variant="accent"
              size="sm"
              href="/memberships#memberships"
            >
              Join Now <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <Button
              variant="accent"
              size="sm"
              href="/memberships#memberships"
              className="!min-h-11 !px-3.5 !py-2 !text-xs"
            >
              Join Now
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#1E1E24] text-white cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#0D0D0F] px-4 pb-5 pt-3 md:hidden">
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold uppercase tracking-wide hover:bg-[#1E1E24] hover:text-[#C8FF00] ${isActive ? "bg-[#1E1E24] text-[#C8FF00]" : "text-[#F5F5F5]"
                      }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <div className="mt-4 border-t border-white/10 pt-4 text-xs text-[#A1A1AA] space-y-1.5 px-2">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-[#C8FF00]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#D92626] shrink-0" />
                {GYM_BRAND.addressPlaceholder}
              </a>
              <a
                href={telUrl}
                className="flex items-center gap-2 transition-colors hover:text-[#C8FF00]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D92626] shrink-0" />
                {GYM_BRAND.phonePlaceholder}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
