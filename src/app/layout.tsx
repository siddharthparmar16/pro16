import type { Metadata } from "next";
import { Barlow_Condensed, Plus_Jakarta_Sans } from "next/font/google";
import { GYM_BRAND } from "@/data/gym-config";
import { SiteShell } from "@/components/layout/SiteShell";
import { SEO_CONFIG, getGymJsonLd } from "@/lib/seo";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SEO_CONFIG.siteUrl),
  title: `${GYM_BRAND.name} | Best Gym in Vavol, Gandhinagar`,
  description:
    "Join Pro 16 Fitness in Vavol, Gandhinagar for personal training, weight loss, CrossFit-style conditioning & strength. Book your free 3-day trial today.",
  keywords: [...SEO_CONFIG.keywords],
  robots: {
    index: true,
    follow: true,
  },
  ...(SEO_CONFIG.googleSiteVerification
    ? { verification: { google: SEO_CONFIG.googleSiteVerification } }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getGymJsonLd();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${barlowCondensed.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] transition-colors duration-200 selection:bg-[#C8FF00] selection:text-[#1A1A1A] dark:bg-[#0D0D0F] dark:text-[#F5F5F5]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
