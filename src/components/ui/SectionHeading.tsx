import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  subheading?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  heading,
  subheading,
  theme = "light",
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      <div
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-type-meta font-bold uppercase tracking-label-mobile sm:px-3.5 sm:text-xs sm:tracking-[0.16em] ${isDark
          ? "bg-[#1E1E24] text-[#C8FF00] border border-white/10"
          : "bg-[#D92626]/10 text-[#D92626]"
          }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${isDark ? "bg-[#C8FF00]" : "bg-[#D92626]"
            }`}
        />
        {eyebrow}
      </div>

      <h2
        className={`mt-3 font-[family-name:var(--font-display)] text-type-h2 font-extrabold uppercase leading-[0.98] tracking-tight sm:mt-4 sm:text-5xl lg:text-6xl ${isDark ? "text-[#F5F5F5]" : "text-[#1A1A1A]"
          }`}
      >
        {heading}
      </h2>

      {subheading ? (
        <p
          className={`mt-2.5 text-type-body leading-[1.55] line-clamp-3 sm:mt-4 sm:text-base sm:leading-relaxed sm:line-clamp-none lg:text-lg ${isDark ? "text-[#A1A1AA]" : "text-[#52525B]"
            }`}
        >
          {subheading}
        </p>
      ) : null}
    </div>
  );
}
