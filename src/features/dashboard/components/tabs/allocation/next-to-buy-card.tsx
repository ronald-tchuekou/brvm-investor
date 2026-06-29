import type { AllocationReal } from "../../../types";
import { Card } from "../../ui/card";
import { SectionTitle } from "../../ui/section-title";

interface NextToBuyCardProps {
  item: AllocationReal;
}

/** Met en avant la valeur la plus sous-pondérée à renforcer ce mois-ci. */
export function NextToBuyCard({ item }: NextToBuyCardProps) {
  return (
    <Card>
      <SectionTitle icon="🛒">Prochaine action à acheter</SectionTitle>
      <div
        className="rounded-xl px-3.5 py-4 text-center"
        style={{ background: `${item.color}12`, border: `2px solid ${item.color}` }}
      >
        <div className="text-2xl font-extrabold" style={{ color: item.color }}>
          {item.name}
        </div>
        <div className="mt-1.5 text-[13px] text-slate-500">
          Écart : {item.ecart.toFixed(1)} % sous sa cible ({item.target} %)
        </div>
        <div className="mt-1.5 text-[11px] text-slate-400">
          Ce mois-ci, investissez vos 50 000 FCFA prioritairement dans cette action.
        </div>
      </div>
    </Card>
  );
}
