import type { VehicleImageType } from "../data/dashboard";
import { maintenanceItems } from "../data/dashboard";
import { AppIcon } from "./AppIcon";
import { DataCard } from "./DataCard";

import truckSvg  from "../../assets/icons/Truck.svg";
import scooterSvg from "../../assets/icons/scooter.svg";
import vanSvg    from "../../assets/icons/van.svg";

const truckPng   = new URL("../../assets/images of vehicles for service/Image_fx-9 1.png", import.meta.url).href;
const carPng     = new URL("../../assets/images of vehicles for service/image 88.png",      import.meta.url).href;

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

export function MaintenanceCard() {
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
      <div className="maintenance-list">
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
    </DataCard>
  );
}
