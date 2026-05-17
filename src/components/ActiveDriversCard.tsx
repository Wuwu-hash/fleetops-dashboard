import { activeDrivers } from "../data/dashboard";
import { AppIcon } from "./AppIcon";
import { DataCard } from "./DataCard";
import { Sk } from "./Sk";
import { useRefresh } from "./DashboardShell";

const avatar1 = new URL("../../assets/Avatar on overview/Ellipse 5.png",   import.meta.url).href;
const avatar2 = new URL("../../assets/Avatar on overview/Ellipse 5-1.png", import.meta.url).href;
const avatar3 = new URL("../../assets/Avatar on overview/Ellipse 5-2.png", import.meta.url).href;
const avatar4 = new URL("../../assets/Avatar on overview/Ellipse 5-3.png", import.meta.url).href;

const AVATARS = [avatar1, avatar2, avatar3, avatar4];

const SKL_WIDTHS = [
  { name: 110, status: 70  },
  { name: 95,  status: 80  },
  { name: 120, status: 65  },
  { name: 100, status: 75  },
  { name: 90,  status: 68  },
];

export function ActiveDriversCard() {
  const { isRefreshing } = useRefresh();

  return (
    <DataCard
      title="Active drivers"
      className="active-drivers-card"
      action={
        <button className="icon-button small" type="button" aria-label="View all drivers">
          <AppIcon name="arrowRightUpLongLine" size={14} />
        </button>
      }
    >
      {isRefreshing ? (
        <div key="skeleton" className="driver-list">
          {SKL_WIDTHS.map((r, i) => (
            <div key={i} className="driver-item">
              <Sk w={30} h={30} circle />
              <div className="driver-info">
                <div className="driver-info-row">
                  <Sk w={r.name}   h={12} />
                  <Sk w={r.status} h={12} />
                </div>
                <Sk w={130} h={10} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div key="content" className="driver-list content-appear">
          {activeDrivers.map((driver, i) => (
            <div key={driver.name} className="driver-item">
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
                      driver.status === "In transit" ? "active"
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
                  <AppIcon name="arrowRightLongLine" size={14} />
                  <span>{driver.destination}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </DataCard>
  );
}
