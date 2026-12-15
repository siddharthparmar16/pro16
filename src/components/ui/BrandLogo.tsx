import React from "react";
import Link from "next/link";
import Image from "next/image";
import { GYM_BRAND } from "@/data/gym-config";

interface BrandLogoProps {
  className?: string;
  priority?: boolean;
}

/**
 * Brand logo image linking to the home page.
 */
export function BrandLogo({ className = "h-12 w-auto sm:h-15", priority = false }: BrandLogoProps) {
  return (
    <Link href="/" className="group inline-flex shrink-0 items-center">
      <Image
        src={GYM_BRAND.logo}
        alt={`${GYM_BRAND.name} — ${GYM_BRAND.tagline}`}
        width={1360}
        height={765}
        priority={priority}
        className={`object-contain transition-transform duration-200 group-hover:scale-[1.03] ${className}`}
      />
    </Link>
  );
}
