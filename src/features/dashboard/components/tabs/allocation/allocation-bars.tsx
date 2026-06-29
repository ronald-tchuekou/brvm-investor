import { COLORS } from "../../../colors";
import type { AllocationReal } from "../../../types";
import { Card } from "../../ui/card";
import { SectionTitle } from "../../ui/section-title";

interface AllocationBarsProps {
  allocReal: AllocationReal[];
}

function ecartColor(ecart: number): string {
  if (ecart < -3) return COLORS.red;
  if (ecart > 3) return COLORS.orange;
  return COLORS.green;
}

/** Barres de progression comparant l'allocation réelle à la cible. */
export function AllocationBars({ allocReal }: AllocationBarsProps) {
  return (
    <Card>
      <SectionTitle icon="📊">Allocation réelle vs cible</SectionTitle>
      {allocReal.map((s) => (
        <div key={s.name} className="mb-2.5">
          <div className="mb-1 flex justify-between text-xs">
            <span className="font-semibold">{s.name}</span>
            <span className="font-bold" style={{ color: ecartColor(s.ecart) }}>
              {s.real.toFixed(1)} % ({s.ecart >= 0 ? "+" : ""}
              {s.ecart.toFixed(1)} %)
            </span>
          </div>
          <div className="relative h-3.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="absolute h-full rounded-full transition-[width] duration-300"
              style={{ background: s.color, opacity: 0.8, width: `${Math.min(s.real, 100)}%` }}
            />
            <div
              className="absolute top-0 h-full border-r-2 border-slate-600"
              style={{ left: `${s.target}%` }}
            />
          </div>
        </div>
      ))}
    </Card>
  );
}
