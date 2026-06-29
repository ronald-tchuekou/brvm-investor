import { ALLOCATION } from "../../../constants";
import { Card } from "../../ui/card";
import { SectionTitle } from "../../ui/section-title";

interface PositionInputsProps {
  portfolio: Record<string, number>;
  onChange: (name: string, value: number) => void;
}

/** Saisie de la valeur actuelle de chaque position du portefeuille. */
export function PositionInputs({ portfolio, onChange }: PositionInputsProps) {
  return (
    <Card>
      <SectionTitle icon="🎯">Valeur actuelle de chaque position (FCFA)</SectionTitle>
      {ALLOCATION.map((s) => (
        <div key={s.name} className="mb-2 flex items-center gap-2.5">
          <div
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ background: s.color }}
          />
          <span className="min-w-[100px] text-[13px] font-bold text-brand-navy">
            {s.name}
          </span>
          <input
            type="number"
            min={0}
            value={portfolio[s.name]}
            onChange={(e) => onChange(s.name, Number(e.target.value))}
            placeholder="0"
            className="flex-1 rounded-lg border-[1.5px] border-slate-200 px-3 py-1.5 text-[13px] outline-none"
          />
          <span className="min-w-[70px] text-right text-[11px] text-slate-400">
            Cible : {s.target} %
          </span>
        </div>
      ))}
    </Card>
  );
}
