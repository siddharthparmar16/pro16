"use client";

import React from "react";
import Image from "next/image";
import { Dumbbell, Flame, UserCheck, HeartPulse, Check, ArrowUpRight } from "lucide-react";
import { SERVICES_SECTION, ServiceItem } from "@/data/gym-config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useTrialModal, type OpenModalOptions } from "@/components/layout/SiteShell";

const ICON_MAP: Record<ServiceItem["icon"], React.ComponentType<{ className?: string }>> = {
  Dumbbell,
  Flame,
  UserCheck,
  HeartPulse,
};

interface ServicesSectionProps {
  onOpenModal?: (options?: OpenModalOptions) => void;
  showHeading?: boolean;
}

export function ServicesSection({
  onOpenModal,
  showHeading = true,
}: ServicesSectionProps) {
  const contextOpenModal = useTrialModal();
  const openModal = onOpenModal ?? contextOpenModal;

  return (
    <section id="programs" className="bg-[#F8F9FA] py-8 text-[#1A1A1A] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-end ${showHeading ? "justify-between" : "justify-end"
            }`}
        >
          {showHeading ? (
            <SectionHeading
              eyebrow={SERVICES_SECTION.eyebrow}
              heading={SERVICES_SECTION.heading}
              subheading={SERVICES_SECTION.subheading}
              theme="light"
            />
          ) : (
            <h2 className="sr-only">{SERVICES_SECTION.heading}</h2>
          )}
          <button
            type="button"
            onClick={() => openModal({ mode: "freePass" })}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-[#1A1A1A]/15 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#1A1A1A] shadow-sm transition-all hover:border-[#D92626] hover:text-[#D92626] cursor-pointer sm:px-5 sm:py-3 sm:text-sm lg:self-end"
          >
            Book a Coach Tour <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 grid gap-3 sm:mt-12 sm:gap-8 md:grid-cols-2">
          {SERVICES_SECTION.services.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <Reveal key={service.id} delay={idx * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:rounded-3xl">
                  {/* Card Media */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1E1E24]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F]/75 via-transparent to-transparent" />
                    <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#0D0D0F]/85 px-3 py-1 text-type-meta font-bold uppercase tracking-label-mobile text-[#C8FF00] backdrop-blur-sm sm:left-5 sm:top-5 sm:tracking-wider">
                      {service.tag}
                    </div>
                    <div className="absolute bottom-4 left-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#D92626] text-white shadow-lg">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-8">
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-type-card font-extrabold uppercase tracking-tight text-[#1A1A1A] sm:text-3xl">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-type-body leading-[1.55] line-clamp-3 text-[#52525B] sm:mt-3 sm:text-base sm:leading-relaxed sm:line-clamp-none">
                        {service.description}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-[#E4E4E7] pt-4 sm:mt-5 sm:space-y-2.5 sm:pt-5">
                        {service.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm font-medium text-[#1A1A1A]"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D92626]/10 text-[#D92626]">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-2">
                      <button
                        type="button"
                        onClick={() => openModal({ mode: "freePass" })}
                        className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#D92626] transition-colors hover:text-[#1A1A1A] cursor-pointer"
                      >
                        Try {service.title} <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
