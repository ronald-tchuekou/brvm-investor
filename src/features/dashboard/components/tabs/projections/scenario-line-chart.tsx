import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { COLORS } from "../../../colors";
import { PROJ_DATA } from "../../../data";
import { fmtCompact } from "../../../utils/format";
import { Card } from "../../ui/card";
import { ChartTooltip } from "../../ui/chart-tooltip";
import { SectionTitle } from "../../ui/section-title";

/** Courbes du capital estimé par scénario de rendement. */
export function ScenarioLineChart() {
  return (
    <Card>
      <SectionTitle icon="📈">Capital estimé par scénario (FCFA)</SectionTitle>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={PROJ_DATA}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="label" tick={{ fontSize: 10 }} />
          <YAxis tickFormatter={fmtCompact} tick={{ fontSize: 10 }} />
          <Tooltip content={<ChartTooltip />} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Line type="monotone" dataKey="investi" stroke={COLORS.grey} strokeDasharray="5 5" name="Total versé" dot={false} />
          <Line type="monotone" dataKey="s8" stroke={COLORS.orange} strokeWidth={1.5} name="8 %/an (prudent)" dot={false} />
          <Line type="monotone" dataKey="s10" stroke={COLORS.teal} strokeWidth={2.5} name="10 %/an (central)" dot={false} />
          <Line type="monotone" dataKey="s12" stroke={COLORS.green} strokeWidth={1.5} name="12 %/an (optimiste)" dot={false} />
          <Line type="monotone" dataKey="s15" stroke={COLORS.purple} strokeWidth={1.5} name="15 %/an" dot={false} strokeDasharray="3 3" />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
