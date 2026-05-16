import React, { useEffect, useState } from "react";
import { metrics } from "../data/dashboard";
import { ActiveDriversCard } from "../components/ActiveDriversCard";
import { MaintenanceCard } from "../components/MaintenanceCard";
import { MapCard } from "../components/MapCard";
import { MetricCard } from "../components/MetricCard";
import { OverviewSkeleton } from "../components/OverviewSkeleton";
import { PageIntro } from "../components/PageIntro";
import { ScheduleCard } from "../components/ScheduleCard";
import { ShipmentTable } from "../components/ShipmentTable";
import { useRefresh } from "../components/DashboardShell";

function metricIcon(icon: string) {
  if (icon === "truck-fill") return "truckFillBlack" as const;
  if (icon === "box-3-fill") return "box3Fill" as const;
  if (icon === "map-pin-time-line") return "mapPinTimeLine" as const;
  return "errorWarningLine" as const;
}

export function OverviewScreen() {
  const { isRefreshing } = useRefresh();
  // "loading"  — skeleton visible, content hidden
  // "done"     — skeleton fading out, content fading in
  // "idle"     — normal
  const [phase, setPhase] = useState<"idle" | "loading" | "done">("idle");

  useEffect(() => {
    if (isRefreshing) {
      setPhase("loading");
    } else if (phase === "loading") {
      // skeleton fade-out (200ms), then content fade-in starts after 100ms delay
      setPhase("done");
      const t = setTimeout(() => setPhase("idle"), 350);
      return () => clearTimeout(t);
    }
  }, [isRefreshing]);

  const showSkeleton = phase === "loading" || phase === "done";
  const contentClass =
    phase === "loading" ? "overview-content overview-content--hidden" :
    phase === "done"    ? "overview-content overview-content--fading-in" :
                          "overview-content";

  return (
    <div className="overview-screen">
      <div className={contentClass}>
        <PageIntro />

        <section className="metrics-panel" aria-label="Key metrics">
          {metrics.map((metric, index) => (
            <React.Fragment key={metric.label}>
              <div className="metrics-panel-item">
                <MetricCard
                  label={metric.label}
                  icon={metricIcon(metric.icon)}
                  value={metric.value}
                  comparison={metric.comparison}
                  delta={metric.delta}
                  tone={metric.tone}
                />
              </div>
              {index < metrics.length - 1 ? <div className="metrics-divider" /> : null}
            </React.Fragment>
          ))}
        </section>

        <section className="overview-grid">
          <div className="left-panels">
            <ScheduleCard />
            <ActiveDriversCard />
            <MaintenanceCard />
          </div>
          <div className="right-panels">
            <MapCard />
            <ShipmentTable />
          </div>
        </section>
      </div>

      {showSkeleton && <OverviewSkeleton exiting={phase === "done"} />}
    </div>
  );
}
