import { COLORS } from "../../../colors";
import { MILESTONE_YEARS, PMT, START_YEAR } from "../../../constants";
import { fmtCompact } from "../../../utils/format";
import { futureValue } from "../../../utils/finance";
import { Card } from "../../ui/card";
import { SectionTitle } from "../../ui/section-title";

/** Cartes de jalons clés pour le scénario central (10 %/an). */
export function MilestoneGrid() {
  return (
    <Card>
      <SectionTitle icon="🗓️">Jalons clés – Scénario central (10 %/an)</SectionTitle>
      <div className="flex flex-wrap gap-2.5">
        {MILESTONE_YEARS.map((yr) => {
          const cap = futureValue(0.1, yr * 12);
          const inv = PMT * yr * 12;
          return (
            <div
              key={yr}
              className="flex-[1_1_140px] rounded-[10px] px-2 py-3 text-center"
              style={{ background: `${COLORS.teal}12`, border: `1px solid ${COLORS.teal}30` }}
            >
              <div className="mb-1 text-[11px] text-slate-500">
                An {yr} ({START_YEAR + yr})
              </div>
              <div className="text-[17px] font-extrabold text-brand-teal">
                {fmtCompact(cap)} FCFA
              </div>
              <div className="text-[10px] text-slate-400">
                vs {fmtCompact(inv)} FCFA versés
              </div>
              <div className="text-[11px] font-bold text-brand-green">
                ×{(cap / inv).toFixed(1)}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
