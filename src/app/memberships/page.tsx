import type { Metadata } from "next";
import { MEMBERSHIPS_SECTION } from "@/data/gym-config";
import { PageHeader } from "@/components/ui/PageHeader";
import { MembershipSection } from "@/components/sections/MembershipSection";
import { TrainersSection } from "@/components/sections/TrainersSection";
import { CredibilityStrip } from "@/components/sections/CredibilityStrip";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "New Year Offer & PT Plans | Pro 16 Fitness Gandhinagar",
  description: `Pro 16 Fitness Vavol ${MEMBERSHIPS_SECTION.eyebrow} from ${MEMBERSHIPS_SECTION.plans[0].offerPrice} & personal trainer plans from ${MEMBERSHIPS_SECTION.personalTrainerPlans[0].priceText}/mo. 24 steam baths, chilled AC & Free Wi-Fi.`,
  path: "/memberships",
});

export default function MembershipsPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Memberships"
        eyebrow={MEMBERSHIPS_SECTION.eyebrow}
        title="GYM MEMBERSHIPS IN VAVOL, GANDHINAGAR"
        description={MEMBERSHIPS_SECTION.subheading}
        compact
      />
      <MembershipSection showHeading={false} />
      <TrainersSection />
      <CredibilityStrip />
    </>
  );
}
