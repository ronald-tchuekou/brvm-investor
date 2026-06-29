import { DividendsBarChart } from "./dividends-bar-chart";
import { DividendsTable } from "./dividends-table";
import { ReinvestmentRules } from "./reinvestment-rules";

/** Onglet « Dividendes » : histogramme, tableau et règles de réinvestissement. */
export function DividendsTab() {
  return (
    <>
      <DividendsBarChart />
      <DividendsTable />
      <ReinvestmentRules />
    </>
  );
}
