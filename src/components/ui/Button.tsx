import React from "react";
import Link from "next/link";

export type ButtonVariant = "accent" | "primary" | "dark" | "outlineLight" | "outlineDark";
export type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  accent:
    "bg-[#C8FF00] text-[#1A1A1A] hover:bg-[#b5e600] shadow-[0_8px_24px_rgba(200,255,0,0.22)] hover:shadow-[0_10px_28px_rgba(200,255,0,0.34)]",
  primary:
    "bg-[#D92626] text-[#F5F5F5] hover:bg-[#b91c1c] shadow-[0_8px_24px_rgba(217,38,38,0.28)]",
  dark: "bg-[#1E1E24] text-[#F5F5F5] hover:bg-[#2a2a32]",
  outlineLight:
    "border border-white/25 bg-white/5 text-[#F5F5F5] hover:border-[#C8FF00] hover:text-[#C8FF00]",
  outlineDark:
    "border border-[#1A1A1A]/20 bg-transparent text-[#1A1A1A] hover:border-[#D92626] hover:text-[#D92626]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3.5 py-1.5 text-xs tracking-wider sm:min-h-10 sm:px-4 sm:py-2",
  md: "min-h-10 px-5 py-2 text-xs tracking-wide sm:min-h-11 sm:px-6 sm:py-2.5 sm:text-sm",
  lg: "min-h-11 px-5 py-2.5 text-sm tracking-wide sm:min-h-13 sm:px-7 sm:py-3.5 sm:text-base",
};

export function Button({
  variant = "accent",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-xl font-bold uppercase transition-all duration-200 cursor-pointer active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00] disabled:opacity-50 disabled:pointer-events-none";

  const combined = `${baseClasses} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    return (
      <Link href={href} className={combined} {...anchorProps}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combined} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
