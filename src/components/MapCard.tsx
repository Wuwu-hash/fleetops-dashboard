import { useState } from "react";
import { AppIcon } from "./AppIcon";
import { FilterDropdown } from "./FilterDropdown";
import type { DropdownOption } from "./FilterDropdown";
import { icons } from "../lib/icons";

const mapUrl = new URL("../../assets/icons/Map.png", import.meta.url).href;

const avatar1 = new URL("../../assets/Avatar on overview/Ellipse 5.png",   import.meta.url).href;
const avatar2 = new URL("../../assets/Avatar on overview/Ellipse 5-1.png", import.meta.url).href;
const avatar3 = new URL("../../assets/Avatar on overview/Ellipse 5-2.png", import.meta.url).href;
const avatar4 = new URL("../../assets/Avatar on overview/Ellipse 5-3.png", import.meta.url).href;

type PinColor  = "green" | "amber" | "red";
type PinType   = "roadster" | "truck" | "ship" | "ebike";
type PinStatus = "In transit" | "Delayed" | "Idle";

type VehiclePin = {
  id:          string;
  type:        PinType;
  color:       PinColor;
  left:        string;
  top:         string;
  status:      PinStatus;
  region:      string;
  driver:      string;
  avatar:      string;
  load:        string;
  lastCheckin: string;
  fuel:        string;
  service:     string;
};

const PIN_BG: Record<PinColor, string> = {
  green: "#0ab86d",
  amber: "#ebac5b",
  red:   "#fd514e",
};

const PIN_ICON: Record<PinType, string> = {
  roadster: icons.roadsterLine,
  truck:    icons.truckLine,
  ship:     icons.ship2Line,
  ebike:    icons.eBike2Line,
};

const VEHICLE_PINS: VehiclePin[] = [
  { id: "RDS-011", type: "roadster", color: "green",  left: "27.5%", top: "68.0%", status: "In transit", region: "Lagos",         driver: "Amara Osei",    avatar: avatar1, load: "72%",  lastCheckin: "3 mins ago",  fuel: "91%", service: "In 5 days"  },
  { id: "RDS-024", type: "roadster", color: "green",  left: "85.1%", top: "44.4%", status: "In transit", region: "Abuja",         driver: "Fatima Bello",  avatar: avatar2, load: "89%",  lastCheckin: "8 mins ago",  fuel: "87%", service: "In 2 days"  },
  { id: "TRK-055", type: "truck",    color: "green",  left: "55.3%", top: "30.0%", status: "In transit", region: "Kano",          driver: "Kofi Mensah",   avatar: avatar3, load: "65%",  lastCheckin: "1 min ago",   fuel: "78%", service: "Tomorrow"   },
  { id: "TRK-032", type: "truck",    color: "green",  left: "40.6%", top: "89.9%", status: "In transit", region: "Port Harcourt", driver: "Ngozi Adeyemi", avatar: avatar4, load: "80%",  lastCheckin: "12 mins ago", fuel: "83%", service: "In 4 days"  },
  { id: "TRK-018", type: "truck",    color: "amber",  left: "6.5%",  top: "76.7%", status: "Idle",       region: "Lagos",         driver: "Emeka Diallo",  avatar: avatar1, load: "0%",   lastCheckin: "34 mins ago", fuel: "55%", service: "In 7 days"  },
  { id: "TRK-041", type: "truck",    color: "red",    left: "34.6%", top: "25.9%", status: "Delayed",    region: "Abuja",         driver: "Yemi Abubakar", avatar: avatar2, load: "93%",  lastCheckin: "22 mins ago", fuel: "40%", service: "Overdue"    },
  { id: "SHP-007", type: "ship",     color: "red",    left: "89.3%", top: "64.1%", status: "Delayed",    region: "Lagos",         driver: "Taiwo Adebisi", avatar: avatar3, load: "100%", lastCheckin: "45 mins ago", fuel: "62%", service: "In 3 days"  },
  { id: "EBK-003", type: "ebike",    color: "amber",  left: "13.2%", top: "31.4%", status: "Idle",       region: "Ibadan",        driver: "Chisom Okafor", avatar: avatar4, load: "20%",  lastCheckin: "18 mins ago", fuel: "—",   service: "In 10 days" },
  { id: "EBK-009", type: "ebike",    color: "green",  left: "52.6%", top: "71.6%", status: "In transit", region: "Lagos",         driver: "Bola Adewale",  avatar: avatar1, load: "58%",  lastCheckin: "5 mins ago",  fuel: "—",   service: "In 6 days"  },
  { id: "EBK-014", type: "ebike",    color: "red",    left: "96.6%", top: "83.5%", status: "Delayed",    region: "Port Harcourt", driver: "Segun Okonkwo", avatar: avatar2, load: "45%",  lastCheckin: "60 mins ago", fuel: "—",   service: "In 1 day"   },
  { id: "RDS-038", type: "roadster", color: "amber",  left: "42.1%", top: "49.9%", status: "Idle",       region: "Ibadan",        driver: "Adaeze Nwosu",  avatar: avatar3, load: "10%",  lastCheckin: "27 mins ago", fuel: "70%", service: "In 8 days"  },
  { id: "RDS-052", type: "roadster", color: "red",    left: "66.2%", top: "75.5%", status: "Delayed",    region: "Lagos",         driver: "Obinna Eze",    avatar: avatar4, load: "88%",  lastCheckin: "40 mins ago", fuel: "35%", service: "Overdue"    },
];

