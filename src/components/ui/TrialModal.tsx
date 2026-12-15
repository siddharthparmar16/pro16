"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  X,
  CheckCircle2,
  ArrowRight,
  Phone,
  MessageCircle,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { TrialPlanSelection } from "@/components/layout/SiteShell";
import {
  LEAD_SLOTS,
  LeadSlot,
  buildWhatsAppLeadUrl,
  getTelUrl,
  getWhatsAppSupportUrl,
} from "@/lib/lead-schema";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";

interface TrialModalProps {
  isOpen: boolean;
  mode: "plan" | "freePass";
  plan?: TrialPlanSelection;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function TrialModal({ isOpen, mode, plan, onClose }: TrialModalProps) {
  const pathname = usePathname();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [slot, setSlot] = useState<LeadSlot | "">("");
  const [website, setWebsite] = useState("");
  const startedAtRef = useRef<number>(0);

  const dialogRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const { status, errorMessage, fieldErrors, submittedLead, submit, reset } =
    useLeadSubmit();

  const handleClose = useCallback(() => {
    if (status === "success") {
      reset();
      setName("");
      setPhone("");
      setSlot("");
      setWebsite("");
      startedAtRef.current = 0;
    }
    onClose();
  }, [status, reset, onClose]);

  // Body scroll lock, focus restore, focus trap, and Escape handling
  useEffect(() => {
    if (!isOpen) return;

    if (startedAtRef.current === 0) {
      startedAtRef.current = Date.now();
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      if (nameInputRef.current) {
        nameInputRef.current.focus();
      } else {
        dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)?.focus();
      }
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  const isPlanMode = mode === "plan" && Boolean(plan);
  const titleText =
    isPlanMode && plan
      ? `Lock in ${plan.label} at ${plan.priceText}`
      : "Claim your free 3-day pass";
  const interestId = isPlanMode && plan ? plan.id : "free-pass";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submit({
      name,
      phone,
      interest: interestId,
      slot,
      website,
      startedAt: startedAtRef.current,
      source: "modal",
      page: pathname || "/",
    });
  };

  const whatsappUrl = submittedLead
    ? buildWhatsAppLeadUrl({
        name: submittedLead.name,
        planLabel: isPlanMode && plan ? plan.label : submittedLead.interestLabel,
        priceText: isPlanMode && plan ? plan.priceText : submittedLead.priceText,
      })
    : getWhatsAppSupportUrl();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-lg rounded-2xl border border-white/15 bg-[#1E1E24] p-4 text-[#F5F5F5] shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-xl text-[#A1A1AA] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {status !== "success" ? (
          <>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#D92626]/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FF6B6B]">
              {isPlanMode && plan ? `${plan.label} • ${plan.priceText}` : "Free 3-Day Gym Pass"}
            </div>
            <h3
              id="trial-modal-title"
              className="mt-2.5 pr-10 font-[family-name:var(--font-display)] text-type-h2 font-extrabold uppercase tracking-tight text-white sm:mt-3 sm:text-4xl"
            >
              {titleText}
            </h3>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5 sm:mt-6 sm:space-y-4" noValidate>
              {/* Honeypot field */}
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="modal-website">Website</label>
                <input
                  id="modal-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="modal-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#D4D4D8]"
                >
                  Full Name *
                </label>
                <input
                  ref={nameInputRef}
                  id="modal-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={60}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  aria-invalid={Boolean(fieldErrors.name)}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#0D0D0F] px-3.5 py-2.5 text-type-input text-white placeholder:text-zinc-500 focus:border-[#C8FF00] focus:outline-none sm:px-4 sm:py-3 sm:text-sm"
                />
                {fieldErrors.name ? (
                  <p className="mt-1 text-xs text-[#FF6B6B]">{fieldErrors.name}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="modal-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#D4D4D8]"
                >
                  Mobile Number *
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  aria-invalid={Boolean(fieldErrors.phone)}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#0D0D0F] px-3.5 py-2.5 text-type-input text-white placeholder:text-zinc-500 focus:border-[#C8FF00] focus:outline-none sm:px-4 sm:py-3 sm:text-sm"
                />
                {fieldErrors.phone ? (
                  <p className="mt-1 text-xs text-[#FF6B6B]">{fieldErrors.phone}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="modal-slot"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#D4D4D8]"
                >
                  Preferred Time Slot (Optional)
                </label>
                <select
                  id="modal-slot"
                  value={slot}
                  onChange={(e) => setSlot(e.target.value as LeadSlot | "")}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#0D0D0F] px-3.5 py-2.5 text-type-input text-white focus:border-[#C8FF00] focus:outline-none sm:px-4 sm:py-3 sm:text-sm"
                >
                  <option value="">Anytime (5 AM – 11 PM)</option>
                  {LEAD_SLOTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {status === "error" && errorMessage ? (
                <div
                  role="alert"
                  className="rounded-xl border border-[#D92626]/40 bg-[#D92626]/10 p-3 text-xs text-[#FCA5A5]"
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
                className="mt-2 w-full"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                  </>
                ) : isPlanMode ? (
                  <>
                    Submit Enquiry <ArrowRight className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    Claim Free Pass <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#C8FF00]/15 text-[#C8FF00]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-extrabold uppercase text-white">
              DETAILS RECEIVED
            </h3>
            <p className="mt-2 text-sm text-[#D4D4D8]">
              We&apos;ve got your details. The Pro 16 team will contact you.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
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
              <Button onClick={handleClose} variant="outlineLight" size="md">
                Close
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
