import { COLORS } from "../../../colors";
import { PROJ_DATA } from "../../../data";
import { fmtCompact } from "../../../utils/format";
import { Card } from "../../ui/card";
import { SectionTitle } from "../../ui/section-title";

const HEADERS = ["Année", "N mois", "Investi", "8 %", "10 %", "12 %", "15 %"];

/** Tableau détaillé des projections, scénarios long terme surlignés. */
export function ProjectionTable() {
  return (
    <Card>
      <SectionTitle icon="📋">Tableau détaillé</SectionTitle>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr className="bg-brand-navy">
              {HEADERS.map((h) => (
                <th key={h} className="px-2.5 py-2 text-center text-white">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PROJ_DATA.map((row, i) => {
              const longTerm = row.year >= 20;
              return (
                <tr
                  key={row.year}
                  className={longTerm ? "bg-[#E8F4FD] font-bold" : i % 2 === 0 ? "bg-slate-50" : "bg-white"}
                >
                  <td className="px-2.5 py-1.5 text-center font-bold">{row.label}</td>
                  <td className="px-2.5 py-1.5 text-center text-slate-500">{row.year * 12}</td>
                  <td className="px-2.5 py-1.5 text-center text-slate-500">{fmtCompact(row.investi)}</td>
                  <td className="px-2.5 py-1.5 text-center" style={{ color: COLORS.orange }}>{fmtCompact(row.s8)}</td>
                  <td className="px-2.5 py-1.5 text-center font-bold" style={{ color: COLORS.teal }}>{fmtCompact(row.s10)}</td>
                  <td className="px-2.5 py-1.5 text-center" style={{ color: COLORS.green }}>{fmtCompact(row.s12)}</td>
                  <td className="px-2.5 py-1.5 text-center" style={{ color: COLORS.purple }}>{fmtCompact(row.s15)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-1.5 text-[11px] text-slate-400">
        M = millions FCFA · K = milliers FCFA
      </p>
    </Card>
  );
}
