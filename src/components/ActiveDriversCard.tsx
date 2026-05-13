import { activeDrivers } from "../data/dashboard";
import { AppIcon } from "./AppIcon";
import { DataCard } from "./DataCard";

const avatar1 = new URL("../../assets/Avatar on overview/Ellipse 5.png",   import.meta.url).href;
const avatar2 = new URL("../../assets/Avatar on overview/Ellipse 5-1.png", import.meta.url).href;
const avatar3 = new URL("../../assets/Avatar on overview/Ellipse 5-2.png", import.meta.url).href;
const avatar4 = new URL("../../assets/Avatar on overview/Ellipse 5-3.png", import.meta.url).href;

const AVATARS = [avatar1, avatar2, avatar3, avatar4];

export function ActiveDriversCard() {
  return (
    <DataCard
      title="Active drivers"
      action={
        <button className="icon-button small" type="button" aria-label="View all drivers">
          <AppIcon name="arrowRightUpLongLine" size={14} />
        </button>
      }
    >
      <div className="driver-list">
        {activeDrivers.map((driver, i) => (
          <div key={driver.name} className={`driver-item${driver.status !== "On route" ? " driver-item--muted" : ""}`}>
            <img
              src={AVATARS[i % AVATARS.length]}
              alt={driver.name}
              className="driver-avatar-photo"
            />
            <div className="driver-info">
              <div className="driver-info-row">
                <span className="driver-name">{driver.name}</span>
                <span
                  className={`driver-status driver-status--${
                    driver.status === "On route" ? "active"
                    : driver.status === "Idle"     ? "idle"
                    : "break"
                  }`}
                >
                  <span className="driver-dot" />
                  {driver.status}
                </span>
              </div>
              <div className="timeline-route">
                <span>{driver.origin}</span>
                <AppIcon name="arrowRightLongLine" size={12} />
                <span>{driver.destination}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </DataCard>
  );
}
