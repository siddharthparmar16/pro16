import type { Metadata } from "next";
import { GYM_BRAND, MEMBERSHIPS_SECTION } from "@/data/gym-config";
import { formatInr } from "@/lib/format";

/**
 * PLACEHOLDER SEO CONFIGURATION
 * ---------------------------------------------------------------------------
 * Update these values before production deployment:
 * 1. Set NEXT_PUBLIC_SITE_URL in your hosting environment (or update fallback URL).
 * 2. Paste your Google Search Console verification token into `googleSiteVerification`.
 * 3. Verify exact GPS coordinates for Sahajanand S Plus, Uvarsad-Vavol Rd in `geo`.
 */
export const SEO_CONFIG = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://pro16fitness.example",
  googleSiteVerification: "", // Placeholder: paste Google Search Console verification token
  geo: {
    // Placeholder: Gandhinagar / Vavol area coordinates — verify exact pin on Google Maps
    latitude: 23.2156,
    longitude: 72.6369,
  },
  priceRange: `${formatInr(
    Math.min(
      ...MEMBERSHIPS_SECTION.plans.map((p) => p.price),
      ...MEMBERSHIPS_SECTION.personalTrainerPlans.map((p) => p.price)
    )
  )} - ${formatInr(
    Math.max(
      ...MEMBERSHIPS_SECTION.plans.map((p) => p.price),
      ...MEMBERSHIPS_SECTION.personalTrainerPlans.map((p) => p.price)
    )
  )}`,
  defaultOgImage: "/images/hero-gym.jpg",
  keywords: [
    "Pro 16 Fitness",
    "best gym in Gandhinagar",
    "gym in Vavol Gandhinagar",
    "fitness center near me",
    "personal training Gandhinagar",
    "weight loss program Gandhinagar",
    "CrossFit conditioning Gandhinagar",
    "Uvarsad-Vavol Rd gym",
  ],
} as const;

interface BuildMetadataInput {
  title: string;
  description: string;
  path: "/" | "/programs" | "/memberships" | "/join";
}

/**
 * Builds consistent Next.js page metadata with canonical URL, Open Graph, and Twitter tags.
 */
export function buildPageMetadata({
  title,
  description,
  path,
}: BuildMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: GYM_BRAND.name,
      title,
      description,
      url: path,
      images: [
        {
          url: SEO_CONFIG.defaultOgImage,
          width: 1200,
          height: 630,
          alt: `${GYM_BRAND.name} — Gym & Fitness Center in Vavol, Gandhinagar`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SEO_CONFIG.defaultOgImage],
    },
  };
}

/**
 * Generates Schema.org ExerciseGym / HealthClub JSON-LD structured data for local SEO.
 */
export function getGymJsonLd() {
  const siteUrl = SEO_CONFIG.siteUrl.replace(/\/$/, "");

  return {
    "@context": "https://schema.org",
    "@type": ["ExerciseGym", "HealthClub"],
    "@id": `${siteUrl}/#gym`,
    name: GYM_BRAND.name,
    description: GYM_BRAND.description,
    url: siteUrl,
    telephone: "+919327033522",
    priceRange: SEO_CONFIG.priceRange,
    image: [
      `${siteUrl}/images/hero-gym.jpg`,
      `${siteUrl}/images/strength-zone.jpg`,
      `${siteUrl}/images/group-hiit.jpg`,
    ],
    logo: `${siteUrl}/images/logo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Shop 109, 110 and 111, Sahajanand S Plus, Uvarsad-Vavol Rd, New Vavol",
      addressLocality: "Gandhinagar",
      addressRegion: "Gujarat",
      postalCode: "382016",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SEO_CONFIG.geo.latitude,
      longitude: SEO_CONFIG.geo.longitude,
    },
    hasMap: GYM_BRAND.mapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "05:00",
        closes: "23:00",
      },
    ],
    sameAs: [GYM_BRAND.instagramUrl],
    areaServed: ["Vavol", "New Vavol", "Uvarsad", "Kudasan", "Gandhinagar"],
  };
}