const STATUS_BADGE: Record<PinStatus, string> = {
  "In transit": "badge-success",
  "Delayed":    "badge-danger",
  "Idle":       "badge-neutral",
};

const LOAD_COLOR: Record<PinStatus, string> = {
  "In transit": "var(--text-positive)",
  "Delayed":    "var(--text-danger)",
  "Idle":       "var(--text-secondary)",
};

// ── Dropdown option data ─────────────────────────────────────

const STATUS_OPTIONS: DropdownOption[] = [
  { value: "all",        label: "All" },
  { value: "In transit", label: "In transit" },
  { value: "Delayed",    label: "Delayed" },
  { value: "Idle",       label: "Idle" },
];

function NigeriaFlag() {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true" style={{ display: "block", flexShrink: 0 }}>
      <rect width="5.33"  height="12" fill="#008751"/>
      <rect x="5.33" width="5.34"  height="12" fill="#fff"/>
      <rect x="10.67" width="5.33" height="12" fill="#008751"/>
    </svg>
  );
}

const REGION_OPTIONS: DropdownOption[] = [
  { value: "all",           label: "All regions" },
  { value: "Lagos",         label: "Lagos",         icon: <NigeriaFlag /> },
  { value: "Abuja",         label: "Abuja",         icon: <NigeriaFlag /> },
  { value: "Port Harcourt", label: "Port Harcourt", icon: <NigeriaFlag /> },
  { value: "Kano",          label: "Kano",          icon: <NigeriaFlag /> },
  { value: "Ibadan",        label: "Ibadan",        icon: <NigeriaFlag /> },
  { value: "Kaduna",        label: "Kaduna",        icon: <NigeriaFlag /> },
  { value: "Accra",         label: "Accra",         icon: <span className="fdd-flag-emoji">🇬🇭</span> },
  { value: "Nairobi",       label: "Nairobi",       icon: <span className="fdd-flag-emoji">🇰🇪</span> },
];

const VEHICLE_OPTIONS: DropdownOption[] = [
  { value: "all",      label: "All" },
  { value: "truck",    label: "Heavy truck",   icon: <img src={icons.truckLine}    width={16} height={16} alt="" /> },
  { value: "roadster", label: "Sedan car",     icon: <img src={icons.roadsterLine} width={16} height={16} alt="" /> },
  { value: "ebike",    label: "Scooter",       icon: <img src={icons.eBike2Line}   width={16} height={16} alt="" /> },
  { value: "ship",     label: "Marine vessel", icon: <img src={icons.ship2Line}    width={16} height={16} alt="" /> },
];

// ── Component ────────────────────────────────────────────────

