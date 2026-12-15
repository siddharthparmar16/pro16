import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { CredibilityStrip } from "@/components/sections/CredibilityStrip";
import { StatsSection } from "@/components/sections/StatsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { MembershipSection } from "@/components/sections/MembershipSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TrainersSection } from "@/components/sections/TrainersSection";
import { LeadCaptureSection } from "@/components/sections/LeadCaptureSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Pro 16 Fitness | Best Gym in Vavol, Gandhinagar",
  description:
    "Join Pro 16 Fitness in Vavol, Gandhinagar for personal training, weight loss, CrossFit-style conditioning & strength. Book your free 3-day trial today.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* Dark Split-Screen Hero */}
      <HeroSection />

      {/* Light Credibility Pillars */}
      <CredibilityStrip />

      {/* Dark Facility Stats Cards */}
      <StatsSection />

      {/* Light Training Programs / Services */}
      <ServicesSection />

      {/* Dark Transparent Memberships */}
      <MembershipSection />

      {/* Light Interactive Facility Gallery */}
      <GallerySection />

      {/* Trainers */}
      <TrainersSection />

      {/* Light Conversion Lead Capture */}
      <LeadCaptureSection />
    </>
  );
}
