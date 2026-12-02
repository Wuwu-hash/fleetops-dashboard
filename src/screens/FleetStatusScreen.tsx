import { useState, useEffect, useRef } from "react";
import { AppIcon } from "../components/AppIcon";
import { StatusBadge } from "../components/StatusBadge";
import { fleetEntries, fsKpis, PAGE_SIZE, type FleetEntry } from "../data/fleetStatus";
import { icons } from "../lib/icons";
import { useRefresh, useTheme, useAddVehicle } from "../components/DashboardShell";
import { MapFilterDropdown } from "../components/MapFilterDropdown";
import { useCountUp } from "../hooks/useCountUp";

const mapBgLight = new URL("../../assets/maps/map-light.jpg", import.meta.url).href;
const mapBgDark  = new URL("../../assets/maps/map-dark.jpg",  import.meta.url).href;

const avatarF  = new URL("../../assets/Avatar on overview/Ellipse 5.png",   import.meta.url).href;
const avatarM1 = new URL("../../assets/Avatar on overview/Ellipse 5-1.png", import.meta.url).href;
const avatarM2 = new URL("../../assets/Avatar on overview/Ellipse 5-2.png", import.meta.url).href;
const avatarM3 = new URL("../../assets/Avatar on overview/Ellipse 5-3.png", import.meta.url).href;
const MALE_AVATARS = [avatarM1, avatarM2, avatarM3];

function driverAvatar(entry: FleetEntry): string {
  if (entry.gender === "F") return avatarF;
  return MALE_AVATARS[(entry.id - 1) % MALE_AVATARS.length];
}

// ── Card view images ──────────────────────────────────────────────────────────
const cardImg   = (n: number) =>
  new URL(`../../assets/Map images fleet status tab/image ${n}.svg`, import.meta.url).href;
const cardImgNoBg = (n: number) =>
  new URL(`../../assets/images no bg/image ${n}.svg`, import.meta.url).href;

const CARD_IMGS      = [1,2,3,4,5,6].map(cardImg);
const CARD_IMGS_NOBG = [1,2,3,4,5,6].map(cardImgNoBg);

/**
 * The card view swaps its vehicle images with the theme. Fetched once in the
 * background, so the first theme switch does not wait on a download.
 */
let cardImgsWarmed = false;
function warmCardImages() {
  if (cardImgsWarmed) return;
  cardImgsWarmed = true;
  for (const src of [...CARD_IMGS, ...CARD_IMGS_NOBG]) {
    const img = new Image();
    img.decoding = "async";
    img.src = src;
  }
}

// ── Filter options ─────────────────────────────────────────────────────────────
const DATE_OPTIONS = [
  { value: "today",        label: "Today" },
  { value: "yesterday",    label: "Yesterday" },
  { value: "last-7-days",  label: "Last 7 days" },
  { value: "last-30-days", label: "Last 30 days" },
  { value: "custom-range", label: "Custom range" },
];

const TYPE_OPTIONS = [
  { value: "all",     label: "All" },
  { value: "car",     label: "Car" },
  { value: "van",     label: "Van" },
  { value: "truck",   label: "Truck" },
  { value: "scooter", label: "Scooter" },
];

const REGION_OPTIONS = [
  { value: "all",     label: "All regions" },
  { value: "lagos",   label: "Lagos" },
  { value: "kano",    label: "Kano" },
  { value: "rivers",  label: "Rivers" },
  { value: "benue",   label: "Benue" },
  { value: "kogi",    label: "Kogi" },
  { value: "yobe",    label: "Yobe" },
  { value: "ogun",    label: "Ogun" },
  { value: "osun",    label: "Osun" },
  { value: "gombe",   label: "Gombe" },
];

const STATUS_OPTIONS = [
  { value: "all",        label: "All" },
  { value: "in-transit", label: "In transit" },
  { value: "delayed",    label: "Delayed" },
  { value: "idle",       label: "Idle" },
  { value: "upcoming",   label: "Upcoming" },
];

function vehicleCardIndex(entry: FleetEntry): number {
  if (entry.kind === "car")     return 0; // image 1
  if (entry.kind === "van")     return 1; // image 2
  if (entry.kind === "scooter") return 3; // image 4
  return [2, 4, 5][entry.id % 3];        // images 3,5,6
}

function serviceInfo(days: number): { label: string; color: string } {
  if (days <= 0)  return { label: "Overdue",          color: "#BB2422" };
  if (days <= 5)  return { label: `In ${days} days`,  color: "#BB2422" };
  if (days <= 10) return { label: `In ${days} days`,  color: "#A15A00" };
  return           { label: `In ${days} days`,         color: "#037847" };
}

