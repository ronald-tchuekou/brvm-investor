import { fmtFull } from "../../utils/format";

interface TooltipEntry {
  name?: string;
  value?: number;
  color?: string;
}

interface ChartTooltipProps {
  active?: boolean;
  label?: string | number;
  payload?: TooltipEntry[];
}

/** Infobulle Recharts personnalisée affichant les montants en FCFA. */
export function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs shadow-[0_4px_16px_#0002]">
      <p className="mb-1 font-bold text-brand-navy">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="my-0.5" style={{ color: p.color }}>
          {p.name}: {fmtFull(Number(p.value ?? 0))} FCFA
        </p>
      ))}
    </div>
  );
}
