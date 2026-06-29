"use client";

import { useState } from "react";
import { TABS } from "../constants";
import type { TabId } from "../types";
import { DashboardFooter } from "./dashboard-footer";
import { DashboardHeader } from "./dashboard-header";
import { DashboardNav } from "./dashboard-nav";
import { AllocationTab } from "./tabs/allocation/allocation-tab";
import { ChecklistTab } from "./tabs/checklist/checklist-tab";
import { DividendsTab } from "./tabs/dividends/dividends-tab";
import { OverviewTab } from "./tabs/overview/overview-tab";
import { ProjectionsTab } from "./tabs/projections/projections-tab";

/** Tableau de bord BRVM : en-tête, navigation par onglets et contenu actif. */
export function Dashboard() {
  const [tab, setTab] = useState<TabId>("apercu");

  return (
    <div
      className="min-h-screen bg-slate-50"
      style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}
    >
      <DashboardHeader />
      <DashboardNav tabs={TABS} active={tab} onChange={setTab} />

      <main className="mx-auto max-w-225 px-3.5 py-4">
        {tab === "apercu" && <OverviewTab />}
        {tab === "projections" && <ProjectionsTab />}
        {tab === "allocation" && <AllocationTab />}
        {tab === "dividendes" && <DividendsTab />}
        {tab === "checklist" && <ChecklistTab />}
      </main>

      <DashboardFooter />
    </div>
  );
}
