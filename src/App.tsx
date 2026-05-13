import { DashboardShell } from "./components/DashboardShell";
import { OverviewScreen } from "./screens/OverviewScreen";

export function App() {
  return (
    <DashboardShell currentPage="Overview">
      <OverviewScreen />
    </DashboardShell>
  );
}
