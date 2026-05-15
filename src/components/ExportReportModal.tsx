import { useEffect, useRef, useState, useCallback } from "react";
import { icons } from "../lib/icons";
import closeIcon from "../../assets/icons/close-regular.svg";
import { Spinner } from "./Spinner";

type Format = "PDF" | "CSV" | "XLSX";
type DateRangeOpt = "Today" | "This week" | "This month" | "This quarter" | "Custom";
type IncludeKey = "kpi" | "orders" | "schedule" | "drivers" | "deliveries";

interface IncludeState {
  kpi: boolean;
  orders: boolean;
  schedule: boolean;
  drivers: boolean;
  deliveries: boolean;
}

const FORMATS: Format[] = ["PDF", "CSV", "XLSX"];
const DATE_RANGES: DateRangeOpt[] = ["Today", "This week", "This month", "This quarter", "Custom"];
const INCLUDE_ROWS: Array<{ key: IncludeKey; label: string; meta: string }> = [
  { key: "kpi",        label: "KPI summary",              meta: "4 metrics"  },
  { key: "orders",     label: "Orders table",             meta: "218 rows"   },
  { key: "schedule",   label: "Today's delivery schedule", meta: "12 items"  },
  { key: "drivers",    label: "Active drivers",           meta: "28 drivers" },
  { key: "deliveries", label: "Upcoming deliveries",      meta: "9 vehicles" },
];

const FOCUSABLE = 'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
const CLOSE_DURATION = 150;

type Props = {
  onClose: () => void;
  onExport: () => void;
};

export function ExportReportModal({ onClose, onExport }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [closing, setClosing] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // ── No defaults on open ────────────────────────────────
  const [format,      setFormat]      = useState<Format | null>(null);
  const [dateRange,   setDateRange]   = useState<DateRangeOpt | null>(null);
  const [customStart, setCustomStart] = useState("");
  const [customEnd,   setCustomEnd]   = useState("");
  const [includes, setIncludes] = useState<IncludeState>({
    kpi: false, orders: false, schedule: false, drivers: false, deliveries: false,
  });

  const noneChecked      = Object.values(includes).every(v => !v);
  const customIncomplete = dateRange === "Custom" && (!customStart || !customEnd);
  const exportDisabled   = !format || !dateRange || noneChecked || customIncomplete;

  const dismiss = useCallback(() => {
    if (closing) return;
    setClosing(true);
    setTimeout(onClose, CLOSE_DURATION);
  }, [closing, onClose]);

  const handleExport = () => {
    if (exportDisabled || submitting) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      onExport();
      dismiss();
    }, 1200);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const getFocusable = () => Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
    getFocusable()[0]?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") { dismiss(); return; }
      if (e.key === "Tab") {
        const els   = getFocusable();
        const first = els[0];
        const last  = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [dismiss]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) dismiss();
  };

  const toggleInclude = (key: IncludeKey) =>
    setIncludes(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <div
      className={`modal-backdrop${closing ? " closing" : ""}`}
      onClick={handleBackdropClick}
    >
      <div
        ref={dialogRef}
        className="modal-dialog export-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-title"
      >
        {/* ── Header ───────────────────────────────────────── */}
        <div className="modal-header">
          <div className="modal-header-text">
            <h2 id="export-title" className="modal-title">Export report</h2>
            <p className="modal-subtitle">Download a snapshot of your fleet data</p>
          </div>
          <button className="modal-close-btn" type="button" aria-label="Close" onClick={dismiss}>
            <img src={closeIcon} alt="" aria-hidden="true" width={16} height={16} />
          </button>
        </div>

        {/* ── Body ─────────────────────────────────────────── */}
        <div className="export-body">

          {/* Section 1: Format */}
          <div className="export-section">
            <p className="export-section-label">Format</p>
            <div className="export-chips">
              {FORMATS.map(f => (
                <button
                  key={f}
                  type="button"
                  className={`export-chip${format === f ? " export-chip--active" : ""}`}
                  onClick={() => setFormat(f)}
                  aria-pressed={format === f}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="export-divider" />

          {/* Section 2: Date range */}
          <div className="export-section">
            <p className="export-section-label">Date range</p>
            <div className="export-chips">
              {DATE_RANGES.map(d => (
                <button
                  key={d}
                  type="button"
                  className={`export-chip${dateRange === d ? " export-chip--active" : ""}`}
                  onClick={() => setDateRange(d)}
                  aria-pressed={dateRange === d}
                >
                  {d}
                </button>
              ))}
            </div>

            {dateRange === "Custom" && (
              <div className="export-date-inputs">
                <div className="export-date-field">
                  <label className="export-date-label" htmlFor="export-start">From</label>
                  <input
                    id="export-start"
                    type="date"
                    className="export-date-input"
                    value={customStart}
                    onChange={e => setCustomStart(e.target.value)}
                  />
                </div>
                <div className="export-date-separator" />
                <div className="export-date-field">
                  <label className="export-date-label" htmlFor="export-end">To</label>
                  <input
                    id="export-end"
                    type="date"
                    className="export-date-input"
                    value={customEnd}
                    onChange={e => setCustomEnd(e.target.value)}
                    min={customStart}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="export-divider" />

          {/* Section 3: Include */}
          <div className="export-section">
            <p className="export-section-label">Include</p>
            <div className="export-include-list">
              {INCLUDE_ROWS.map((row, i) => (
                <>
                  <button
                    key={row.key}
                    type="button"
                    className="export-include-row"
                    onClick={() => toggleInclude(row.key)}
                    aria-pressed={includes[row.key]}
                  >
                    <div className="export-include-left">
                      <div className={`export-checkbox${includes[row.key] ? " export-checkbox--checked" : ""}`} aria-hidden="true">
                        {includes[row.key] && (
                          <svg width="9" height="7" viewBox="0 0 9 7" fill="none" aria-hidden="true">
                            <path d="M1 3.5L3.5 6L8 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </div>
                      <span className="export-include-label">{row.label}</span>
                    </div>
                    <span className="export-include-meta">{row.meta}</span>
                  </button>
                  {i < INCLUDE_ROWS.length - 1 && <div key={`d${i}`} className="export-row-divider" />}
                </>
              ))}
            </div>
          </div>
        </div>

        {/* ── Footer ───────────────────────────────────────── */}
        <div className="export-footer">
          <div className="export-footer-btns">
            <button type="button" className="export-btn export-btn--cancel" onClick={dismiss}>
              Cancel
            </button>
            <button
              type="button"
              className={`export-btn export-btn--export${submitting ? " ns-btn--loading" : ""}`}
              onClick={handleExport}
              disabled={exportDisabled || submitting}
              aria-disabled={exportDisabled || submitting}
            >
              {!exportDisabled && !submitting && (
                <img
                  src={icons.download2Fill}
                  alt=""
                  aria-hidden="true"
                  width={14}
                  height={14}
                  style={{ filter: "brightness(0) invert(1)" }}
                />
              )}
              Export
              {submitting && <Spinner />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
