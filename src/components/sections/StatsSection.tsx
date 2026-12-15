import React from "react";
import { STATS_SECTION } from "@/data/gym-config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function StatsSection() {
  return (
    <section className="bg-[#0D0D0F] py-8 text-[#F5F5F5] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={STATS_SECTION.eyebrow}
          heading={STATS_SECTION.heading}
          subheading={STATS_SECTION.subheading}
          theme="dark"
        />

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {STATS_SECTION.cards.map((stat, idx) => (
            <Reveal key={stat.id} delay={idx * 0.07}>
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#1E1E24] p-4 transition-all duration-200 hover:-translate-y-1 hover:border-[#C8FF00]/40 sm:p-7">
                {/* Top Crimson accent bar */}
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D92626] to-[#C8FF00]" />

                <div>
                  <div className="font-[family-name:var(--font-display)] text-type-price font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    {stat.value}
                  </div>
                  <h3 className="mt-2 text-type-secondary font-bold text-[#F5F5F5] sm:mt-3 sm:text-base">
                    {stat.label}
                  </h3>
                </div>

                <p className="mt-2.5 border-t border-white/10 pt-2 text-type-meta text-[#A1A1AA] sm:mt-4 sm:pt-3 sm:text-xs">
                  {stat.sublabel}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
