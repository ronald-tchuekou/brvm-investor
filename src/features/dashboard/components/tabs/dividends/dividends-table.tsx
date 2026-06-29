import { COLORS } from "../../../colors";
import { DIVIDEND_YIELD, MILESTONE_YEARS, START_YEAR } from "../../../constants";
import { fmtCompact } from "../../../utils/format";
import { futureValue } from "../../../utils/finance";
import { Card } from "../../ui/card";
import { SectionTitle } from "../../ui/section-title";

const HEADERS = ["Horizon", "Capital (10 %)", "Div. annuels (7 %)", "Div. mensuels"];

/** Tableau des dividendes projetés par horizon. */
export function DividendsTable() {
  return (
    <Card>
      <SectionTitle icon="📋">Projections dividendes détaillées</SectionTitle>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr className="bg-brand-teal">
              {HEADERS.map((h) => (
                <th key={h} className="px-3 py-2 text-center text-white">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MILESTONE_YEARS.map((yr, i) => {
              const cap = futureValue(0.1, yr * 12);
              const annual = cap * DIVIDEND_YIELD;
              return (
                <tr key={yr} className={i % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                  <td className="px-3 py-1.5 text-center font-bold">
                    An {yr} ({START_YEAR + yr})
                  </td>
                  <td className="px-3 py-1.5 text-center" style={{ color: COLORS.teal }}>
                    {fmtCompact(cap)} FCFA
                  </td>
                  <td className="px-3 py-1.5 text-center" style={{ color: COLORS.gold }}>
                    {fmtCompact(annual)} FCFA
                  </td>
                  <td className="px-3 py-1.5 text-center font-bold" style={{ color: COLORS.green }}>
                    {fmtCompact(annual / 12)} FCFA
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
