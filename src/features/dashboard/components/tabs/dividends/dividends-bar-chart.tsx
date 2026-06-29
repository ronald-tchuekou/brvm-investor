import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { COLORS } from "../../../colors";
import { MILESTONE_YEARS } from "../../../constants";
import { PROJ_DATA } from "../../../data";
import { fmtCompact, fmtFull } from "../../../utils/format";
import { Card } from "../../ui/card";
import { SectionTitle } from "../../ui/section-title";

const MILESTONES = new Set<number>(MILESTONE_YEARS);
const DATA = PROJ_DATA.filter((d) => MILESTONES.has(d.year));

/** Histogramme des dividendes mensuels estimés aux jalons clés. */
export function DividendsBarChart() {
  return (
    <Card>
      <SectionTitle icon="💰">
        Dividendes mensuels estimés (7 % du capital, scén. 10 %/an)
      </SectionTitle>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={DATA}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} />
          <YAxis tickFormatter={fmtCompact} tick={{ fontSize: 10 }} />
          <Tooltip formatter={(v) => `${fmtFull(Number(v))} FCFA/mois`} />
          <Bar dataKey="div10" name="Dividendes/mois" fill={COLORS.gold} radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
