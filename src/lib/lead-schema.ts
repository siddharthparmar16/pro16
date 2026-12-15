import { GYM_BRAND, MEMBERSHIPS_SECTION } from "@/data/gym-config";

export const LEAD_SLOTS = ["Morning", "Afternoon", "Evening"] as const;
export type LeadSlot = (typeof LEAD_SLOTS)[number];

export interface LeadInterestOption {
  id: string;
  label: string;
  priceText: string;
}

export const LEAD_INTEREST_OPTIONS: LeadInterestOption[] = [
  {
    id: "free-pass",
    label: "Free 3-Day Gym Pass",
    priceText: "Free",
  },
  ...MEMBERSHIPS_SECTION.plans.map((plan) => ({
    id: plan.id,
    label: `Gym Membership — ${plan.duration} (${plan.offerPrice})`,
    priceText: plan.offerPrice,
  })),
  ...MEMBERSHIPS_SECTION.personalTrainerPlans.map((pt) => ({
    id: pt.id,
    label: `Personal Trainer — ${pt.duration} (${pt.priceText})`,
    priceText: pt.priceText,
  })),
];

export const ALLOWED_INTEREST_IDS = LEAD_INTEREST_OPTIONS.map((item) => item.id);

export interface LeadSubmissionPayload {
  name: string;
  phone: string;
  interest: string;
  slot?: LeadSlot | "";
  website?: string;
  startedAt: number;
  source?: "modal" | "join-section";
  page?: string;
}

export interface ValidatedLead {
  name: string;
  phone: string;
  interest: string;
  interestLabel: string;
  priceText: string;
  slot?: LeadSlot;
  source: "modal" | "join-section";
  page: string;
  submittedAt: string;
}

export interface LeadApiResponse {
  ok: boolean;
  error?: string;
  fieldErrors?: Partial<Record<"name" | "phone" | "interest" | "slot", string>>;
  lead?: ValidatedLead;
}

export const MIN_FORM_FILL_MS = 2000;

/**
 * Strips spaces, "+91", and a leading "0" from an Indian mobile number.
 */
export function normalizeIndianPhone(raw: string): string {
  let cleaned = raw.replace(/\s+/g, "");
  if (cleaned.startsWith("+91")) {
    cleaned = cleaned.slice(3);
  }
  if (cleaned.startsWith("0")) {
    cleaned = cleaned.slice(1);
  }
  return cleaned;
}

export function getInterestOption(id: string): LeadInterestOption | undefined {
  return LEAD_INTEREST_OPTIONS.find((opt) => opt.id === id);
}

export function buildWhatsAppLeadUrl(params: {
  name: string;
  planLabel: string;
  priceText?: string;
}): string {
  const digits = GYM_BRAND.phonePlaceholder.replace(/\D/g, "");
  const pricePart =
    params.priceText && params.priceText !== "Free"
      ? ` (${params.priceText})`
      : "";
  const message = `Hi ${GYM_BRAND.name}, my name is ${params.name.trim()}. I just submitted an enquiry for ${params.planLabel}${pricePart}.`;
  return `https://wa.me/91${digits}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppSupportUrl(): string {
  const digits = GYM_BRAND.phonePlaceholder.replace(/\D/g, "");
  return `https://wa.me/91${digits}`;
}

export function getTelUrl(): string {
  const digits = GYM_BRAND.phonePlaceholder.replace(/\D/g, "");
  return `tel:${digits}`;
}

export type LeadValidationResult =
  | { ok: true; data: ValidatedLead }
  | {
      ok: false;
      error: string;
      fieldErrors?: Partial<Record<"name" | "phone" | "interest" | "slot", string>>;
      spam?: boolean;
    };

export function validateLeadPayload(
  input: unknown,
  options: { checkTiming?: boolean; nowMs?: number } = {}
): LeadValidationResult {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const raw = input as Record<string, unknown>;
  const honeypot = typeof raw.website === "string" ? raw.website.trim() : "";
  if (honeypot.length > 0) {
    return { ok: false, error: "Invalid submission.", spam: true };
  }

  const startedAt = typeof raw.startedAt === "number" ? raw.startedAt : Number.NaN;
  if (options.checkTiming) {
    const nowMs = options.nowMs ?? Date.now();
    if (!Number.isFinite(startedAt) || nowMs - startedAt < MIN_FORM_FILL_MS) {
      return { ok: false, error: "Submission was too fast. Please try again.", spam: true };
    }
  }

  const fieldErrors: Partial<Record<"name" | "phone" | "interest" | "slot", string>> = {};

  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  if (name.length < 2 || name.length > 60) {
    fieldErrors.name = "Please enter your name (2–60 characters).";
  }

  const rawPhone = typeof raw.phone === "string" ? raw.phone : "";
  const phone = normalizeIndianPhone(rawPhone);
  if (!/^[6-9]\d{9}$/.test(phone)) {
    fieldErrors.phone = "Enter a valid 10-digit Indian mobile number.";
  }

  const interest = typeof raw.interest === "string" ? raw.interest.trim() : "";
  const interestOption = getInterestOption(interest);
  if (!interestOption) {
    fieldErrors.interest = "Please select a valid membership or pass option.";
  }

  const rawSlot = typeof raw.slot === "string" ? raw.slot.trim() : "";
  let slot: LeadSlot | undefined;
  if (rawSlot.length > 0) {
    if ((LEAD_SLOTS as readonly string[]).includes(rawSlot)) {
      slot = rawSlot as LeadSlot;
    } else {
      fieldErrors.slot = "Please select a valid preferred time slot.";
    }
  }

  if (Object.keys(fieldErrors).length > 0 || !interestOption) {
    const firstError =
      fieldErrors.name ||
      fieldErrors.phone ||
      fieldErrors.interest ||
      fieldErrors.slot ||
      "Please check your details and try again.";
    return { ok: false, error: firstError, fieldErrors };
  }

  const source = raw.source === "join-section" ? "join-section" : "modal";
  const rawPage = typeof raw.page === "string" ? raw.page.trim() : "/";
  const page = rawPage.startsWith("/") && rawPage.length <= 120 ? rawPage : "/";

  return {
    ok: true,
    data: {
      name,
      phone,
      interest: interestOption.id,
      interestLabel: interestOption.label,
      priceText: interestOption.priceText,
      ...(slot ? { slot } : {}),
      source,
      page,
      submittedAt: new Date().toISOString(),
    },
  };
}
