import type { Metadata } from "next";
import { GYM_BRAND } from "@/data/gym-config";
import { PageHeader } from "@/components/ui/PageHeader";
import { LeadCaptureSection } from "@/components/sections/LeadCaptureSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Book a Free 3-Day Trial | Pro 16 Fitness Gandhinagar",
  description:
    "Visit Pro 16 Fitness at Sahajanand S Plus, Uvarsad-Vavol Rd, Gandhinagar. Claim New Year Offer plans, personal training & spot booking discounts.",
  path: "/join",
});

export default function JoinPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Free Pass"
        eyebrow="VISIT THE CLUB"
        title="BOOK YOUR FREE 3-DAY GYM TRIAL IN VAVOL, GANDHINAGAR"
        description={`Visit ${GYM_BRAND.name} at Sahajanand S Plus, Uvarsad-Vavol Rd to explore our strength floor, group conditioning, and personal training with zero sales pressure.`}
      />
      <LeadCaptureSection />
    </>
  );
}