export function MapCard() {
  const [activePin,    setActivePin]    = useState<VehiclePin | null>(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [regionFilter, setRegionFilter] = useState("all");
  const [vehicleFilter,setVehicleFilter]= useState("all");

  const flipAbove = activePin ? parseFloat(activePin.top) > 50 : false;

  const visiblePins = VEHICLE_PINS.filter(pin => {
    if (statusFilter  !== "all" && pin.status !== statusFilter) return false;
    if (regionFilter  !== "all" && pin.region !== regionFilter) return false;
    if (vehicleFilter !== "all" && pin.type   !== vehicleFilter) return false;
    return true;
  });

  return (
    <section className="card map-card">
      <div className="map-container">
        <img src={mapUrl} alt="Fleet map overview" className="map-bg-img" />

        {/* Header overlay */}
        <div className="map-header-overlay">
          <p className="map-title">Live fleet map</p>
          <div className="map-filters">
            <FilterDropdown
              options={STATUS_OPTIONS}
              value={statusFilter}
              onChange={setStatusFilter}
            />
            <FilterDropdown
              options={REGION_OPTIONS}
              value={regionFilter}
              onChange={setRegionFilter}
              searchable
              searchPlaceholder="Search regions..."
            />
            <FilterDropdown
              options={VEHICLE_OPTIONS}
              value={vehicleFilter}
              onChange={setVehicleFilter}
            />
            <div className="map-search-input">
              <AppIcon name="searchLine" size={16} />
              <span>Search for fleets</span>
            </div>
          </div>
        </div>

        {/* Vehicle pins */}
        {visiblePins.map((pin) => (
          <div
            key={pin.id}
            className="vehicle-pin"
            style={{ left: pin.left, top: pin.top, background: PIN_BG[pin.color] }}
            onMouseEnter={() => setActivePin(pin)}
            onMouseLeave={() => setActivePin(null)}
          >
            <img src={PIN_ICON[pin.type]} alt={pin.id} className="pin-icon" />
          </div>
        ))}

        {/* Legend */}
        <div className="map-legend">
          <div className="map-legend-item">
            <span className="map-legend-dot" style={{ background: "#0ab86d" }} />
            <span>In transit</span>
          </div>
          <div className="map-legend-item">
            <span className="map-legend-dot" style={{ background: "#fd514e" }} />
            <span>Delayed</span>
          </div>
          <div className="map-legend-item">
            <span className="map-legend-dot" style={{ background: "#ebac5b" }} />
            <span>Idle</span>
          </div>
        </div>

        <button className="map-fullscreen-btn icon-button" type="button" aria-label="Fullscreen map">
          <AppIcon name="fullscreenLine" size={16} />
        </button>
      </div>

      {/* Tooltip — rendered OUTSIDE map-container so overflow:hidden doesn't clip it */}
      {activePin && (
        <div
          className={`map-popup ${flipAbove ? "map-popup--above" : "map-popup--below"}`}
          style={{ left: activePin.left, top: activePin.top }}
        >
          <div className="map-popup-header">
            <div className="map-popup-vehicle">
              <img src={PIN_ICON[activePin.type]} alt="" className="map-popup-vehicle-icon" />
              <span>{activePin.id}</span>
            </div>
            <span className={`badge ${STATUS_BADGE[activePin.status]}`}>{activePin.status}</span>
          </div>

          <div className="map-popup-rows">
            <div className="map-popup-row">
              <span>Driver</span>
              <div className="map-popup-driver">
                <img src={activePin.avatar} alt={activePin.driver} className="map-popup-avatar" />
                <span>{activePin.driver}</span>
              </div>
            </div>
            <div className="map-popup-row">
              <span>Load</span>
              <span style={{ color: LOAD_COLOR[activePin.status] }}>{activePin.load}</span>
            </div>
            <div className="map-popup-row">
              <span>Last check in</span>
              <span>{activePin.lastCheckin}</span>
            </div>
            <div className="map-popup-row">
              <span>Fuel</span>
              <span style={{ color: LOAD_COLOR[activePin.status] }}>{activePin.fuel}</span>
            </div>
            <div className="map-popup-row">
              <span>Service</span>
              <span>{activePin.service}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
