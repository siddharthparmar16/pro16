import type { Metadata } from "next";
import { SERVICES_SECTION } from "@/data/gym-config";
import { PageHeader } from "@/components/ui/PageHeader";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { CredibilityStrip } from "@/components/sections/CredibilityStrip";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Programs & Personal Training | Pro 16 Fitness Gandhinagar",
  description:
    "2,500 sq. ft. strength floor with Pro Ultimate equipments, cardio studio, 1-on-1 personal training & steambath at Pro 16 Fitness in Vavol, Gandhinagar.",
  path: "/programs",
});

export default function ProgramsPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Programs"
        eyebrow={SERVICES_SECTION.eyebrow}
        title="TRAINING PROGRAMS & PERSONAL TRAINING IN GANDHINAGAR"
        description={SERVICES_SECTION.subheading}
      />
      <ServicesSection showHeading={false} />
      <CredibilityStrip />
    </>
  );
}
