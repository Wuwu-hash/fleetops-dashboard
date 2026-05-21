import { useState } from "react";
import { DashboardShell } from "./components/DashboardShell";
import { OverviewScreen } from "./screens/OverviewScreen";
import { FleetStatusScreen } from "./screens/FleetStatusScreen";
import { DriversScreen } from "./screens/DriversScreen";

export type Page = "Overview" | "Fleet status" | "Drivers";

export function App() {
  const [page, setPage] = useState<Page>("Overview");
  return (
    <DashboardShell currentPage={page} navigate={setPage}>
      {page === "Fleet status" ? <FleetStatusScreen key="fleet" />
      : page === "Drivers"     ? <DriversScreen key="drivers" />
      :                          <OverviewScreen key="overview" />}
    </DashboardShell>
  );
}
