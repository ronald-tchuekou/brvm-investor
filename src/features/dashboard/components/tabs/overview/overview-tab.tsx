"use client";

import { useState } from "react";
import { InfoBanner } from "../../ui/info-banner";
import { CapitalAreaChart } from "./capital-area-chart";
import { KpiRow } from "./kpi-row";
import { ProgressSimulator } from "./progress-simulator";

/** Onglet « Aperçu » : simulateur, indicateurs clés et courbe d'évolution. */
export function OverviewTab() {
  const [months, setMonths] = useState(12);

  return (
    <>
      <InfoBanner>
        💡 <strong>Tableau de bord interactif.</strong> Déplacez le curseur pour
        simuler la progression de votre portefeuille dans le temps.
      </InfoBanner>
      <ProgressSimulator months={months} onChange={setMonths} />
      <KpiRow months={months} />
      <CapitalAreaChart />
    </>
  );
}
