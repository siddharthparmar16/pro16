/**
 * CENTRALIZED GYM CONFIGURATION & CONTENT — PRO 16 FITNESS
 * ---------------------------------------------------------------------------
 * Single source of truth for gym details, numeric pricing, offer window,
 * personal trainer packages, and included facility features.
 */

import { formatInr } from "@/lib/format";

export interface NavItem {
  label: string;
  href: string;
}

export interface CredibilityItem {
  id: string;
  title: string;
  description: string;
  icon: "ShieldCheck" | "Clock" | "Users" | "Sparkles";
}

export interface StatCardItem {
  id: string;
  value: string;
  label: string;
  sublabel: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  icon: "Dumbbell" | "Flame" | "UserCheck" | "HeartPulse";
}

export interface RawMembershipPlan {
  id: string;
  duration: string;
  months: number;
  price: number;
  originalPrice: number;
  badge?: string;
  isHighlighted?: boolean;
  ctaLabel: string;
}

export interface MembershipPlan extends RawMembershipPlan {
  offerPrice: string;
  originalPriceText: string;
  monthlyEffectivePrice: number;
  monthlyEffectiveText: string;
  savings: number;
  savingsText: string;
  savingsPercent: number;
}

export interface RawPersonalTrainerPlan {
  id: string;
  duration: string;
  months: number;
  price: number;
  badge?: string;
  isHighlighted?: boolean;
  ctaLabel: string;
}

export interface PersonalTrainerPlan extends RawPersonalTrainerPlan {
  priceText: string;
  monthlyEffectivePrice: number;
  monthlyEffectiveText: string;
}

export interface IncludedFeatureItem {
  id: string;
  title: string;
  detail: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Strength Floor" | "Cardio Studio" | "Personal Training" | "Steambath & Shower";
  caption: string;
  src: string;
  alt: string;
}

export interface TrainerItem {
  id: string;
  name: string;
  role: string;
  image?: string;
  imageAlt?: string;
  isPlaceholder?: boolean;
}

export const OFFER: { name: string; endsOn?: string } = {
  name: "New Year Offer",
  endsOn: "2027-01-01",
};

export const HEADLINE_INCLUSION_IDS = ["inc-steam", "inc-ac", "inc-365"] as const;

const RAW_PLANS: RawMembershipPlan[] = [
  {
    id: "plan-1m",
    duration: "1 Month",
    months: 1,
    price: 3000,
    originalPrice: 4500,
    ctaLabel: "Get this offer",
  },
  {
    id: "plan-3m",
    duration: "3 Months",
    months: 3,
    price: 6000,
    originalPrice: 8000,
    ctaLabel: "Get this offer",
  },
  {
    id: "plan-6m",
    duration: "6 Months",
    months: 6,
    price: 10000,
    originalPrice: 12000,
    ctaLabel: "Get this offer",
  },
  {
    id: "plan-12m",
    duration: "12 Months",
    months: 12,
    price: 15000,
    originalPrice: 18000,
    badge: "BEST VALUE",
    isHighlighted: true,
    ctaLabel: "Get this offer",
  },
];

const DERIVED_PLANS: MembershipPlan[] = RAW_PLANS.map((plan) => {
  const monthlyEffectivePrice = Math.round(plan.price / plan.months);
  const savings = Math.max(0, plan.originalPrice - plan.price);
  const savingsPercent =
    plan.originalPrice > 0 ? Math.round((savings / plan.originalPrice) * 100) : 0;

  return {
    ...plan,
    offerPrice: formatInr(plan.price),
    originalPriceText: formatInr(plan.originalPrice),
    monthlyEffectivePrice,
    monthlyEffectiveText: formatInr(monthlyEffectivePrice),
    savings,
    savingsText: formatInr(savings),
    savingsPercent,
  };
});

const RAW_PT_PLANS: RawPersonalTrainerPlan[] = [
  {
    id: "pt-1m",
    duration: "1 Month",
    months: 1,
    price: 9999,
    ctaLabel: "Enquire about PT",
  },
  {
    id: "pt-6m",
    duration: "6 Months",
    months: 6,
    price: 49999,
    badge: "POPULAR PT",
    isHighlighted: true,
    ctaLabel: "Enquire about PT",
  },
  {
    id: "pt-12m",
    duration: "12 Months",
    months: 12,
    price: 84999,
    ctaLabel: "Enquire about PT",
  },
];

const DERIVED_PT_PLANS: PersonalTrainerPlan[] = RAW_PT_PLANS.map((pt) => {
  const monthlyEffectivePrice = Math.round(pt.price / pt.months);
  return {
    ...pt,
    priceText: formatInr(pt.price),
    monthlyEffectivePrice,
    monthlyEffectiveText: formatInr(monthlyEffectivePrice),
  };
});

