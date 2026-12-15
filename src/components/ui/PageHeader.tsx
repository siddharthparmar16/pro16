import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  breadcrumb: string;
  eyebrow: string;
  title: string;
  description: string;
  compact?: boolean;
}

/**
 * Consistent dark hero header for dedicated subpages.
 */
export function PageHeader({
  breadcrumb,
  eyebrow,
  title,
  description,
  compact = false,
}: PageHeaderProps) {
  return (
    <section
      className={`relative overflow-hidden border-b border-white/10 bg-[#0D0D0F] text-[#F5F5F5] ${
        compact ? "py-5 sm:py-8" : "py-8 sm:py-16"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-[260px] w-[260px] rounded-full bg-[#D92626]/15 blur-[100px] sm:h-[320px] sm:w-[320px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-type-meta font-semibold uppercase tracking-label-mobile text-[#A1A1AA] sm:text-xs sm:tracking-wider">
          <Link href="/" className="transition-colors hover:text-[#C8FF00]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#71717A]" />
          <span className="text-white">{breadcrumb}</span>
        </nav>

        <div
          className={`inline-flex items-center gap-2 rounded-full border border-[#D92626]/40 bg-[#D92626]/15 px-3 py-1 text-type-meta font-bold uppercase tracking-label-mobile text-[#FF6B6B] sm:px-3.5 sm:text-xs sm:tracking-[0.16em] ${
            compact ? "mt-2.5 sm:mt-3" : "mt-3.5 sm:mt-5"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#D92626] sm:h-2 sm:w-2" />
          {eyebrow}
        </div>

        <h1
          className={`max-w-4xl font-[family-name:var(--font-display)] font-extrabold uppercase leading-[0.96] tracking-tight text-white ${
            compact
              ? "mt-2 text-type-h2 sm:mt-2.5 sm:text-4xl lg:text-5xl"
              : "mt-3 text-type-h1 sm:mt-4 sm:text-5xl lg:text-6xl"
          }`}
        >
          {title}
        </h1>
        <p
          className={`max-w-2xl text-type-body leading-[1.55] line-clamp-3 sm:text-base sm:leading-relaxed sm:line-clamp-none ${
            compact ? "mt-1.5 sm:mt-2" : "mt-2.5 sm:mt-4 lg:text-lg"
          }`}
        >
          {description}
        </p>
      </div>
    </section>
  );
}
