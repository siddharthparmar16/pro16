/**
 * Design tokens exported for programmatic access alongside CSS variables in globals.css.
 */
export const DESIGN_TOKENS = {
  colors: {
    primary: "#D92626",
    primaryHover: "#B91C1C",
    secondary: "#1E1E24",
    accent: "#C8FF00",
    accentHover: "#B5E600",
    backgroundLight: "#F8F9FA",
    surfaceLight: "#FFFFFF",
    backgroundDark: "#0D0D0F",
    surfaceDark: "#1E1E24",
    textDark: "#1A1A1A",
    textLight: "#F5F5F5",
  },
  radii: {
    card: "1rem",
    pill: "9999px",
    button: "0.75rem",
  },
} as const;
