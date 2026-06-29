import { Card } from "../../ui/card";
import { SectionTitle } from "../../ui/section-title";

interface ProgressSimulatorProps {
  months: number;
  onChange: (months: number) => void;
}

/** Curseur de simulation du nombre de mois investis. */
export function ProgressSimulator({ months, onChange }: ProgressSimulatorProps) {
  return (
    <Card>
      <SectionTitle icon="📅">Simulateur de progression</SectionTitle>
      <div className="flex items-center gap-3">
        <span className="min-w-[70px] text-xs text-slate-500">Mois {months}</span>
        <input
          type="range"
          min={1}
          max={360}
          value={months}
          onChange={(e) => onChange(Number(e.target.value))}
          className="flex-1 accent-brand-teal"
        />
        <span className="min-w-[65px] text-[13px] font-bold text-brand-teal">
          An {(months / 12).toFixed(1)}
        </span>
      </div>
    </Card>
  );
}
