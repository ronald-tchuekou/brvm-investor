import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

/** Conteneur blanc arrondi avec ombre légère, brique de base de la mise en page. */
export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`mb-3.5 rounded-[14px] border border-slate-200 bg-white px-[18px] py-4 shadow-[0_2px_10px_#0001] ${className}`}
    >
      {children}
    </div>
  );
}
