import { maintenanceItems } from "../data/dashboard";
import { AppIcon } from "./AppIcon";
import { DataCard } from "./DataCard";

const vehicleImg1 = new URL("../../assets/images of vehicles for service/Image_fx 1.png",    import.meta.url).href;
const vehicleImg2 = new URL("../../assets/images of vehicles for service/Image_fx-10 1.png", import.meta.url).href;
const vehicleImg3 = new URL("../../assets/images of vehicles for service/Image_fx-9 1.png",  import.meta.url).href;
const vehicleImg4 = new URL("../../assets/images of vehicles for service/image 88.png",      import.meta.url).href;

const VEHICLE_IMGS = [vehicleImg1, vehicleImg2, vehicleImg3, vehicleImg4];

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
        {maintenanceItems.map((item, i) => (
          <div key={item.vehicleId} className="maintenance-item">
            <div className="vehicle-thumb">
              <img
                src={VEHICLE_IMGS[i % VEHICLE_IMGS.length]}
                alt={item.vehicleId}
                className="vehicle-thumb-img"
              />
            </div>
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
