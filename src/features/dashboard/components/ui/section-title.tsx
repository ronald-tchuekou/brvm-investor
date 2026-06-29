import type { ReactNode } from "react";

interface SectionTitleProps {
  icon: ReactNode;
  children: ReactNode;
}

/** Titre de section avec icône, utilisé en tête des cartes. */
export function SectionTitle({ icon, children }: SectionTitleProps) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <span className="text-lg">{icon}</span>
      <span className="text-sm font-bold text-brand-navy">{children}</span>
    </div>
  );
}
