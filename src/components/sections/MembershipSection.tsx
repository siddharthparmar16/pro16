"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Check, ArrowRight, Sparkles, Tag, UserCheck, CalendarClock } from "lucide-react";
import {
  HEADLINE_INCLUSIONS,
  MEMBERSHIPS_SECTION,
  OFFER,
} from "@/data/gym-config";
import { formatOfferEndDate } from "@/lib/format";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { useTrialModal, type OpenModalOptions } from "@/components/layout/SiteShell";

interface MembershipSectionProps {
  onOpenModal?: (options?: OpenModalOptions) => void;
  showHeading?: boolean;
}

const emptySubscribe = () => () => {};

function isOfferExpiredClient(endsOn?: string): boolean {
  if (!endsOn) return false;
  const endMs = Date.parse(`${endsOn}T23:59:59`);
  if (Number.isNaN(endMs)) return false;
  return Date.now() > endMs;
}

export function MembershipSection({
  onOpenModal,
  showHeading = true,
}: MembershipSectionProps) {
  const contextOpenModal = useTrialModal();
  const openModal = onOpenModal ?? contextOpenModal;
  const [showAllIncluded, setShowAllIncluded] = useState(false);

  const isOfferPast = useSyncExternalStore(
    emptySubscribe,
    () => isOfferExpiredClient(OFFER.endsOn),
    () => false
  );

  const showOfferEndDate = Boolean(OFFER.endsOn) && !isOfferPast;
  const offerEndDateText = OFFER.endsOn ? formatOfferEndDate(OFFER.endsOn) : "";

  return (
    <section
      id="memberships"
      className={`bg-[#0D0D0F] text-[#F5F5F5] ${
        showHeading
          ? "py-8 sm:py-20 lg:py-24"
          : "pt-6 pb-8 sm:pt-8 sm:pb-20 lg:pt-10 lg:pb-24"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
          {showHeading ? (
            <SectionHeading
              eyebrow={MEMBERSHIPS_SECTION.eyebrow}
              heading={MEMBERSHIPS_SECTION.heading}
              subheading={MEMBERSHIPS_SECTION.subheading}
              theme="dark"
            />
          ) : (
            <h2 className="sr-only">{MEMBERSHIPS_SECTION.heading}</h2>
          )}

          <div className="flex flex-wrap items-center gap-2">
            {showOfferEndDate ? (
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#1E1E24] px-3 py-2 text-type-meta font-semibold uppercase tracking-label-mobile text-[#E4E4E7] sm:px-3.5 sm:text-xs sm:tracking-wider">
                <CalendarClock className="h-3.5 w-3.5 text-[#D92626]" />
                <span>Offer ends {offerEndDateText}</span>
              </div>
            ) : null}
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#C8FF00]/30 bg-[#C8FF00]/10 px-3.5 py-2 text-type-meta font-bold uppercase tracking-label-mobile text-[#C8FF00] sm:px-4 sm:py-2.5 sm:text-xs sm:tracking-wider">
              <Tag className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              <span>{MEMBERSHIPS_SECTION.spotOfferNote}</span>
            </div>
          </div>
        </div>

        {/* New Year Offer Gym Membership Plans */}
        <div
          className={`grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 ${
            showHeading ? "mt-6 sm:mt-12" : "mt-5 sm:mt-8"
          }`}
        >
          {MEMBERSHIPS_SECTION.plans.map((plan, idx) => {
            const isPopular = Boolean(plan.isHighlighted);

            return (
              <Reveal key={plan.id} delay={idx * 0.06}>
                <div
                  className={`relative flex h-full flex-col justify-between rounded-2xl p-3.5 transition-all duration-300 sm:rounded-3xl sm:p-6 ${
                    isPopular
                      ? "border-2 border-[#C8FF00] bg-gradient-to-b from-[#251619] via-[#1E1E24] to-[#1E1E24] shadow-[0_20px_60px_rgba(217,38,38,0.18)]"
                      : "border border-white/10 bg-[#1E1E24] hover:border-white/25"
                  }`}
                >
                  {plan.badge ? (
                    <div className="absolute -top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#C8FF00] px-2.5 py-0.5 text-type-meta font-extrabold uppercase tracking-label-mobile text-[#1A1A1A] sm:-top-3.5 sm:left-6 sm:gap-1.5 sm:px-3.5 sm:py-1 sm:text-xs sm:tracking-wider">
                      <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      {plan.badge}
                    </div>
                  ) : null}

                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-type-card font-extrabold uppercase tracking-tight text-white sm:text-3xl">
                      {plan.duration}
                    </h3>

                    <div className="mt-2.5 border-y border-white/10 py-2.5 sm:mt-3.5 sm:py-4">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span className="font-[family-name:var(--font-display)] text-type-price font-extrabold text-white sm:text-5xl">
                          {plan.offerPrice}
                        </span>
                        <span className="text-type-meta font-semibold text-[#A1A1AA] line-through decoration-[#D92626] decoration-2 sm:text-lg">
                          {plan.originalPriceText}
                        </span>
                      </div>
                      <p className="mt-1 text-type-meta font-medium text-[#D4D4D8] sm:text-xs">
                        {plan.monthlyEffectiveText}/mo
                      </p>
                      <p className="mt-1 inline-flex items-center rounded-md bg-[#C8FF00]/15 px-2 py-0.5 text-type-meta font-bold text-[#C8FF00]">
                        Save {plan.savingsText}
                      </p>
                    </div>

                    <ul className="mt-3.5 hidden space-y-2 sm:block">
                      {HEADLINE_INCLUSIONS.map((inc) => (
                        <li
                          key={inc.id}
                          className="flex items-start gap-2 text-xs text-[#D4D4D8]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8FF00]" />
                          <span>{inc.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3 sm:mt-5 sm:pt-2">
                    <Button
                      variant={isPopular ? "accent" : "outlineLight"}
                      size="sm"
                      onClick={() =>
                        openModal({
                          mode: "plan",
                          plan: {
                            id: plan.id,
                            label: plan.duration,
                            priceText: plan.offerPrice,
                          },
                        })
                      }
                      className="w-full sm:min-h-11 sm:px-6 sm:py-2.5 sm:text-sm"
                    >
                      {plan.ctaLabel} <ArrowRight className="hidden h-4 w-4 sm:inline" />
                    </Button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Personal Trainer Packages */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#141418] p-4 sm:mt-14 sm:rounded-3xl sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#D92626]/20 px-3 py-1 text-type-meta font-bold uppercase tracking-label-mobile text-[#FF6B6B] sm:text-xs sm:tracking-[0.14em]">
                <UserCheck className="h-3.5 w-3.5" />
                {MEMBERSHIPS_SECTION.personalTrainerHeading}
              </div>
              <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-type-h2 font-extrabold uppercase tracking-tight text-white sm:text-4xl">
                1-ON-1 PERSONAL TRAINING PLANS
              </h3>
              <p className="mt-1.5 max-w-2xl text-type-secondary leading-[1.55] text-[#A1A1AA] sm:text-sm sm:leading-relaxed">
                {MEMBERSHIPS_SECTION.personalTrainerSubheading}
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-6">
            {MEMBERSHIPS_SECTION.personalTrainerPlans.map((pt, idx) => {
              const isPopular = Boolean(pt.isHighlighted);
              return (
                <Reveal key={pt.id} delay={idx * 0.06}>
                  <div
                    className={`relative flex h-full flex-col justify-between rounded-xl p-2.5 transition-all sm:rounded-2xl sm:p-6 ${
                      isPopular
                        ? "border-2 border-[#D92626] bg-[#1E1E24]"
                        : "border border-white/10 bg-[#1E1E24] hover:border-white/25"
                    }`}
                  >
                    {pt.badge ? (
                      <div className="absolute -top-2.5 left-2 inline-flex items-center gap-1 rounded-full bg-[#D92626] px-2 py-0.5 text-type-meta font-extrabold uppercase tracking-label-mobile text-white sm:-top-3 sm:left-5 sm:px-3 sm:text-xs sm:tracking-wider">
                        {pt.badge}
                      </div>
                    ) : null}

                    <div>
                      <h4 className="font-[family-name:var(--font-display)] text-base font-extrabold uppercase leading-tight tracking-tight text-white sm:text-2xl">
                        <span className="hidden sm:inline">Personal Trainer — </span>
                        {pt.duration}
                      </h4>
                      <div className="mt-2 border-y border-white/10 py-2 sm:mt-3 sm:py-3">
                        <span className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#C8FF00] sm:text-4xl">
                          {pt.priceText}
                        </span>
                        <p className="mt-0.5 text-type-meta text-[#D4D4D8] sm:mt-1 sm:text-xs">
                          {pt.monthlyEffectiveText}/mo
                          <span className="hidden sm:inline"> • Dedicated 1-on-1 coaching</span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 sm:mt-5">
                      <Button
                        variant={isPopular ? "primary" : "outlineLight"}
                        size="sm"
                        onClick={() =>
                          openModal({
                            mode: "plan",
                            plan: {
                              id: pt.id,
                              label: `Personal Trainer — ${pt.duration}`,
                              priceText: pt.priceText,
                            },
                          })
                        }
                        className="w-full !px-2 sm:!min-h-11 sm:!px-6 sm:!py-2.5 sm:!text-sm"
                      >
                        Enquire<span className="hidden sm:inline"> about PT</span>{" "}
                        <ArrowRight className="hidden h-4 w-4 sm:inline" />
                      </Button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* What You Get For This Price */}
        <div className="mt-8 sm:mt-14">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <h3 className="font-[family-name:var(--font-display)] text-type-card font-extrabold uppercase tracking-tight text-white sm:text-3xl">
              {MEMBERSHIPS_SECTION.includedHeading}
            </h3>
            <span className="inline-flex w-fit items-center rounded-full bg-[#D92626] px-3.5 py-1 text-type-meta font-extrabold uppercase tracking-label-mobile text-white sm:text-xs sm:tracking-wider">
              {MEMBERSHIPS_SECTION.steamHighlight}
            </span>
          </div>

          <div className="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
            {MEMBERSHIPS_SECTION.includedFeatures.map((feat, idx) => (
              <div
                key={feat.id}
                className={`items-start gap-2.5 rounded-2xl border border-white/10 bg-[#1E1E24] p-4 ${
                  idx >= 5 && !showAllIncluded ? "hidden sm:flex" : "flex"
                }`}
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C8FF00]/15 text-[#C8FF00]">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <div>
                  <div className="text-type-secondary font-bold text-white sm:text-sm">
                    {feat.title}
                  </div>
                  <div className="mt-0.5 text-type-meta leading-snug text-[#A1A1AA] sm:text-xs">
                    {feat.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            aria-expanded={showAllIncluded}
            onClick={() => setShowAllIncluded((prev) => !prev)}
            className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl border border-white/15 bg-[#1E1E24] px-4 py-2 text-type-meta font-bold uppercase tracking-label-mobile text-[#C8FF00] transition-colors hover:border-[#C8FF00] cursor-pointer sm:hidden"
          >
            {showAllIncluded ? "Show fewer" : "See all included"}
          </button>
        </div>
      </div>
    </section>
  );
}
