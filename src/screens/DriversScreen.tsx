import React from "react";
import { useState, useEffect, useRef } from "react";
import { AppIcon } from "../components/AppIcon";
import { MetricCard } from "../components/MetricCard";
import { MapFilterDropdown } from "../components/MapFilterDropdown";
import { useAddDriver } from "../components/DashboardShell";
import { driverEntries, drvKpis, DRV_PAGE_SIZE } from "../data/drivers";
import type { DriverEntry, DriverStatus, ComplianceFlag } from "../data/drivers";
import { icons } from "../lib/icons";

// ── Avatar assets ─────────────────────────────────────────────────────────────
const avatarF  = new URL("../../assets/Avatar on overview/Ellipse 5.png",   import.meta.url).href;
const avatarM1 = new URL("../../assets/Avatar on overview/Ellipse 5-1.png", import.meta.url).href;
const avatarM2 = new URL("../../assets/Avatar on overview/Ellipse 5-2.png", import.meta.url).href;
const avatarM3 = new URL("../../assets/Avatar on overview/Ellipse 5-3.png", import.meta.url).href;
const MALE_AVATARS = [avatarM1, avatarM2, avatarM3];

function driverAvatar(d: DriverEntry): string {
  if (d.gender === "F") return avatarF;
  return MALE_AVATARS[(d.id - 1) % MALE_AVATARS.length];
}

// ── Vehicle icon map ──────────────────────────────────────────────────────────
function vehicleIcon(kind: DriverEntry["vehicleKind"]) {
  switch (kind) {
    case "car":     return icons.roadsterLine;
    case "van":     return icons.truckLine;
    case "truck":   return icons.truckLine;
    case "scooter": return icons.eBike2Line;
  }
}

// ── Status helpers ────────────────────────────────────────────────────────────
function statusClass(s: DriverStatus) {
  switch (s) {
    case "Active":    return "badge badge-success";
    case "On leave":  return "badge badge-warning";
    case "Off duty":  return "badge badge-neutral";
    case "Suspended": return "badge badge-danger";
  }
}

function statusDotClass(s: DriverStatus) {
  switch (s) {
    case "Active":    return "drv-dot drv-dot--active";
    case "On leave":  return "drv-dot drv-dot--leave";
    case "Off duty":  return "drv-dot drv-dot--off";
    case "Suspended": return "drv-dot drv-dot--suspended";
  }
}

// ── Compliance helpers ────────────────────────────────────────────────────────
function complianceClass(c: ComplianceFlag) {
  if (c === "Clean")        return "badge badge-success";
  if (c === "Insurance 3d") return "badge badge-danger";
  if (c === "License 7d")   return "badge badge-warning";
  return "badge badge-warning";
}


// ── Filter options ────────────────────────────────────────────────────────────
const REGION_OPTIONS = [
  { value: "all",           label: "All regions"    },
  { value: "lagos",         label: "Lagos"          },
  { value: "kano",          label: "Kano"           },
  { value: "abuja",         label: "Abuja"          },
  { value: "port-harcourt", label: "Port Harcourt"  },
  { value: "ibadan",        label: "Ibadan"         },
  { value: "kaduna",        label: "Kaduna"         },
  { value: "enugu",         label: "Enugu"          },
  { value: "accra",         label: "Accra"          },
  { value: "nairobi",       label: "Nairobi"        },
];
const STATUS_OPTIONS = [
  { value: "all",       label: "All"       },
  { value: "active",    label: "Active"    },
  { value: "on-leave",  label: "On leave"  },
  { value: "off-duty",  label: "Off duty"  },
  { value: "suspended", label: "Suspended" },
];
const COMPLIANCE_OPTIONS = [
  { value: "all",     label: "All"     },
  { value: "clean",   label: "Clean"   },
  { value: "flagged", label: "Flagged" },
];

