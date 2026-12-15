"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, CalendarCheck, CheckCircle2, Clock } from "lucide-react";
import { HERO_CONTENT, GYM_BRAND } from "@/data/gym-config";
import { Button } from "@/components/ui/Button";
import { useTrialModal, type OpenModalOptions } from "@/components/layout/SiteShell";

interface HeroSectionProps {
  onOpenModal?: (options?: OpenModalOptions) => void;
}

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const contextOpenModal = useTrialModal();
  const openModal = onOpenModal ?? contextOpenModal;

  return (
    <section className="relative overflow-hidden bg-[#0D0D0F] text-[#F5F5F5]">
      {/* Subtle diagonal crimson energy glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[520px] w-[520px] rounded-full bg-[#D92626]/15 blur-[130px]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:gap-10 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-20">
        {/* Left Split: Bold Typography & Conversion CTAs */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D92626]/40 bg-[#D92626]/15 px-3 py-1 text-type-meta font-bold uppercase tracking-label-mobile text-[#FF6B6B] sm:px-3.5 sm:py-1.5 sm:text-xs sm:tracking-[0.16em]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D92626] sm:h-2 sm:w-2" />
            {HERO_CONTENT.eyebrow} • {GYM_BRAND.cityPlaceholder}
          </div>

          <h1 className="mt-4 font-[family-name:var(--font-display)] text-type-h1 font-extrabold uppercase leading-[0.94] tracking-tight text-white sm:mt-6 sm:text-5xl xl:text-[4.5rem]">
            {HERO_CONTENT.headlineLine1}
            <span className="block text-[#D92626]">{HERO_CONTENT.headlineLine2}</span>
          </h1>

          <p className="mt-3 max-w-xl text-type-body leading-[1.55] line-clamp-4 text-[#D4D4D8] sm:mt-6 sm:text-base sm:leading-relaxed sm:line-clamp-none lg:text-lg">
            {HERO_CONTENT.subheadline}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-3.5">
            <Button
              variant="accent"
              size="lg"
              onClick={() => openModal({ mode: "freePass" })}
              className="w-full sm:w-auto"
            >
              {HERO_CONTENT.primaryCta}
              <ArrowRight className="h-5 w-5" />
            </Button>

            <Button
              variant="outlineLight"
              size="lg"
              href="/memberships"
              className="w-full sm:w-auto"
            >
              <CalendarCheck className="h-5 w-5 text-[#C8FF00]" />
              {HERO_CONTENT.secondaryCta}
            </Button>
          </div>

          {/* Quick Trust Highlights */}
          <div className="mt-5 grid grid-cols-1 gap-2 border-t border-white/10 pt-4 text-type-secondary text-[#A1A1AA] sm:mt-9 sm:grid-cols-3 sm:gap-3 sm:pt-6 sm:text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C8FF00]" />
              <span>2,500 Sq. Ft. • Chilled AC</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C8FF00]" />
              <span>24 Steam Baths Included</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C8FF00]" />
              <span>Open 365 Days • Free Wi-Fi</span>
            </div>
          </div>
        </motion.div>

        {/* Right Split: High-Impact Photography + Floating Access Card */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/15 bg-[#1E1E24] shadow-2xl lg:aspect-[5/5]">
            <Image
              src={HERO_CONTENT.heroImage}
              alt={HERO_CONTENT.heroImageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            {/* Gradient scrim for readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F]/85 via-transparent to-[#0D0D0F]/20" />

            {/* Crimson accent corner bar */}
            <div className="absolute left-0 top-8 h-16 w-1.5 rounded-r-full bg-[#D92626]" />

            {/* Floating Club Access Card */}
            <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/15 bg-[#0D0D0F]/85 p-3 backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6 sm:rounded-2xl sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D92626] text-white sm:h-10 sm:w-10 sm:rounded-xl">
                    <Clock className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <span className="block text-type-meta font-bold uppercase tracking-label-mobile text-[#C8FF00] sm:text-xs sm:tracking-[0.16em]">
                      {HERO_CONTENT.floatingCard.label}
                    </span>
                    <span className="block font-[family-name:var(--font-display)] text-type-card font-bold uppercase text-white sm:text-2xl">
                      {HERO_CONTENT.floatingCard.value}
                    </span>
                  </div>
                </div>
                <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-type-meta font-medium text-[#D4D4D8] sm:px-3 sm:py-1.5 sm:text-xs">
                  {HERO_CONTENT.floatingCard.note}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