// ── Sparkline ─────────────────────────────────────────────────────────────────

function Sparkline({ bars }: { bars: readonly number[] }) {
  return (
    <div className="fs-sparkline">
      {bars.map((h, i) => (
        <div key={i} className="fs-sparkline-bar" style={{ height: h, animationDelay: `${i * 50}ms` }} />
      ))}
    </div>
  );
}

function KpiValue({ raw }: { raw: string }) {
  const [primary, secondary] = raw.includes("/")
    ? raw.split("/").map(s => s.trim())
    : [raw, null];
  const p = useCountUp(primary);
  const s = useCountUp(secondary ?? "");
  return (
    <>
      {p}
      {secondary && <span className="fs-kpi-value-secondary"> / {s}</span>}
    </>
  );
}

// ── Load bar ──────────────────────────────────────────────────────────────────

function loadColor(pct: number) {
  if (pct >= 70) return "#037847";
  if (pct >= 40) return "#A15A00";
  return "#BB2422";
}

function LoadBar({ pct }: { pct: number }) {
  const color = loadColor(pct);
  return (
    <div className="fs-load-cell">
      <div className="fs-load-bar-bg">
        <div
          className="fs-load-bar-fill"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <span className="fs-load-pct" style={{ color }}>{pct}%</span>
    </div>
  );
}

// ── Fuel dots ─────────────────────────────────────────────────────────────────

function fuelColor(pct: number) {
  if (pct >= 70) return "#037847";
  if (pct >= 33) return "#A15A00";
  return "#BB2422";
}

function FuelDots({ pct }: { pct: number }) {
  const color  = fuelColor(pct);
  const filled = Math.round(pct / 10);
  return (
    <div className="fs-fuel-cell">
      <div className="fs-fuel-dots">
        {Array.from({ length: 10 }, (_, i) => {
          const sz = i < 3 ? 3 : i < 6 ? 4 : 5;
          return (
            <span
              key={i}
              className={`fs-fuel-dot${i < filled ? " fs-fuel-dot--filled" : ""}`}
              style={{ width: sz, height: sz, ...(i < filled ? { background: color } : {}) }}
            />
          );
        })}
      </div>
      <span className="fs-fuel-pct" style={{ color }}>{pct}%</span>
    </div>
  );
}

// ── Service status ────────────────────────────────────────────────────────────

function ServiceStatus({ days }: { days: number }) {
  if (days <= 0) {
    return (
      <span className="fs-service" style={{ color: "#BB2422" }}>
        <img src={icons.alertFilled} width={12} height={12} alt="" className="app-icon fs-service-icon" />
        Overdue
      </span>
    );
  }
  return (
    <span className="fs-service" style={{ color: "#A15A00" }}>
      In {days} day{days !== 1 ? "s" : ""}
    </span>
  );
}

// ── Vehicle icon ──────────────────────────────────────────────────────────────

function vehicleIcon(kind: FleetEntry["kind"]) {
  if (kind === "car")     return icons.roadsterLine;
  if (kind === "scooter") return icons.eBike2Line;
  return icons.truckLine;
}

// ── KPI section icon ──────────────────────────────────────────────────────────

function KpiIcon({ icon }: { icon: string }) {
  const src = icons[icon as keyof typeof icons] ?? icons.roadLine;
  return <img src={src} width={14} height={14} alt="" className="app-icon fs-kpi-icon" />;
}

// ── Pagination arrows ─────────────────────────────────────────────────────────

function ChevronLeft() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M8.5 3L5 7L8.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ChevronRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M5.5 3L9 7L5.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ChevronsLeft() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M7 3L3.5 7L7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11 3L7.5 7L11 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ChevronsRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 3L6.5 7L3 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 3L10.5 7L7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ── Fleet Card ────────────────────────────────────────────────────────────────

