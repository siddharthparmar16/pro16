"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { LEAD_CAPTURE_SECTION, GYM_BRAND } from "@/data/gym-config";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  LEAD_INTEREST_OPTIONS,
  LEAD_SLOTS,
  LeadSlot,
  buildWhatsAppLeadUrl,
  getTelUrl,
  getWhatsAppSupportUrl,
} from "@/lib/lead-schema";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";

export function LeadCaptureSection() {
  const pathname = usePathname();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(
    LEAD_INTEREST_OPTIONS[0]?.id ?? "free-pass"
  );
  const [slot, setSlot] = useState<LeadSlot | "">("");
  const [website, setWebsite] = useState("");
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const { status, errorMessage, fieldErrors, submittedLead, submit, reset } =
    useLeadSubmit();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submit({
      name,
      phone,
      interest,
      slot,
      website,
      startedAt: startedAtRef.current,
      source: "join-section",
      page: pathname || "/",
    });
  };

  const handleReset = () => {
    reset();
    setName("");
    setPhone("");
    setSlot("");
    setWebsite("");
    startedAtRef.current = Date.now();
  };

  const whatsappUrl = submittedLead
    ? buildWhatsAppLeadUrl({
        name: submittedLead.name,
        planLabel: submittedLead.interestLabel,
        priceText: submittedLead.priceText,
      })
    : getWhatsAppSupportUrl();

  return (
    <section id="join" className="bg-[#F8F9FA] py-8 text-[#1A1A1A] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="overflow-hidden rounded-2xl bg-[#0D0D0F] text-[#F5F5F5] shadow-2xl sm:rounded-[2rem]">
            <div className="grid lg:grid-cols-12">
              {/* Left Column: High-Impact Conversion Copy */}
              <div className="relative flex flex-col justify-between bg-gradient-to-br from-[#D92626] via-[#B91C1C] to-[#1E1E24] p-4 sm:p-10 lg:col-span-6 lg:p-12">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-black/25 px-3 py-1 text-type-meta font-bold uppercase tracking-label-mobile text-[#C8FF00] sm:px-3.5 sm:text-xs sm:tracking-[0.16em]">
                    {LEAD_CAPTURE_SECTION.eyebrow}
                  </span>
                  <h2 className="mt-2.5 font-[family-name:var(--font-display)] text-type-h2 font-extrabold uppercase leading-[0.96] tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-6xl">
                    {LEAD_CAPTURE_SECTION.heading}
                  </h2>
                  <p className="mt-2 hidden max-w-lg text-sm leading-relaxed text-white/90 sm:mt-4 sm:block sm:text-base">
                    {LEAD_CAPTURE_SECTION.subheading}
                  </p>

                  <ul className="mt-6 hidden space-y-3 lg:block lg:mt-8 lg:space-y-3.5">
                    {LEAD_CAPTURE_SECTION.perks.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-start gap-2.5 text-sm font-medium text-white sm:gap-3"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00] sm:h-5 sm:w-5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 hidden space-y-2 border-t border-white/20 pt-5 text-xs text-white/85 lg:block lg:mt-10 lg:pt-6 lg:text-sm">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-[#C8FF00]" />
                    {GYM_BRAND.addressPlaceholder}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-[#C8FF00]" />
                    {GYM_BRAND.hours[0].days} {GYM_BRAND.hours[0].time} • {GYM_BRAND.hours[1].time}
                  </p>
                </div>
              </div>

              {/* Right Column: Lead Form */}
              <div className="bg-[#1E1E24] p-4 sm:p-10 lg:col-span-6 lg:p-12">
                {status !== "success" ? (
                  <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-5" noValidate>
                    {/* Honeypot field */}
                    <div
                      className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                      aria-hidden="true"
                    >
                      <label htmlFor="lead-website">Website</label>
                      <input
                        id="lead-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>

                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-type-card font-extrabold uppercase text-white sm:text-3xl">
                        RESERVE YOUR VISIT
                      </h3>
                      <p className="mt-1 text-type-secondary text-[#A1A1AA] sm:text-sm">
                        Share your mobile number and preferred plan or trial pass.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="lead-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#D4D4D8]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="lead-name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={60}
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        aria-invalid={Boolean(fieldErrors.name)}
                        className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#0D0D0F] px-3.5 py-2.5 text-type-input text-white placeholder:text-zinc-500 focus:border-[#C8FF00] focus:outline-none sm:px-4 sm:py-3.5 sm:text-sm"
                      />
                      {fieldErrors.name ? (
                        <p className="mt-1 text-xs text-[#FF6B6B]">{fieldErrors.name}</p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#D4D4D8]"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        aria-invalid={Boolean(fieldErrors.phone)}
                        className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#0D0D0F] px-3.5 py-2.5 text-type-input text-white placeholder:text-zinc-500 focus:border-[#C8FF00] focus:outline-none sm:px-4 sm:py-3.5 sm:text-sm"
                      />
                      {fieldErrors.phone ? (
                        <p className="mt-1 text-xs text-[#FF6B6B]">{fieldErrors.phone}</p>
                      ) : null}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="lead-interest"
                          className="block text-xs font-bold uppercase tracking-wider text-[#D4D4D8]"
                        >
                          Interested In *
                        </label>
                        <select
                          id="lead-interest"
                          value={interest}
                          onChange={(e) => setInterest(e.target.value)}
                          aria-invalid={Boolean(fieldErrors.interest)}
                          className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#0D0D0F] px-3.5 py-2.5 text-type-input text-white focus:border-[#C8FF00] focus:outline-none sm:px-4 sm:py-3.5 sm:text-sm"
                        >
                          {LEAD_INTEREST_OPTIONS.map((option) => (
                            <option key={option.id} value={option.id}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                        {fieldErrors.interest ? (
                          <p className="mt-1 text-xs text-[#FF6B6B]">{fieldErrors.interest}</p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="lead-slot"
                          className="block text-xs font-bold uppercase tracking-wider text-[#D4D4D8]"
                        >
                          Preferred Slot (Optional)
                        </label>
                        <select
                          id="lead-slot"
                          value={slot}
                          onChange={(e) => setSlot(e.target.value as LeadSlot | "")}
                          className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#0D0D0F] px-3.5 py-2.5 text-type-input text-white focus:border-[#C8FF00] focus:outline-none sm:px-4 sm:py-3.5 sm:text-sm"
                        >
                          <option value="">Anytime (5 AM – 11 PM)</option>
                          {LEAD_SLOTS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {status === "error" && errorMessage ? (
                      <div
                        role="alert"
                        className="rounded-xl border border-[#D92626]/40 bg-[#D92626]/10 p-3.5 text-xs text-[#FCA5A5]"
                      >
                        <div className="flex items-start gap-2">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B6B]" />
                          <div>
                            <p className="font-medium text-white">{errorMessage}</p>
                            <div className="mt-2 flex flex-wrap gap-3">
                              <a
                                href={getTelUrl()}
                                className="inline-flex items-center gap-1.5 font-semibold text-[#C8FF00] underline-offset-2 hover:underline"
                              >
                                <Phone className="h-3.5 w-3.5" />
                                Call Now
                              </a>
                              <a
                                href={getWhatsAppSupportUrl()}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 font-semibold text-[#C8FF00] underline-offset-2 hover:underline"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                                WhatsApp Us
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : null}

                    <Button
                      type="submit"
                      variant="accent"
                      size="lg"
                      disabled={status === "submitting"}
                      className="w-full"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" /> Sending...
                        </>
                      ) : (
                        <>
                          Submit Enquiry <ArrowRight className="h-5 w-5" />
                        </>
                      )}
                    </Button>
                  </form>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C8FF00]/15 text-[#C8FF00]">
                      <CheckCircle2 className="h-9 w-9" />
                    </div>
                    <h3 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-extrabold uppercase text-white">
                      DETAILS RECEIVED
                    </h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#D4D4D8]">
                      We&apos;ve got your details. The Pro 16 team will contact you.
                    </p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <Button
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="accent"
                        size="md"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Continue on WhatsApp
                      </Button>
                      <Button
                        variant="outlineLight"
                        size="md"
                        onClick={handleReset}
                      >
                        Submit Another Enquiry
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
