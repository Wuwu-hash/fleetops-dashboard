import { useState, useCallback, useRef } from "react";
import { DashboardShell } from "./components/DashboardShell";
import { OverviewScreen } from "./screens/OverviewScreen";
import { FleetStatusScreen } from "./screens/FleetStatusScreen";
import { DriversScreen } from "./screens/DriversScreen";
import { MobileGate } from "./components/MobileGate";

export type Page = "Overview" | "Fleet status" | "Drivers";

function renderScreen(page: Page) {
  if (page === "Fleet status") return <FleetStatusScreen key="fleet" />;
  if (page === "Drivers")     return <DriversScreen key="drivers" />;
  return <OverviewScreen key="overview" />;
}

export function App() {
  const [page,      setPage]      = useState<Page>("Overview");
  const [exitPage,  setExitPage]  = useState<Page | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(0 as unknown as ReturnType<typeof setTimeout>);

  const navigate = useCallback((newPage: string) => {
    const p = newPage as Page;
    if (p === page) return;
    clearTimeout(timerRef.current);
    setExitPage(page);
    setPage(p);
    timerRef.current = setTimeout(() => setExitPage(null), 260);
  }, [page]);

  return (
    <MobileGate>
    <DashboardShell currentPage={page} navigate={navigate}>
      <div className="screen-crossfade-wrap">
        {exitPage && (
          <div className="screen-exit-layer" key={`exit-${exitPage}`}>
            {renderScreen(exitPage)}
          </div>
        )}
        <div className="screen-enter-layer" key={`enter-${page}`}>
          {renderScreen(page)}
        </div>
      </div>
    </DashboardShell>
    </MobileGate>
  );
}