export const GYM_BRAND = {
  name: "Pro 16 Fitness",
  fullName: "Pro 16 Fitness",
  logo: "/images/logo.png",
  logoMark: "P16",
  clubLabel: "Stronger than yesterday",
  copyrightYear: "2026",
  tagline: "Stronger than yesterday",
  description:
    "Pro 16 Fitness at Sahajanand S Plus, Uvarsad-Vavol Rd in Vavol, Gandhinagar — 2,500 sq. ft. air-conditioned gym with Pro Ultimate equipments, cardio studio, 24 steam baths included, and certified personal trainers.",
  cityPlaceholder: "Vavol, Gandhinagar",
  addressPlaceholder:
    "Shop 109, 110 and 111, Sahajanand S Plus, Uvarsad-Vavol Rd, New, Vavol, Gandhinagar, Gujarat 382016",
  mapsUrl: "https://maps.app.goo.gl/Hwjd63WzYcdPFKBx5",
  instagramUrl: "https://www.instagram.com/pro16fitnessvavol/",
  phonePlaceholder: "9327033522",
  hours: [
    { days: "Mon – Sun", time: "5:00 AM – 11:00 PM" },
    { days: "Open", time: "365 Days (Sundays Open)" },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Programs", href: "/programs" },
  { label: "Facility", href: "/#facility" },
  { label: "Memberships", href: "/memberships" },
];

export const HERO_CONTENT = {
  eyebrow: "SAHAJANAND S PLUS • UVARSAD-VAVOL RD",
  headlineLine1: "PRO 16 FITNESS",
  headlineLine2: "BEST GYM IN VAVOL, GANDHINAGAR.",
  subheadline:
    "2,500 sq. ft. big gym space with Pro Ultimate high-quality equipments, central & chilled AC, cardio studio, customized training app, 24 steam baths included, and personal trainers available.",
  primaryCta: "Join Now",
  secondaryCta: "View New Year Offer",
  heroImage: "/images/hero-gym.jpg",
  heroImageAlt:
    "Strength training floor with Pro Ultimate equipment at Pro 16 Fitness in Vavol, Gandhinagar",
  floatingCard: {
    label: "OPEN 365 DAYS (SUNDAYS OPEN)",
    value: "5:00 AM – 11:00 PM",
    note: "Spot Booking Discounts Available",
  },
} as const;

export const CREDIBILITY_ITEMS: CredibilityItem[] = [
  {
    id: "space-equipment",
    title: "2,500 Sq. Ft. Gym Space",
    description:
      "Spacious training floor featuring Pro Ultimate high-quality equipments and a dedicated studio room for cardio training.",
    icon: "Sparkles",
  },
  {
    id: "chilled-ac",
    title: "Central & Chilled AC",
    description:
      "Climate-controlled workout environment with Free Wi-Fi, premium tripod gym entry, and a customized training app.",
    icon: "ShieldCheck",
  },
  {
    id: "steam-baths",
    title: "24 Steam Baths Included",
    description:
      "Dedicated steambath and shower facilities with 24 steam bath sessions included directly in your membership price.",
    icon: "Users",
  },
  {
    id: "open-365",
    title: "Open 365 Days (5 AM – 11 PM)",
    description:
      "Full-day gym access every single day of the year—including Sundays—so you never miss a workout.",
    icon: "Clock",
  },
];

export const STATS_SECTION = {
  eyebrow: "FACILITY HIGHLIGHTS",
  heading: "2,500 SQ. FT. BUILT FOR RESULTS.",
  subheading:
    "Every membership at Pro 16 Fitness Vavol includes Pro Ultimate equipment, cardio studio access, chilled AC, and steam bath sessions.",
  cards: [
    {
      id: "sqft",
      value: "2,500",
      label: "Sq. Ft. Big Gym Space",
      sublabel: "Pro Ultimate high-quality equipments",
    },
    {
      id: "hours",
      value: "5AM–11PM",
      label: "Full Day Open",
      sublabel: "Flexible morning to late-evening access",
    },
    {
      id: "days",
      value: "365",
      label: "Days Open a Year",
      sublabel: "Open on all Sundays & holidays",
    },
    {
      id: "steam",
      value: "24",
      label: "Steam Baths Included",
      sublabel: "Steambath & shower included in price",
    },
  ] satisfies StatCardItem[],
};

export const SERVICES_SECTION = {
  eyebrow: "WHAT WE OFFER",
  heading: "TRAINING, CARDIO & RECOVERY IN ONE PLACE",
  subheading:
    "Train smarter in New Vavol, Gandhinagar with Pro Ultimate strength machines, a cardio studio room, 1-on-1 personal training, and steambath recovery.",
  services: [
    {
      id: "strength-floor",
      title: "Pro Ultimate Strength Floor",
      tag: "2,500 SQ. FT. SPACE",
      description:
        "Train across our 2,500 sq. ft. air-conditioned gym floor stocked with Pro Ultimate high-quality equipments for strength, muscle building, and fat loss.",
      highlights: [
        "Pro Ultimate high-quality equipments",
        "Central & chilled AC environment",
        "Premium tripod gym entry & Free Wi-Fi",
      ],
      image: "/images/strength-zone.jpg",
      imageAlt:
        "2,500 sq ft strength training floor with Pro Ultimate equipments at Pro 16 Fitness Vavol, Gandhinagar",
      icon: "Dumbbell",
    },
    {
      id: "cardio-studio",
      title: "Cardio Training Studio",
      tag: "CARDIO & FAT LOSS",
      description:
        "Dedicated studio room for cardio training paired with a customized training app to track workouts, endurance, and weight loss milestones.",
      highlights: [
        "Dedicated studio room for cardio training",
        "Customized training app included",
        "Full-day access from 5:00 AM to 11:00 PM",
      ],
      image: "/images/group-hiit.jpg",
      imageAlt:
        "Studio room for cardio training inside Pro 16 Fitness in Vavol, Gandhinagar",
      icon: "Flame",
    },
    {
      id: "personal-training",
      title: "1-on-1 Personal Trainer",
      tag: "PERSONAL TRAINER AVAILABLE",
      description:
        "Accelerate strength, weight loss, and body transformation with dedicated personal training plans available for 1 month, 6 months, or 12 months.",
      highlights: [
        `${DERIVED_PT_PLANS[0].priceText} / month personal training`,
        `${DERIVED_PT_PLANS[1].priceText} / 6 months • ${DERIVED_PT_PLANS[2].priceText} / 12 months`,
        "Customized training & progress tracking",
      ],
      image: "/images/personal-training.jpg",
      imageAlt:
        "Personal trainer guiding a member during strength training at Pro 16 Fitness Gandhinagar",
      icon: "UserCheck",
    },
    {
      id: "steambath-shower",
      title: "Steambath & Shower Suite",
      tag: "24 STEAM BATHS INCLUDED",
      description:
        "Recover after intense training sessions with clean shower amenities and 24 steam baths included directly in your gym membership price.",
      highlights: [
        "24 steam baths included in the price",
        "Clean steambath and shower facilities",
        "Open all 365 days including Sundays",
      ],
      image: "/images/recovery-lounge.jpg",
      imageAlt:
        "Steambath and shower recovery area at Pro 16 Fitness Vavol, Gandhinagar",
      icon: "HeartPulse",
    },
  ] satisfies ServiceItem[],
};

const INCLUDED_FEATURES: IncludedFeatureItem[] = [
  {
    id: "inc-equip",
    title: "Pro Ultimate High Quality Equipments",
    detail: "Commercial-grade strength & training machines",
  },
  {
    id: "inc-steam",
    title: "Steambath and Shower",
    detail: "24 steam baths included in the price",
  },
  {
    id: "inc-ac",
    title: "Central & Chilled AC Environment",
    detail: "Cool, comfortable workouts year-round",
  },
  {
    id: "inc-cardio",
    title: "Studio Room for Cardio Training",
    detail: "Dedicated space for cardio & stamina",
  },
  {
    id: "inc-365",
    title: "365 Days Open (Sundays Open)",
    detail: "Never miss a session on weekends or holidays",
  },
  {
    id: "inc-app",
    title: "Customized Training App",
    detail: "Structured workout tracking on your phone",
  },
  {
    id: "inc-hours",
    title: "Full Day Open: 5 AM to 11.00 PM",
    detail: "18 hours of daily training flexibility",
  },
  {
    id: "inc-space",
    title: "2,500 Sqft Area Big Gym Space",
    detail: "Spacious layout without overcrowding",
  },
  {
    id: "inc-tripod",
    title: "Premium Tripod Gym Entry",
    detail: "Fast, secure member access",
  },
  {
    id: "inc-wifi",
    title: "Free Wi-Fi",
    detail: "High-speed connectivity across the gym floor",
  },
];

export const HEADLINE_INCLUSIONS = HEADLINE_INCLUSION_IDS.map((id) =>
  INCLUDED_FEATURES.find((feat) => feat.id === id)
).filter((item): item is IncludedFeatureItem => Boolean(item));

export const MEMBERSHIPS_SECTION = {
  eyebrow: OFFER.name.toUpperCase(),
  heading: "JOIN NOW & SAVE MORE",
  subheading:
    "Lock in our New Year Offer gym membership rates or add a dedicated personal trainer. Spot booking discounts available at the time of booking.",
  spotOfferNote: "SPOT BOOKING DISCOUNTS AVAILABLE AT THE TIME OF BOOKING",
  steamHighlight: "24 STEAM BATHS INCLUDED IN THE PRICE",
  plans: DERIVED_PLANS,
  personalTrainerHeading: "PERSONAL TRAINER AVAILABLE",
  personalTrainerSubheading:
    "Dedicated 1-on-1 personal training packages tailored to your fitness, strength, and weight loss goals.",
  personalTrainerPlans: DERIVED_PT_PLANS,
  includedHeading: "WHAT YOU GET FOR THIS PRICE",
  includedFeatures: INCLUDED_FEATURES,
};

export const GALLERY_SECTION = {
  eyebrow: "INSIDE THE CLUB",
  heading: "TOUR PRO 16 FITNESS VAVOL",
  subheading:
    "Explore our 2,500 sq. ft. training floor, cardio studio room, personal training area, and steambath & shower suite.",
  items: [
    {
      id: "gal-1",
      title: "2,500 Sq. Ft. Strength Floor",
      category: "Strength Floor",
      caption: "Pro Ultimate high-quality equipments inside a spacious AC gym floor.",
      src: "/images/strength-zone.jpg",
      alt: "2,500 sq ft strength floor with Pro Ultimate equipments at Pro 16 Fitness Gandhinagar",
    },
    {
      id: "gal-2",
      title: "Free Weights & Barbell Zone",
      category: "Strength Floor",
      caption: "Train harder every day from 5:00 AM to 11:00 PM, 365 days a year.",
      src: "/images/hero-gym.jpg",
      alt: "Barbell and free weights area at Pro 16 Fitness in Vavol, Gandhinagar",
    },
    {
      id: "gal-3",
      title: "Studio Room for Cardio Training",
      category: "Cardio Studio",
      caption: "Dedicated cardio training room supported by our customized training app.",
      src: "/images/group-hiit.jpg",
      alt: "Cardio training studio room inside Pro 16 Fitness Vavol",
    },
    {
      id: "gal-4",
      title: "1-on-1 Personal Training",
      category: "Personal Training",
      caption: "Personal trainer plans available for 1 month, 6 months, and 12 months.",
      src: "/images/personal-training.jpg",
      alt: "Personal trainer coaching a member at Pro 16 Fitness Gandhinagar",
    },
    {
      id: "gal-5",
      title: "Steambath & Shower Area",
      category: "Steambath & Shower",
      caption: "Steambath and shower facilities—24 steam baths included in your membership.",
      src: "/images/recovery-lounge.jpg",
      alt: "Steambath and shower facility at Pro 16 Fitness Vavol, Gandhinagar",
    },
  ] satisfies GalleryItem[],
};

export const LEAD_CAPTURE_SECTION = {
  eyebrow: "CLAIM YOUR FREE 3-DAY PASS",
  heading: "EXPERIENCE PRO 16 FITNESS IN VAVOL, GANDHINAGAR.",
  subheading:
    "Visit Shop 109–111 at Sahajanand S Plus on Uvarsad-Vavol Rd. Lock in New Year Offer rates and ask about spot booking discounts at the time of booking.",
  perks: [
    "2,500 sq. ft. gym space with Pro Ultimate equipments & central chilled AC",
    "24 steam baths included, studio cardio room, Free Wi-Fi & training app",
    `Personal trainer plans available (${DERIVED_PT_PLANS.map((pt) => `${pt.priceText}/${pt.duration.toLowerCase()}`).join(" • ")})`,
  ],
} as const;

export const TRAINERS_SECTION = {
  eyebrow: "MEET THE COACHES",
  heading: "CERTIFIED PERSONAL TRAINERS",
  subheading:
    "Train 1-on-1 with dedicated coaches at Pro 16 Fitness Vavol for strength, weight loss, and structured progression.",
  trainers: [
    {
      id: "trainer-1",
      name: "Hiran Joshi",
      role: "Personal Trainer",
      image: "/images/trainers/hiren-joshi.jpeg",
      imageAlt: "Hiran Joshi — Personal Trainer at Pro 16 Fitness in Vavol, Gandhinagar",
    },
    {
      id: "trainer-2",
      name: "[Trainer 2 Name]",
      role: "Personal Trainer",
      isPlaceholder: true,
    },
    {
      id: "trainer-3",
      name: "[Trainer 3 Name]",
      role: "Personal Trainer",
      isPlaceholder: true,
    },
    {
      id: "trainer-4",
      name: "[Trainer 4 Name]",
      role: "Personal Trainer",
      isPlaceholder: true,
    },
  ] satisfies TrainerItem[],
} as const;
