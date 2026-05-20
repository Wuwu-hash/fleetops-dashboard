import { useState } from "react";
import { DashboardShell } from "./components/DashboardShell";
import { OverviewScreen } from "./screens/OverviewScreen";
import { FleetStatusScreen } from "./screens/FleetStatusScreen";

export type Page = "Overview" | "Fleet status";

export function App() {
  const [page, setPage] = useState<Page>("Overview");
  return (
    <DashboardShell currentPage={page} navigate={setPage}>
      {page === "Fleet status" ? <FleetStatusScreen key="fleet" /> : <OverviewScreen key="overview" />}
    </DashboardShell>
  );
}
