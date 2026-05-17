import { schedule } from "../data/dashboard";
import { AppIcon } from "./AppIcon";
import { DataCard } from "./DataCard";
import { Sk } from "./Sk";
import { useRefresh } from "./DashboardShell";

const SKL_ROWS = [
  { w1: 130, w2: 100, w3: 110 },
  { w1: 110, w2: 120, w3: 90  },
  { w1: 120, w2: 95,  w3: 105 },
];

export function ScheduleCard() {
  const { isRefreshing } = useRefresh();

  return (
    <DataCard
      title="Today’s delivery schedule"
      className="schedule-card"
      action={
        <button className="icon-button small" aria-label="Open schedule">
          <AppIcon name="arrowRightUpLongLine" size={14} />
        </button>
      }
    >
      {isRefreshing ? (
        <div key="skeleton" className="timeline">
          {SKL_ROWS.map((r, i) => (
            <article key={i} className="timeline-item">
              <div className="timeline-rail" aria-hidden="true">
                <span className="timeline-dot" />
              </div>
              <div className="timeline-content">
                <div className="timeline-row">
                  <Sk w={r.w1} h={12} />
                  <Sk w={48}   h={12} />
                </div>
                <Sk w={80}   h={10} />
                <Sk w={r.w2} h={10} />
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div key="content" className="timeline content-appear">
          {schedule.map((item) => (
            <article
              key={item.orderId}
              className={`timeline-item ${item.muted ? "muted" : ""}`.trim()}
            >
              <div className="timeline-rail" aria-hidden="true">
                <span className="timeline-dot" />
              </div>
              <div className="timeline-content">
                <div className="timeline-row">
                  <div className="timeline-driver">
                    <AppIcon
                      name={
                        item.vehicleIcon === "e-bike-2-line" ? "eBike2Line"
                        : item.vehicleIcon === "roadster-line" ? "roadsterLine"
                        : "truckLine"
                      }
                      size={14}
                    />
                    <span>{item.driver}</span>
                  </div>
                  <span className="timeline-time">{item.time}</span>
                </div>
                <a href="/" onClick={(event) => event.preventDefault()} className="timeline-order">
                  {item.orderId}
                </a>
                <div className="timeline-route">
                  <span>{item.origin}</span>
                  <AppIcon name="arrowRightLongLine" size={14} />
                  <span>{item.destination}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </DataCard>
  );
}
