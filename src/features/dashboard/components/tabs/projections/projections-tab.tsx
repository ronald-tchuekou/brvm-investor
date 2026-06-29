import { MilestoneGrid } from "./milestone-grid";
import { ProjectionTable } from "./projection-table";
import { ScenarioLineChart } from "./scenario-line-chart";

/** Onglet « Projections » : courbes, jalons et tableau détaillé. */
export function ProjectionsTab() {
  return (
    <>
      <ScenarioLineChart />
      <MilestoneGrid />
      <ProjectionTable />
    </>
  );
}