function FleetCard({ entry }: { entry: FleetEntry }) {
  const { theme } = useTheme();
  const svc  = serviceInfo(entry.serviceDays);
  const fCol = fuelColor(entry.fuel);
  const lCol = loadColor(entry.load);

  return (
    <div className="fs-card">
      {/* Top header: vehicle ID + status */}
      <div className="fs-card-header">
        <div className="fs-card-vehicle">
          <img src={vehicleIcon(entry.kind)} width={12} height={12} alt="" className="app-icon" />
          <span className="fs-card-plate">{entry.vehicle}</span>
        </div>
        <StatusBadge label={entry.status} />
      </div>

      {/* Vehicle image area */}
      <div className="fs-card-image-wrap">
        <img
          src={(theme === "dark" ? CARD_IMGS_NOBG : CARD_IMGS)[vehicleCardIndex(entry)]}
          alt={entry.vehicle}
          className="fs-card-img"
        />
        {/* Load bar at bottom */}
        <div className="fs-card-loadbar-track">
          <div
            className="fs-card-loadbar-fill"
            style={{ width: `${entry.load}%`, background: lCol }}
          />
        </div>
        {/* ⋯ button */}
        <button className="fs-card-more" type="button" aria-label="More options">
          <img src={icons.more2Fill} width={14} height={14} alt="" className="app-icon" />
        </button>
      </div>

      {/* Body */}
      <div className="fs-card-body">
        {/* Driver + route */}
        <div className="fs-card-row-main">
          <span className="fs-card-driver">{entry.driver}</span>
          <div className="fs-card-route">
            <span className="fs-card-origin">{entry.origin}</span>
            <img src={icons.arrowRightLongLine} width={12} height={12} alt="→" className="app-icon" />
            <span className="fs-card-dest">{entry.destination}</span>
          </div>
        </div>

        <div className="fs-card-divider" />

        {/* Stats: fuel / load / service */}
        <div className="fs-card-stats">
          <div className="fs-card-stat">
            <span className="fs-card-stat-label">Fuel</span>
            <span className="fs-card-stat-value" style={{ color: fCol }}>{entry.fuel}%</span>
          </div>
          <div className="fs-card-stat">
            <span className="fs-card-stat-label">Load</span>
            <span className="fs-card-stat-value" style={{ color: lCol }}>{entry.load}%</span>
          </div>
          <div className="fs-card-stat">
            <span className="fs-card-stat-label">Service</span>
            <span className="fs-card-stat-value" style={{ color: svc.color }}>{svc.label}</span>
          </div>
        </div>

        <div className="fs-card-divider" />

        {/* Last check in */}
        <div className="fs-card-checkin-row">
          <span className="fs-card-checkin-label">Last check in</span>
          <span className="fs-card-checkin-value">{entry.lastCheckin}</span>
        </div>
      </div>
    </div>
  );
}

// ── Map view ──────────────────────────────────────────────────────────────────

const MAP_PINS: { id: number; x: number; y: number }[] = [
  { id:  1, x: 18, y: 68 },
  { id:  2, x: 40, y: 42 },
  { id:  3, x: 58, y: 74 },
  { id:  4, x: 22, y: 60 },
  { id:  5, x: 46, y: 17 },
  { id:  6, x: 50, y: 70 },
  { id:  7, x: 14, y: 21 },
  { id:  8, x: 63, y: 56 },
  { id:  9, x: 37, y: 50 },
  { id: 10, x: 26, y: 76 },
  { id: 11, x: 38, y: 28 },
  { id: 12, x: 74, y: 66 },
  { id: 13, x: 28, y: 47 },
  { id: 14, x: 55, y: 63 },
  { id: 15, x: 68, y: 72 },
];

function pinColor(status: string): string {
  if (status === "In transit") return "#0ab86d";
  if (status === "Delayed")    return "#fd514e";
  if (status === "On break")   return "#3B82F6";
  return "#ebac5b";
}

function statusTextColor(status: string): string {
  if (status === "In transit") return "#037847";
  if (status === "Delayed")    return "#bb2422";
  return "#a15a00";
}

const STATUS_BADGE_FS: Record<string, string> = {
  "In transit": "badge-success",
  "Delayed":    "badge-danger",
  "Idle":       "badge-neutral",
  "Upcoming":   "badge-upcoming",
  "On break":   "badge-blue",
};