// ── Pagination chevrons ───────────────────────────────────────────────────────
function ChevronLeft() {
  return <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M8.5 3L5 7L8.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function ChevronRight() {
  return <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M5.5 3L9 7L5.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function ChevronsLeft() {
  return <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M7 3L3.5 7L7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M11 3L7.5 7L11 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function ChevronsRight() {
  return <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 3L6.5 7L3 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M7 3L10.5 7L7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

// ── Main screen ───────────────────────────────────────────────────────────────
export function DriversScreen() {
  const openAddDriver = useAddDriver();

  const [search,     setSearch]     = useState("");
  const [region,     setRegion]     = useState("all");
  const [statusFilt, setStatusFilt] = useState("all");
  const [compliance, setCompliance] = useState("all");
  const [page,       setPage]       = useState(1);
  const [openDd,     setOpenDd]     = useState<"region" | "status" | "compliance" | null>(null);
  const [sortBy,     setSortBy]     = useState<"most-active" | "latest" | "oldest">("most-active");
  const [sortOpen,   setSortOpen]   = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  const openDdFor = (key: typeof openDd) => () => setOpenDd(key);
  const closeDd   = () => setOpenDd(null);

  useEffect(() => {
    if (!sortOpen) return;
    const onDown = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) setSortOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [sortOpen]);

  const SORT_OPTIONS = [
    { value: "most-active" as const, label: "Most active" },
    { value: "latest"      as const, label: "Latest"      },
    { value: "oldest"      as const, label: "Oldest"      },
  ];

  const filtered = driverEntries.filter(d => {
    if (search && !d.name.toLowerCase().includes(search.toLowerCase()) && !d.vehicle.toLowerCase().includes(search.toLowerCase())) return false;
    if (region !== "all" && d.region.toLowerCase().replace(/ /g, "-") !== region) return false;
    if (statusFilt !== "all" && d.status.toLowerCase().replace(/ /g, "-") !== statusFilt) return false;
    if (compliance === "clean"   && d.compliance !== "Clean") return false;
    if (compliance === "flagged" && d.compliance === "Clean") return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "most-active") return b.trips - a.trips;
    if (sortBy === "latest")      return b.id - a.id;
    return a.id - b.id;
  });

  const totalPages  = Math.max(1, Math.ceil(sorted.length / DRV_PAGE_SIZE));
  const safePageIdx = Math.min(page, totalPages);
  const pageSlice   = sorted.slice((safePageIdx - 1) * DRV_PAGE_SIZE, safePageIdx * DRV_PAGE_SIZE);
  const start       = (safePageIdx - 1) * DRV_PAGE_SIZE;
  const end         = Math.min(safePageIdx * DRV_PAGE_SIZE, sorted.length);

  function goTo(p: number) {
    if (p < 1 || p > totalPages) return;
    setPage(p);
  }

  return (
    <div className="drv-screen">
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="drv-header">
        <div className="drv-header-copy">
          <h1 className="drv-heading">You have <strong>248</strong> drivers across <strong>6 regions</strong></h1>
          <div className="insight-banner">
            <div className="insight-label">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M8.16676 3.64033C8.36217 3.64033 8.50976 3.72258 8.62001 3.83983C8.79792 4.02883 8.87317 4.30708 8.98401 4.53749C9.55216 5.72059 10.4491 6.71496 11.5676 7.40166L11.8208 7.55158C12.05 7.69099 12.2495 7.85374 12.2501 8.16583C12.2507 8.59283 11.8791 8.74099 11.5676 8.93174C10.4491 9.61847 9.55219 10.6128 8.98401 11.7959C8.87317 12.0269 8.79734 12.3052 8.62001 12.4942C8.51034 12.6114 8.36217 12.6937 8.16676 12.6937C7.97134 12.6937 7.82317 12.6114 7.71351 12.4942C7.61084 12.3851 7.54317 12.248 7.48309 12.108L7.39559 11.898C7.38097 11.8638 7.36561 11.83 7.34951 11.7965C6.78135 10.6134 5.88439 9.61902 4.76592 8.93233L4.57867 8.82091C4.32609 8.66924 4.08284 8.49658 4.08342 8.16583C4.08459 7.73999 4.45501 7.59299 4.76592 7.40224C5.88439 6.71554 6.78135 5.72117 7.34951 4.53808C7.46034 4.30708 7.53617 4.02883 7.71351 3.83983C7.82317 3.72316 7.97134 3.64033 8.16676 3.64033ZM3.93584 3.39824C4.02276 3.50499 4.07467 3.62574 4.13417 3.74883C4.29401 4.08133 4.53551 4.36716 4.83476 4.57833L4.95026 4.65416C5.44959 4.96041 5.46826 5.47666 5.02026 5.79983L4.95026 5.84649C4.59668 6.06351 4.31314 6.37783 4.13359 6.75183L4.06709 6.89299C4.01051 7.00966 3.94459 7.12108 3.83026 7.19516C3.64651 7.31299 3.35367 7.31299 3.16992 7.19516C3.01534 7.09599 2.94242 6.91049 2.86659 6.75183C2.68701 6.37785 2.40347 6.06354 2.04992 5.84649C1.94609 5.78233 1.84692 5.72224 1.76117 5.63241C1.67733 5.52243 1.63197 5.38794 1.63208 5.24964C1.63219 5.11135 1.67775 4.97693 1.76176 4.86708C1.84926 4.77608 1.94259 4.72008 2.05051 4.65416C2.40386 4.43705 2.68719 4.12274 2.86659 3.74883C2.92726 3.62283 2.97567 3.50733 3.06492 3.39883C3.18154 3.28547 3.33775 3.22206 3.50038 3.22206C3.66301 3.22206 3.81923 3.28547 3.93584 3.39883V3.39824ZM5.83342 1.16699C5.98813 1.16699 6.1365 1.22845 6.2459 1.33785C6.3553 1.44724 6.41676 1.59562 6.41676 1.75033C6.57147 1.75033 6.71984 1.81178 6.82923 1.92118C6.93863 2.03058 7.00009 2.17895 7.00009 2.33366C7.00009 2.48837 6.93863 2.63674 6.82923 2.74614C6.71984 2.85553 6.57147 2.91699 6.41676 2.91699C6.41676 3.0717 6.3553 3.22007 6.2459 3.32947C6.1365 3.43887 5.98813 3.50033 5.83342 3.50033C5.67871 3.50033 5.53034 3.43887 5.42094 3.32947C5.31155 3.22007 5.25009 3.0717 5.25009 2.91699C5.09538 2.91699 4.94701 2.85553 4.83761 2.74614C4.72821 2.63674 4.66676 2.48837 4.66676 2.33366C4.66676 2.17895 4.72821 2.03058 4.83761 1.92118C4.94701 1.81178 5.09538 1.75033 5.25009 1.75033C5.25009 1.59562 5.31155 1.44724 5.42094 1.33785C5.53034 1.22845 5.67871 1.16699 5.83342 1.16699Z" fill="currentColor"/>
              </svg>
              <span>Op AI:</span>
            </div>
            <p>
              3 drivers have compliance flags expiring within 7 days and DRV-014 has been inactive
              for 5 days — they may need reassignment.
            </p>
          </div>
        </div>
        <button className="drv-add-btn" type="button" onClick={openAddDriver}>
          <AppIcon name="addLine" size={14} />
          Add drivers
        </button>
      </div>

      {/* ── KPI strip ──────────────────────────────────────────────────────── */}
      <section className="metrics-panel" aria-label="Driver metrics">
        {[
          { label: drvKpis.activeDrivers.label,   icon: "lightningRegular" as const, value: drvKpis.activeDrivers.value,   comparison: drvKpis.activeDrivers.sub,   delta: drvKpis.activeDrivers.delta,   tone: "positive" as const },
          { label: drvKpis.onLeave.label,          icon: "tree4Regular"     as const, value: drvKpis.onLeave.value,          comparison: drvKpis.onLeave.sub,          delta: drvKpis.onLeave.delta,          tone: "negative" as const },
          { label: drvKpis.complianceRate.label,   icon: "safeShieldRegular" as const, value: drvKpis.complianceRate.value,  comparison: drvKpis.complianceRate.sub,   delta: drvKpis.complianceRate.delta,   tone: "negative" as const },
          { label: drvKpis.avgRating.label,        icon: "starLine"         as const, value: drvKpis.avgRating.value,        comparison: drvKpis.avgRating.sub,        delta: drvKpis.avgRating.delta,        tone: "negative" as const },
        ].map((kpi, i, arr) => (
          <React.Fragment key={kpi.label}>
            <div className="metrics-panel-item">
              <MetricCard
                label={kpi.label}
                icon={kpi.icon}
                value={kpi.value}
                comparison={kpi.comparison}
                delta={kpi.delta}
                tone={kpi.tone}
              />
            </div>
            {i < arr.length - 1 && <div className="metrics-divider" />}
          </React.Fragment>
        ))}
      </section>

      {/* ── Main table card ─────────────────────────────────────────────────── */}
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
                placeholder="Search driver, vehicle, region..."
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1); }}
              />
            </div>

            <MapFilterDropdown
              triggerIcon={<img src={icons.locationLine} width={14} height={14} alt="" className="app-icon" />}
              label="Region"
              options={REGION_OPTIONS}
              value={region}
              onChange={v => { setRegion(v); setPage(1); closeDd(); }}
              isOpen={openDd === "region"}
              onOpen={openDdFor("region")}
              onClose={closeDd}
              searchable
              searchPlaceholder="Search region..."
            />

            <MapFilterDropdown
              triggerIcon={<img src={icons.dotCircleFill} width={14} height={14} alt="" className="app-icon" />}
              label="Status"
              options={STATUS_OPTIONS}
              value={statusFilt}
              onChange={v => { setStatusFilt(v); setPage(1); closeDd(); }}
              isOpen={openDd === "status"}
              onOpen={openDdFor("status")}
              onClose={closeDd}
            />

            <MapFilterDropdown
              triggerIcon={<img src={icons.checkCircleRegular} width={14} height={14} alt="" className="app-icon" />}
              label="Compliance"
              options={COMPLIANCE_OPTIONS}
              value={compliance}
              onChange={v => { setCompliance(v); setPage(1); closeDd(); }}
              isOpen={openDd === "compliance"}
              onOpen={openDdFor("compliance")}
              onClose={closeDd}
            />
          </div>

          {/* Sort dropdown */}
          <div className="sh-sort-root" ref={sortRef}>
            <button
              type="button"
              className={`sh-sort-trigger${sortOpen ? " sh-sort-trigger--open" : ""}`}
              onClick={() => setSortOpen(v => !v)}
              aria-haspopup="listbox"
              aria-expanded={sortOpen}
            >
              <img src={icons.sortAscendingRegular} width={14} height={14} alt="" className="app-icon sh-sort-icon" />
              <span className="sh-sort-label">Sort by: </span>
              <span className="sh-sort-value">{SORT_OPTIONS.find(o => o.value === sortBy)?.label}</span>
              <img src={icons.arrowDownSLine} width={16} height={16} alt="" className={`app-icon sh-sort-chevron${sortOpen ? " sh-sort-chevron--open" : ""}`} />
            </button>
            {sortOpen && (
              <div className="sh-sort-panel" role="listbox">
                {SORT_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={sortBy === opt.value}
                    className={`sh-sort-option${sortBy === opt.value ? " sh-sort-option--selected" : ""}`}
                    onClick={() => { setSortBy(opt.value); setSortOpen(false); }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="table-wrap" style={{ minHeight: 'unset' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: 160 }}>Driver</th>
                <th>Region</th>
                <th>Vehicle</th>
                <th>Status</th>
                <th>Current route</th>
                <th>Trips</th>
                <th>Rating</th>
                <th>Compliance</th>
                <th style={{ width: 46 }} />
                <th style={{ width: 58 }} />
              </tr>
            </thead>
            <tbody key={`${statusFilt}-${region}-${sortBy}-${page}`}>
              {pageSlice.map((d, i) => (
                <tr key={`${page}-${d.id}`} style={{ animationDelay: `${i * 45}ms` }}>
                  {/* Driver */}
                  <td>
                    <div className="driver-cell">
                      <div className="drv-avatar-wrap">
                        <img src={driverAvatar(d)} alt={d.name} className="drv-avatar" />
                        <span className={statusDotClass(d.status)} />
                      </div>
                      <span className="table-strong">{d.name}</span>
                    </div>
                  </td>

                  {/* Region */}
                  <td>
                    <span className="drv-region">
                      <span className="drv-region-flag">{d.regionFlag}</span>
                      {d.region}
                    </span>
                  </td>

                  {/* Vehicle */}
                  <td>
                    <div className="vehicle-cell">
                      <img src={vehicleIcon(d.vehicleKind)} width={12} height={12} alt="" className="app-icon vehicle-type-icon" />
                      <span className="vehicle-id">{d.vehicle}</span>
                    </div>
                  </td>

                  {/* Status */}
                  <td><span className={statusClass(d.status)}>{d.status}</span></td>

                  {/* Current route */}
                  <td>
                    {(() => {
                      const [origin, dest] = d.currentRoute.split(" → ");
                      return (
                        <div className="route-col">
                          <div className="route-col-stop">
                            <span className="route-icon-wrap">
                              <span className="route-dot route-dot--origin" />
                            </span>
                            <span className="route-col-name">{origin}</span>
                          </div>
                          <div className="route-col-stop">
                            <AppIcon name="locationLine" size={12} className="route-icon-dest" />
                            <span className="route-col-name route-col-name--muted">{dest}</span>
                          </div>
                        </div>
                      );
                    })()}
                  </td>

                  {/* Trips */}
                  <td><span className="table-strong">{d.trips}</span></td>

                  {/* Rating */}
                  <td>
                    <span className="drv-rating">
                      <img src={icons.starFilled} width={12} height={12} alt="" className="app-icon drv-star-icon" />
                      {d.rating.toFixed(1)}
                    </span>
                  </td>

                  {/* Compliance */}
                  <td><span className={complianceClass(d.compliance)}>{d.compliance}</span></td>

                  {/* Chat */}
                  <td className="drv-chat-cell">
                    <button className="icon-ghost drv-row-chat" type="button" aria-label="Message driver">
                      <img src={icons.chat1Filled} width={14} height={14} alt="" className="app-icon" style={{ width: 14, height: 14, flexShrink: 0 }} />
                    </button>
                  </td>

                  {/* More */}
                  <td className="drv-more-cell">
                    <button className="icon-ghost fs-row-more" type="button" aria-label="More options">
                      <AppIcon name="more2Fill" size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="fs-pagination">
          <span className="fs-pagination-info">
            Showing {filtered.length === 0 ? 0 : start + 1}–{end} of {filtered.length} entries
          </span>
          <div className="fs-pagination-controls">
            <button className="fs-page-btn fs-page-arrow" onClick={() => goTo(1)} disabled={safePageIdx === 1} aria-label="First page">
              <ChevronsLeft />
            </button>
            <button className="fs-page-btn fs-page-arrow" onClick={() => goTo(safePageIdx - 1)} disabled={safePageIdx === 1} aria-label="Previous page">
              <ChevronLeft />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => {
              const showPage           = p === 1 || p === totalPages || Math.abs(p - safePageIdx) <= 1;
              const showEllipsisAfter  = p === safePageIdx - 2 && safePageIdx - 2 > 1;
              const showEllipsisBefore = p === safePageIdx + 2 && safePageIdx + 2 < totalPages;
              if (!showPage && !showEllipsisAfter && !showEllipsisBefore) return null;
              if (showEllipsisAfter || showEllipsisBefore) return <span key={`e-${p}`} className="fs-page-ellipsis">…</span>;
              return (
                <button
                  key={p}
                  className={`fs-page-btn${safePageIdx === p ? " fs-page-btn--active" : ""}`}
                  onClick={() => goTo(p)}
                  aria-current={safePageIdx === p ? "page" : undefined}
                >
                  {p}
                </button>
              );
            })}

            <button className="fs-page-btn fs-page-arrow" onClick={() => goTo(safePageIdx + 1)} disabled={safePageIdx === totalPages} aria-label="Next page">
              <ChevronRight />
            </button>
            <button className="fs-page-btn fs-page-arrow" onClick={() => goTo(totalPages)} disabled={safePageIdx === totalPages} aria-label="Last page">
              <ChevronsRight />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
