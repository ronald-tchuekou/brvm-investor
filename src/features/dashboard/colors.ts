/**
 * Palette de marque utilisée à la fois par les classes Tailwind (`brand-*`,
 * déclarées dans `globals.css`) et par le code JS qui a besoin des valeurs
 * hexadécimales brutes (Recharts, styles dérivés d'une donnée).
 */
export const COLORS = {
  navy: "#0D1B2A",
  blue: "#1B5E8C",
  teal: "#0E7C7B",
  gold: "#E8A020",
  green: "#16A34A",
  red: "#DC2626",
  orange: "#EA580C",
  grey: "#6B7280",
  purple: "#7C3AED",
} as const;

export type BrandColorName = keyof typeof COLORS;
export type BrandColor = (typeof COLORS)[BrandColorName];
