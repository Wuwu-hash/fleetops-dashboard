import type { VehicleImageType } from "../data/dashboard";
import { maintenanceItems } from "../data/dashboard";
import { AppIcon } from "./AppIcon";
import { DataCard } from "./DataCard";
import { Sk } from "./Sk";
import { useRefresh } from "./DashboardShell";

import truckSvg  from "../../assets/icons/Truck.svg";
import scooterSvg from "../../assets/icons/scooter.svg";
import vanSvg    from "../../assets/icons/van.svg";

const truckPng   = new URL("../../assets/icons/TRK - 009.png", import.meta.url).href;
const carPng     = new URL("../../assets/icons/CAR - 092.png", import.meta.url).href;

function VehicleImage({ type }: { type: VehicleImageType }) {
  const flipped = type === "truck-svg" || type === "scooter-svg" || type === "van-svg";

  const src =
    type === "truck-svg"  ? truckSvg  :
    type === "scooter-svg"? scooterSvg:
    type === "van-svg"    ? vanSvg    :
    type === "truck-png"  ? truckPng  :
                            carPng;

  return (
    <div className="vehicle-thumb">
      <img
        src={src}
        alt=""
        className={`vehicle-thumb-img${flipped ? " vehicle-thumb-img--flipped" : ""}`}
      />
    </div>
  );
}

const SKL_MAINT = [
  { id: 80, svc: 100, status: 90 },
  { id: 70, svc: 110, status: 80 },
  { id: 80, svc: 90,  status: 95 },
  { id: 75, svc: 100, status: 85 },
  { id: 80, svc: 95,  status: 90 },
];

export function MaintenanceCard() {
  const { isRefreshing } = useRefresh();

  return (
    <DataCard
      title="Upcoming maintenance"
      className="maintenance-card"
      action={
        <button className="icon-button small" type="button" aria-label="View all maintenance">
          <AppIcon name="arrowRightUpLongLine" size={14} />
        </button>
      }
    >
      {isRefreshing ? (
        <div key="skeleton" className="maintenance-list">
          {SKL_MAINT.map((r, i) => (
            <div key={i} className="maintenance-item">
              <div className="vehicle-thumb">
                <Sk w={44} h={24} r={4} />
              </div>
              <div className="driver-info">
                <div className="driver-info-row">
                  <Sk w={r.id}     h={12} />
                  <Sk w={r.status} h={12} />
                </div>
                <Sk w={r.svc} h={10} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div key="content" className="maintenance-list content-appear">
          {maintenanceItems.map((item) => (
            <div key={item.vehicleId} className="maintenance-item">
              <VehicleImage type={item.vehicleImage} />
              <div className="driver-info">
                <div className="driver-info-row">
                  <span className="driver-name">{item.vehicleId}</span>
                  <span className={`driver-status driver-status--${item.statusTone}`}>
                    <span className="driver-dot" />
                    {item.status}
                  </span>
                </div>
                <span className="maintenance-type">{item.serviceType}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </DataCard>
  );
}
