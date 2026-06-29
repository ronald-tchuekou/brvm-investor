import type { ReactNode } from "react";

type InfoVariant = "amber" | "blue";

const VARIANTS: Record<InfoVariant, string> = {
  amber: "bg-[#FEFCE8] border-[#FEF08A] text-[#92400E]",
  blue: "bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]",
};

interface InfoBannerProps {
  children: ReactNode;
  variant?: InfoVariant;
}

/** Bandeau d'information contextuelle en tête d'onglet. */
export function InfoBanner({ children, variant = "amber" }: InfoBannerProps) {
  return (
    <div
      className={`mb-3.5 rounded-[10px] border px-3.5 py-2.5 text-xs ${VARIANTS[variant]}`}
    >
      {children}
    </div>
  );
}
