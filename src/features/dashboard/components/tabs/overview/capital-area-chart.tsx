import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { COLORS } from "../../../colors";
import { MONTHLY_DATA } from "../../../data";
import { fmtCompact } from "../../../utils/format";
import { Card } from "../../ui/card";
import { ChartTooltip } from "../../ui/chart-tooltip";
import { SectionTitle } from "../../ui/section-title";

/** Aire d'évolution du capital selon 3 scénarios de rendement. */
export function CapitalAreaChart() {
  return (
    <Card>
      <SectionTitle icon="📊">Évolution du capital – 3 scénarios</SectionTitle>
      <ResponsiveContainer width="100%" height={230}>
        <AreaChart data={MONTHLY_DATA}>
          <defs>
            <linearGradient id="grad10" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={COLORS.teal} stopOpacity={0.35} />
              <stop offset="95%" stopColor={COLORS.teal} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="date" tick={{ fontSize: 10 }} />
          <YAxis tickFormatter={fmtCompact} tick={{ fontSize: 10 }} />
          <Tooltip content={<ChartTooltip />} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Area
            type="monotone"
            dataKey="investi"
            stroke={COLORS.grey}
            fill="none"
            strokeDasharray="5 5"
            name="Total investi"
          />
          <Area type="monotone" dataKey="s8" stroke={COLORS.orange} fill="none" name="8 %/an" />
          <Area
            type="monotone"
            dataKey="s10"
            stroke={COLORS.teal}
            fill="url(#grad10)"
            strokeWidth={2.5}
            name="10 %/an (central)"
          />
          <Area type="monotone" dataKey="s12" stroke={COLORS.green} fill="none" name="12 %/an" />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
