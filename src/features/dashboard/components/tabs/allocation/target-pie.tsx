import { Cell, Pie, PieChart, Tooltip } from "recharts";
import { ALLOCATION } from "../../../constants";
import { Card } from "../../ui/card";
import { SectionTitle } from "../../ui/section-title";

/** Camembert de la répartition cible avec légende. */
export function TargetPie() {
  return (
    <Card>
      <SectionTitle icon="🥧">Répartition cible</SectionTitle>
      <div className="flex flex-col items-center">
        <PieChart width={260} height={200}>
          <Pie
            data={ALLOCATION}
            dataKey="target"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={2}
          >
            {ALLOCATION.map((s) => (
              <Cell key={s.name} fill={s.color} />
            ))}
          </Pie>
          <Tooltip formatter={(v) => `${v} %`} />
        </PieChart>
        <div className="mt-1 flex flex-wrap justify-center gap-x-3.5 gap-y-1.5">
          {ALLOCATION.map((s) => (
            <div key={s.name} className="flex items-center gap-1.5 text-[11px]">
              <div className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
              <span className="text-slate-600">
                {s.name} ({s.target} %)
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
