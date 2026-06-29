import type { ReactNode } from "react";

interface KpiBoxProps {
  label: string;
  value: ReactNode;
  color: string;
  icon: ReactNode;
  sub?: string;
}

/** Indicateur clé coloré (background/bordure dérivés de `color`). */
export function KpiBox({ label, value, sub, color, icon }: KpiBoxProps) {
  return (
    <div
      className="min-w-0 flex-1 rounded-xl px-2.5 py-3.5 text-center"
      style={{ background: `${color}18`, border: `1.5px solid ${color}44` }}
    >
      <div className="mb-1 text-[22px]">{icon}</div>
      <div className="text-xl font-extrabold leading-tight" style={{ color }}>
        {value}
      </div>
      <div className="mt-1 text-[11px] font-semibold text-slate-500">{label}</div>
      {sub && <div className="mt-0.5 text-[10px] text-slate-400">{sub}</div>}
    </div>
  );
}
