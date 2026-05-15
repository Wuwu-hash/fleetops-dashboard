import { useState, useCallback } from "react";
import { shipments } from "../data/dashboard";
import { AppIcon } from "./AppIcon";
import { DataCard } from "./DataCard";
import { StatusBadge } from "./StatusBadge";
import { FilterDropdown } from "./FilterDropdown";
import type { DropdownOption } from "./FilterDropdown";
import { useToast } from "./DashboardShell";
import type { IconName } from "../lib/icons";

const avatar1 = new URL("../../assets/Avatar on overview/Ellipse 5.png",   import.meta.url).href;
const avatar2 = new URL("../../assets/Avatar on overview/Ellipse 5-1.png", import.meta.url).href;
const avatar3 = new URL("../../assets/Avatar on overview/Ellipse 5-2.png", import.meta.url).href;
const avatar4 = new URL("../../assets/Avatar on overview/Ellipse 5-3.png", import.meta.url).href;

const DRIVER_AVATARS: Record<string, string> = {
  "Ngozi Eze":     avatar1,
  "Emeka Okeke":   avatar2,
  "Fatima Bello":  avatar1,
  "Segun Adebayo": avatar3,
  "Aisha Musa":    avatar4,
  "Chidi Okoro":   avatar2,
  "Adaeze Nnamdi": avatar3,
};

function vehicleIcon(type: "roadster" | "truck" | "ebike"): IconName {
  if (type === "roadster") return "roadsterLine";
  if (type === "ebike") return "eBike2Line";
  return "truckLine";
}

const TABS = ["All", "Pending", "Completed", "Cancelled"] as const;
type Tab = (typeof TABS)[number];

const DATE_OPTIONS: DropdownOption[] = [
  { value: "today",        label: "Today" },
  { value: "yesterday",    label: "Yesterday" },
  { value: "this-week",    label: "This week" },
  { value: "this-month",   label: "This month" },
  { value: "custom-range", label: "Custom range" },
];

function filterByDate(
  rows: typeof shipments,
  date: string,
): typeof shipments {
  if (date === "today")     return rows.filter(s => s.eta.startsWith("Today"));
  if (date === "yesterday") return [];
  return rows; // this-week, this-month, custom-range: show all mock rows
}

export function ShipmentTable() {
  const [activeTab,       setActiveTab]       = useState<Tab>("All");
  const [dateFilter,      setDateFilter]      = useState("today");
  const [customFrom,      setCustomFrom]      = useState("");
  const [customTo,        setCustomTo]        = useState("");
  const [copiedId,        setCopiedId]        = useState<string | null>(null);
  const showToast = useToast();

  const copyId = useCallback((id: string) => {
    navigator.clipboard.writeText(id).then(() => {
      setCopiedId(id);
      showToast(`Copied ${id}`);
      setTimeout(() => setCopiedId(prev => prev === id ? null : prev), 1500);
    });
  }, [showToast]);

  const dateFiltered = filterByDate(shipments, dateFilter);
  const visibleRows  = dateFiltered; // tab filtering (Pending/Completed/etc.) is visual-only for mock

  return (
    <DataCard
      className="shipment-card"
      title="Recent shipments"
      action={
        <div className="shipment-header-controls">
          <div className="shipment-tabs" role="tablist">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`shipment-tab${activeTab === tab ? " active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <FilterDropdown
            options={DATE_OPTIONS}
            value={dateFilter}
            onChange={setDateFilter}
            hasCustomRange
            customRangeFrom={customFrom}
            customRangeTo={customTo}
            onCustomRangeChange={(from, to) => { setCustomFrom(from); setCustomTo(to); }}
          />
          <button className="button button-secondary shipment-filter-btn" type="button">
            <span>View all</span>
          </button>
        </div>
      }
    >
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Vehicle</th>
              <th>Driver</th>
              <th>Route</th>
              <th>ETA</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((s) => (
              <tr key={s.id}>
                <td>
                  <div className="order-id-cell">
                    <span className="table-strong">{s.id}</span>
                    <button
                      type="button"
                      className="copy-btn"
                      aria-label={`Copy ${s.id}`}
                      onClick={() => copyId(s.id)}
                    >
                      <AppIcon
                        name={copiedId === s.id ? "copy2Filled" : "fileCopyLine"}
                        size={12}
                        className={`copy-icon${copiedId === s.id ? " copy-icon--copied" : ""}`}
                      />
                    </button>
                  </div>
                </td>
                <td>
                  <div className="vehicle-cell">
                    <AppIcon name={vehicleIcon(s.vehicleType)} size={12} />
                    <span className="vehicle-id">{s.vehicle}</span>
                  </div>
                </td>
                <td>
                  <div className="driver-cell">
                    <img
                      src={DRIVER_AVATARS[s.driver] ?? avatar1}
                      alt={s.driver}
                      className="table-avatar"
                    />
                    <span className="vehicle-id">{s.driver}</span>
                  </div>
                </td>
                <td>
                  <div className="route-col">
                    <div className="route-col-stop">
                      <span className="route-icon-wrap">
                        <span className={`route-dot ${s.status === "Upcoming" ? "route-dot--upcoming" : "route-dot--origin"}`} />
                      </span>
                      <span className="route-col-name">{s.route[0]}</span>
                    </div>
                    <div className="route-col-stop">
                      <AppIcon name="locationLine" size={12} className="route-icon-dest" />
                      <span className="route-col-name route-col-name--muted">{s.route[1]}</span>
                    </div>
                  </div>
                </td>
                <td className="vehicle-id">{s.eta}</td>
                <td>
                  <StatusBadge label={s.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DataCard>
  );
}
