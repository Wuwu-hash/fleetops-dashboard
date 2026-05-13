import { schedule } from "../data/dashboard";
import { AppIcon } from "./AppIcon";
import { DataCard } from "./DataCard";

export function ScheduleCard() {
  return (
    <DataCard
      title="Today’s delivery schedule"
      action={
        <button className="icon-button small" aria-label="Open schedule">
          <AppIcon name="arrowRightUpLongLine" size={14} />
        </button>
      }
    >
      <div className="timeline">
        {schedule.map((item, index) => (
          <article
            key={item.orderId}
            className={`timeline-item ${item.muted ? "muted" : ""}`.trim()}
          >
            <div className="timeline-rail" aria-hidden="true">
              <span className="timeline-dot" />
              {index < schedule.length - 1 ? <span className="timeline-line" /> : null}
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
                <AppIcon name="arrowRightLongLine" size={12} />
                <span>{item.destination}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </DataCard>
  );
}
