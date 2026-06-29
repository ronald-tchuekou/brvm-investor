import { COLORS } from "../../../colors";
import { REINVESTMENT_RULES } from "../../../constants";
import { Card } from "../../ui/card";
import { SectionTitle } from "../../ui/section-title";

/** Liste numérotée des règles de réinvestissement des dividendes. */
export function ReinvestmentRules() {
  return (
    <Card>
      <SectionTitle icon="🔄">Règles de réinvestissement</SectionTitle>
      {REINVESTMENT_RULES.map((rule, i) => (
        <div key={rule.title} className="mb-3 flex gap-3">
          <div
            className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white"
            style={{ background: COLORS.gold }}
          >
            {i + 1}
          </div>
          <div>
            <div className="text-[13px] font-bold text-brand-navy">{rule.title}</div>
            <div className="mt-0.5 text-xs text-slate-500">{rule.desc}</div>
          </div>
        </div>
      ))}
    </Card>
  );
}