function FleetMapView() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [hoveredPin, setHoveredPin] = useState<{ entry: FleetEntry; x: number; y: number } | null>(null);
  const cardRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (selectedId !== null) {
      cardRefs.current[selectedId]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [selectedId]);

  function selectVehicle(id: number) {
    setSelectedId(id);
  }

  const flipAbove = hoveredPin ? hoveredPin.y > 50 : false;

  return (
    <div className="fs-map-wrap">

      {/* Left: map */}
      <div className="fs-map-area">
        {/* Both always loaded; CSS shows the one for the theme. */}
        <img src={mapBgLight} alt="Fleet map" className="fs-map-bg map-img--light" />
        <img src={mapBgDark} alt="" aria-hidden="true" className="fs-map-bg map-img--dark" />

        {/* Vehicle pins */}
        {MAP_PINS.map(pin => {
          const entry = fleetEntries.find(e => e.id === pin.id);
          if (!entry) return null;
          const color = pinColor(entry.status);
          const isSel = selectedId !== null && entry.id === selectedId;
          return (
            <button
              key={pin.id}
              className={`fs-map-pin${isSel ? " fs-map-pin--selected" : ""}`}
              style={{ left: `${pin.x}%`, top: `${pin.y}%`, background: color }}
              onClick={() => selectVehicle(entry.id)}
              onMouseEnter={() => setHoveredPin({ entry, x: pin.x, y: pin.y })}
              onMouseLeave={() => setHoveredPin(null)}
              aria-label={entry.vehicle}
              type="button"
            >
              {isSel && <span className="fs-map-pin-ring" style={{ borderColor: color }} />}
              <img src={vehicleIcon(entry.kind)} width={14} height={14} alt="" className="app-icon fs-map-pin-icon" />
            </button>
          );
        })}

        {/* Hover tooltip */}
        {hoveredPin && (
          <div
            className={`map-popup ${flipAbove ? "map-popup--above" : "map-popup--below"}`}
            style={{ left: `${hoveredPin.x}%`, top: `${hoveredPin.y}%` }}
          >
            <div className="map-popup-header">
              <div className="map-popup-vehicle">
                <img src={vehicleIcon(hoveredPin.entry.kind)} alt="" className="map-popup-vehicle-icon" />
                <span>{hoveredPin.entry.vehicle}</span>
              </div>
              <span className={`badge ${STATUS_BADGE_FS[hoveredPin.entry.status] ?? "badge--amber"}`}>
                {hoveredPin.entry.status}
              </span>
            </div>
            <div className="map-popup-rows">
              <div className="map-popup-row">
                <span>Driver</span>
                <div className="map-popup-driver">
                  <img src={driverAvatar(hoveredPin.entry)} alt={hoveredPin.entry.driver} className="map-popup-avatar" />
                  <span>{hoveredPin.entry.driver}</span>
                </div>
              </div>
              <div className="map-popup-row">
                <span>Load</span>
                <span style={{ color: loadColor(hoveredPin.entry.load) }}>{hoveredPin.entry.load}%</span>
              </div>
              <div className="map-popup-row">
                <span>Last check in</span>
                <span>{hoveredPin.entry.lastCheckin}</span>
              </div>
              <div className="map-popup-row">
                <span>Fuel</span>
                <span style={{ color: fuelColor(hoveredPin.entry.fuel) }}>{hoveredPin.entry.fuel}%</span>
              </div>
              <div className="map-popup-row">
                <span>Service</span>
                <span style={{ color: hoveredPin.entry.serviceDays <= 0 ? "#bb2422" : "inherit" }}>
                  {hoveredPin.entry.serviceDays <= 0
                    ? `${Math.abs(hoveredPin.entry.serviceDays)}d overdue`
                    : `${hoveredPin.entry.serviceDays}d`}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="fs-map-legend">
          {([
            { label: "In transit", color: "#0ab86d" },
            { label: "Delayed",    color: "#fd514e" },
            { label: "Idle",       color: "#ebac5b" },
            { label: "On break",   color: "#3B82F6" },
          ] as const).map(({ label, color }) => (
            <div key={label} className="fs-map-legend-chip">
              <span className="fs-map-legend-dot" style={{ background: color }} />
              {label}
            </div>
          ))}
        </div>

        {/* Zoom */}
        <div className="fs-map-zoom">
          <button className="fs-map-zoom-btn" type="button" aria-label="Zoom in">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 2.5V11.5M2.5 7H11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <button className="fs-map-zoom-btn" type="button" aria-label="Zoom out">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2.5 7H11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Right: sidebar */}
      <div className="fs-map-sidebar">

        {/* "All vehicles" header card */}
        <div className="fs-map-allveh">
          <span className="fs-map-allveh-label">All vehicles</span>
        </div>

        {/* Scrollable vehicle cards */}
        <div className="fs-map-sidebar-list">
          {fleetEntries.map(entry => {
            const isSel   = selectedId !== null && entry.id === selectedId;
            const idColor = statusTextColor(entry.status);
            const svc     = serviceInfo(entry.serviceDays);
            return (
              <button
                key={entry.id}
                ref={el => { cardRefs.current[entry.id] = el; }}
                className={`fs-map-vcard${isSel ? " fs-map-vcard--selected" : ""}`}
                type="button"
                onClick={() => selectVehicle(entry.id)}
              >
                {/* Header: icon + vehicle ID */}
                <div className="fs-map-vcard-header">
                  <div className="fs-map-vcard-id">
                    <img src={vehicleIcon(entry.kind)} width={12} height={12} alt="" className="app-icon" style={{ opacity: 0.4 }} />
                    <span>{entry.vehicle}</span>
                  </div>
                </div>

                {/* Body */}
                <div className="fs-map-vcard-body">
                  {/* Driver name + route on same row */}
                  <div className="fs-map-vcard-row">
                    <span className="fs-map-vcard-driver">{entry.driver}</span>
                    <div className="fs-map-vcard-route">
                      <span className="fs-map-vcard-origin">{entry.origin}</span>
                      <img src={icons.arrowRightLongLine} width={10} height={10} alt="→" className="app-icon fs-map-arrow" />
                      <span className="fs-map-vcard-dest">{entry.destination}</span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="fs-map-vcard-divider" />

                  {/* Stats */}
                  <div className="fs-map-vcard-stats">
                    <div className="fs-map-vcard-stat">
                      <span className="fs-map-vcard-stat-l">Fuel</span>
                      <span className="fs-map-vcard-stat-v" style={{ color: fuelColor(entry.fuel) }}>{entry.fuel}%</span>
                    </div>
                    <div className="fs-map-vcard-stat">
                      <span className="fs-map-vcard-stat-l">Load</span>
                      <span className="fs-map-vcard-stat-v" style={{ color: loadColor(entry.load) }}>{entry.load}%</span>
                    </div>
                    <div className="fs-map-vcard-stat">
                      <span className="fs-map-vcard-stat-l">Service</span>
                      <span className="fs-map-vcard-stat-v" style={{ color: svc.color }}>{svc.label}</span>
                    </div>
                    <div className="fs-map-vcard-stat">
                      <span className="fs-map-vcard-stat-l">Last check in</span>
                      <span className="fs-map-vcard-stat-v">{entry.lastCheckin}</span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}

// ── Main screen ───────────────────────────────────────────────────────────────

type View = "table" | "cards" | "map";

const REGION_CITIES: Record<string, string[]> = {
  lagos:  ["Lagos", "Oshodi", "Ikeja", "VI", "Lekki", "Apapa", "Tin Can", "Ikorodu", "Surulere", "Yaba", "Ajah", "Sagamu"],
  kano:   ["Kano", "Zaria", "Katsina", "Maiduguri"],
  rivers: ["PH", "Aba", "Calabar", "Uyo", "Warri", "Asaba", "Benin"],
  benue:  ["Benue"],
  kogi:   ["Kogi", "Lokoja"],
  yobe:   ["Yobe"],
  ogun:   ["Ogun", "Abeokuta", "Sagamu"],
  osun:   ["Osun"],
  gombe:  ["Gombe", "Adamawa"],
};

const STATUS_VALUE_MAP: Record<string, string> = {
  "in-transit": "In transit",
  "delayed":    "Delayed",
  "idle":       "Idle",
  "upcoming":   "Upcoming",
};

export function FleetStatusScreen() {
  const { triggerRefresh } = useRefresh();
  useEffect(warmCardImages, []);
  const openAddVehicle = useAddVehicle();
  const [page,    setPage]    = useState(1);
  const [view,    setView]    = useState<View>("table");
  const [search,  setSearch]  = useState("");

  // Filter values
  const [dateFilter,   setDateFilter]   = useState("today");
  const [typeFilter,   setTypeFilter]   = useState("all");
  const [regionFilter, setRegionFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Only one dropdown open at a time
  const [openDd, setOpenDd] = useState<"date" | "type" | "region" | "status" | null>(null);
  const openDdFor  = (key: typeof openDd) => () => setOpenDd(key);
  const closeDd    = () => setOpenDd(null);

  const filtered = fleetEntries.filter(entry => {
    const q = search.toLowerCase();
    if (q && !entry.driver.toLowerCase().includes(q) && !entry.vehicle.toLowerCase().includes(q) && !entry.origin.toLowerCase().includes(q) && !entry.destination.toLowerCase().includes(q)) return false;
    if (typeFilter !== "all" && entry.kind !== typeFilter) return false;
    if (regionFilter !== "all") {
      const cities = REGION_CITIES[regionFilter] ?? [];
      if (!cities.includes(entry.origin) && !cities.includes(entry.destination)) return false;
    }
    if (statusFilter !== "all" && entry.status !== STATUS_VALUE_MAP[statusFilter]) return false;
    return true;
  });

  const pageSize = view === "cards" ? 6 : PAGE_SIZE;
  const total    = filtered.length;
  const pages    = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, pages);
  const start    = (safePage - 1) * pageSize;
  const visible  = filtered.slice(start, start + pageSize);
  const end      = Math.min(start + pageSize, total);

  function goTo(p: number) {
    if (p < 1 || p > pages) return;
    setPage(p);
  }

  // Reset to page 1 whenever filters change
  useEffect(() => { setPage(1); }, [search, typeFilter, regionFilter, statusFilter]);

  function switchView(v: View) {
    setView(v);
    setPage(1);
  }

  return (
    <div className="fleet-status-screen screen-enter">

      {/* ── Header ── */}
      <div className="fs-header">
        <div className="fs-header-copy">
          <h1 className="fs-heading">
            You have <strong>64</strong> vehicles across <strong>4</strong> zones
          </h1>
          <div className="insight-banner">
            <div className="insight-label">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M8.16676 3.64033C8.36217 3.64033 8.50976 3.72258 8.62001 3.83983C8.79792 4.02883 8.87317 4.30708 8.98401 4.53749C9.55216 5.72059 10.4491 6.71496 11.5676 7.40166L11.8208 7.55158C12.05 7.69099 12.2495 7.85374 12.2501 8.16583C12.2507 8.59283 11.8791 8.74099 11.5676 8.93174C10.4491 9.61847 9.55219 10.6128 8.98401 11.7959C8.87317 12.0269 8.79734 12.3052 8.62001 12.4942C8.51034 12.6114 8.36217 12.6937 8.16676 12.6937C7.97134 12.6937 7.82317 12.6114 7.71351 12.4942C7.61084 12.3851 7.54317 12.248 7.48309 12.108L7.39559 11.898C7.38097 11.8638 7.36561 11.83 7.34951 11.7965C6.78135 10.6134 5.88439 9.61902 4.76592 8.93233L4.57867 8.82091C4.32609 8.66924 4.08284 8.49658 4.08342 8.16583C4.08459 7.73999 4.45501 7.59299 4.76592 7.40224C5.88439 6.71554 6.78135 5.72117 7.34951 4.53808C7.46034 4.30708 7.53617 4.02883 7.71351 3.83983C7.82317 3.72316 7.97134 3.64033 8.16676 3.64033ZM3.93584 3.39824C4.02276 3.50499 4.07467 3.62574 4.13417 3.74883C4.29401 4.08133 4.53551 4.36716 4.83476 4.57833L4.95026 4.65416C5.44959 4.96041 5.46826 5.47666 5.02026 5.79983L4.95026 5.84649C4.59668 6.06351 4.31314 6.37783 4.13359 6.75183L4.06709 6.89299C4.01051 7.00966 3.94459 7.12108 3.83026 7.19516C3.64651 7.31299 3.35367 7.31299 3.16992 7.19516C3.01534 7.09599 2.94242 6.91049 2.86659 6.75183C2.68701 6.37785 2.40347 6.06354 2.04992 5.84649C1.94609 5.78233 1.84692 5.72224 1.76117 5.63241C1.67733 5.52243 1.63197 5.38794 1.63208 5.24964C1.63219 5.11135 1.67775 4.97693 1.76176 4.86708C1.84926 4.77608 1.94259 4.72008 2.05051 4.65416C2.40386 4.43705 2.68719 4.12274 2.86659 3.74883C2.92726 3.62283 2.97567 3.50733 3.06492 3.39883C3.18154 3.28547 3.33775 3.22206 3.50038 3.22206C3.66301 3.22206 3.81923 3.28547 3.93584 3.39883V3.39824ZM5.83342 1.16699C5.98813 1.16699 6.1365 1.22845 6.2459 1.33785C6.3553 1.44724 6.41676 1.59562 6.41676 1.75033C6.57147 1.75033 6.71984 1.81178 6.82923 1.92118C6.93863 2.03058 7.00009 2.17895 7.00009 2.33366C7.00009 2.48837 6.93863 2.63674 6.82923 2.74614C6.71984 2.85553 6.57147 2.91699 6.41676 2.91699C6.41676 3.0717 6.3553 3.22007 6.2459 3.32947C6.1365 3.43887 5.98813 3.50033 5.83342 3.50033C5.67871 3.50033 5.53034 3.43887 5.42094 3.32947C5.31155 3.22007 5.25009 3.0717 5.25009 2.91699C5.09538 2.91699 4.94701 2.85553 4.83761 2.74614C4.72821 2.63674 4.66676 2.48837 4.66676 2.33366C4.66676 2.17895 4.72821 2.03058 4.83761 1.92118C4.94701 1.81178 5.09538 1.75033 5.25009 1.75033C5.25009 1.59562 5.31155 1.44724 5.42094 1.33785C5.53034 1.22845 5.67871 1.16699 5.83342 1.16699Z" fill="currentColor"/>
              </svg>
              <span>Op AI:</span>
            </div>
            <p>
              TRK-008 is overdue for service by 2 days and TRK-029 needs an oil change within 3 days,
              dispatching either risks a breakdown.
            </p>
          </div>
        </div>
        <div className="fs-header-actions">
          <button className="button button-primary" type="button" onClick={openAddVehicle}>
            <AppIcon name="addLine" size={14} />
            <span>Add vehicle</span>
          </button>
        </div>
      </div>

      {/* ── KPI strip ── */}
      <div className="card fs-kpi-card">
        <div className="fs-kpi-inner">
          {fsKpis.map((kpi, i) => {
            return (
              <>
                <div key={kpi.key} className="fs-kpi-section">
                  <div className="fs-kpi-label-row">
                    <span className="fs-kpi-label">
                      <KpiIcon icon={kpi.icon} />
                      {kpi.label}
                    </span>
                    <button className="icon-ghost fs-kpi-more" aria-label={`${kpi.label} details`}>
                      <AppIcon name="more2Fill" size={14} />
                    </button>
                  </div>
                  <div className="fs-kpi-body">
                    <div className="fs-kpi-value">
                      <KpiValue raw={kpi.value} />
                    </div>
                    <div className="fs-kpi-bottom">
                      <Sparkline bars={kpi.bars} />
                      <div className="fs-kpi-footer">
                        <span>{kpi.note}</span>
                        <span className="fs-delta">{kpi.delta}</span>
                      </div>
                    </div>
                  </div>
                </div>
                {i < fsKpis.length - 1 && <div key={`div-${i}`} className="fs-kpi-divider" />}
              </>
            );
          })}
        </div>
      </div>

      {/* ── Main table card ── */}
      <div className="card fs-main-card">

        {/* Filter bar */}
        <div className="fs-filter-bar">
          <div className="fs-filter-left">
            {/* Search */}
            <div className="fs-search">
              <img src={icons.searchLine} width={16} height={16} alt="" className="app-icon fs-search-icon" />
              <input
                className="fs-search-input"
                type="text"
                placeholder="Search vehicle, driver, plate, zone.."
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1); }}
              />
            </div>

            {/* Today */}
            <MapFilterDropdown
              triggerIcon={<img src={icons.calendarEventLine} width={14} height={14} alt="" className="app-icon" />}
              label="Today"
              options={DATE_OPTIONS}
              value={dateFilter}
              onChange={v => { setDateFilter(v); closeDd(); }}
              isOpen={openDd === "date"}
              onOpen={openDdFor("date")}
              onClose={closeDd}
            />

            {/* Type */}
            <MapFilterDropdown
              triggerIcon={<img src={icons.truckFill1} width={14} height={14} alt="" className="app-icon" />}
              label="Type"
              options={TYPE_OPTIONS}
              value={typeFilter}
              onChange={v => { setTypeFilter(v); closeDd(); }}
              isOpen={openDd === "type"}
              onOpen={openDdFor("type")}
              onClose={closeDd}
            />

            {/* Region */}
            <MapFilterDropdown
              triggerIcon={<img src={icons.locationLine} width={14} height={14} alt="" className="app-icon" />}
              label="Region"
              options={REGION_OPTIONS}
              value={regionFilter}
              onChange={v => { setRegionFilter(v); closeDd(); }}
              isOpen={openDd === "region"}
              onOpen={openDdFor("region")}
              onClose={closeDd}
              searchable
              searchPlaceholder="Search region..."
            />

            {/* Status */}
            <MapFilterDropdown
              triggerIcon={<img src={icons.dotCircleFill} width={14} height={14} alt="" className="app-icon" />}
              label="Status:"
              options={STATUS_OPTIONS}
              value={statusFilter}
              onChange={v => { setStatusFilter(v); closeDd(); }}
              isOpen={openDd === "status"}
              onOpen={openDdFor("status")}
              onClose={closeDd}
            />
          </div>

          {/* View toggle */}
          <div className="fs-view-toggle">
            <button
              className={`fs-view-btn${view === "table" ? " fs-view-btn--active" : ""}`}
              type="button"
              onClick={() => switchView("table")}
              aria-pressed={view === "table"}
            >
              <img
                src={view === "table" ? icons.table3Fill : icons.table3Line}
                width={16} height={16} alt="" className="app-icon"
              />
              Table
            </button>
            <button
              className={`fs-view-btn${view === "cards" ? " fs-view-btn--active" : ""}`}
              type="button"
              onClick={() => switchView("cards")}
              aria-pressed={view === "cards"}
            >
              <img
                src={view === "cards" ? icons.layoutGridFill : icons.layoutGridLine}
                width={16} height={16} alt="" className="app-icon"
              />
              Cards
            </button>
            <button
              className={`fs-view-btn${view === "map" ? " fs-view-btn--active" : ""}`}
              type="button"
              onClick={() => switchView("map")}
              aria-pressed={view === "map"}
            >
              <img
                src={view === "map" ? icons.mapFilled : icons.mapLineSolid}
                width={16} height={16} alt="" className="app-icon"
              />
              Map
            </button>
          </div>
        </div>

        {/* Map view */}
        {view === "map" && <FleetMapView />}

        {/* Card grid */}
        {view === "cards" && (
          <div className="fs-card-grid">
            {visible.map(entry => (
              <FleetCard key={entry.id} entry={entry} />
            ))}
          </div>
        )}

        {/* Table */}
        {view === "table" && <div className="fs-table-wrap">
          <table className="fs-table">
            <thead>
              <tr>
                <th style={{ width: 160 }}>Drivers</th>
                <th>Vehicles</th>
                <th>Status</th>
                <th>Location/route</th>
                <th>Load</th>
                <th>Last check in</th>
                <th>Fuel</th>
                <th>Service</th>
                <th className="fs-th-action">
                  <img src={icons.more2Fill} width={14} height={14} alt="" className="app-icon" style={{ opacity: 0 }} />
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.map((row, i) => (
                <tr key={`${page}-${row.id}`} style={{ animationDelay: `${i * 45}ms` }}>
                  {/* Driver */}
                  <td>
                    <div className="fs-driver-cell">
                      <img
                        src={driverAvatar(row)}
                        alt={row.driver}
                        className="fs-driver-avatar"
                      />
                      <span className="fs-driver-name">{row.driver}</span>
                    </div>
                  </td>

                  {/* Vehicle */}
                  <td>
                    <div className="fs-vehicle-cell">
                      <img src={vehicleIcon(row.kind)} width={12} height={12} alt="" className="app-icon fs-vehicle-icon" />
                      <span className="fs-plate">{row.vehicle}</span>
                    </div>
                  </td>

                  {/* Status */}
                  <td>
                    <StatusBadge label={row.status} />
                  </td>

                  {/* Route */}
                  <td>
                    <div className="route-col">
                      <div className="route-col-stop">
                        <span className="route-icon-wrap">
                          <span className="route-dot route-dot--origin" />
                        </span>
                        <span className="route-col-name">{row.origin}</span>
                      </div>
                      <div className="route-col-stop">
                        <AppIcon name="locationLine" size={12} className="route-icon-dest" />
                        <span className="route-col-name route-col-name--muted">{row.destination}</span>
                      </div>
                    </div>
                  </td>

                  {/* Load */}
                  <td><LoadBar pct={row.load} /></td>

                  {/* Last check in */}
                  <td className="fs-checkin">{row.lastCheckin}</td>

                  {/* Fuel */}
                  <td><FuelDots pct={row.fuel} /></td>

                  {/* Service */}
                  <td><ServiceStatus days={row.serviceDays} /></td>

                  {/* Action */}
                  <td className="fs-action-cell">
                    <button className="icon-ghost fs-row-more" type="button" aria-label="More options">
                      <AppIcon name="more2Fill" size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>}

        {/* Pagination */}
        {view !== "map" && <div className="fs-pagination">
          <span className="fs-pagination-info">
            Showing {total === 0 ? 0 : start + 1}–{end} of {total} entries
          </span>
          <div className="fs-pagination-controls">
            <button className="fs-page-btn fs-page-arrow" onClick={() => goTo(1)} disabled={safePage === 1} aria-label="First page">
              <ChevronsLeft />
            </button>
            <button className="fs-page-btn fs-page-arrow" onClick={() => goTo(safePage - 1)} disabled={safePage === 1} aria-label="Previous page">
              <ChevronLeft />
            </button>

            {Array.from({ length: pages }, (_, i) => i + 1).map(p => {
              const showPage = p === 1 || p === pages || Math.abs(p - safePage) <= 1;
              const showEllipsisAfter  = p === page - 2 && page - 2 > 1;
              const showEllipsisBefore = p === page + 2 && page + 2 < pages;
              if (!showPage && !showEllipsisAfter && !showEllipsisBefore) return null;
              if (showEllipsisAfter || showEllipsisBefore) {
                return <span key={`e-${p}`} className="fs-page-ellipsis">…</span>;
              }
              return (
                <button
                  key={p}
                  className={`fs-page-btn${safePage === p ? " fs-page-btn--active" : ""}`}
                  onClick={() => goTo(p)}
                  aria-current={safePage === p ? "page" : undefined}
                >
                  {p}
                </button>
              );
            })}

            <button className="fs-page-btn fs-page-arrow" onClick={() => goTo(safePage + 1)} disabled={safePage === pages} aria-label="Next page">
              <ChevronRight />
            </button>
            <button className="fs-page-btn fs-page-arrow" onClick={() => goTo(pages)} disabled={safePage === pages} aria-label="Last page">
              <ChevronsRight />
            </button>
          </div>
        </div>}

      </div>
    </div>
  );
}
