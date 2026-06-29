import { COLORS } from "../../../colors";
import { PMT } from "../../../constants";
import { fmtCompact } from "../../../utils/format";
import { futureValue } from "../../../utils/finance";
import { KpiBox } from "../../ui/kpi-box";

interface KpiRowProps {
  months: number;
}

/** Rangée d'indicateurs clés dérivés du nombre de mois simulés. */
export function KpiRow({ months }: KpiRowProps) {
  const cumulInvesti = months * PMT;
  const capitalEst = futureValue(0.1, months);
  const mult = cumulInvesti > 0 ? capitalEst / cumulInvesti : 1;

  return (
    <div className="mb-3.5 flex gap-2.5">
      <KpiBox icon="🗓️" label="Mois investis" value={months} color={COLORS.teal} />
      <KpiBox
        icon="💸"
        label="Total investi"
        value={`${fmtCompact(cumulInvesti)} FCFA`}
        color={COLORS.blue}
      />
      <KpiBox
        icon="📈"
        label="Capital estimé (10 %/an)"
        value={`${fmtCompact(capitalEst)} FCFA`}
        color={COLORS.green}
        sub="Scénario central"
      />
      <KpiBox
        icon="✨"
        label="Effet multiplicateur"
        value={`×${mult.toFixed(1)}`}
        color={COLORS.gold}
        sub="vs montant versé"
      />
    </div>
  );
}
