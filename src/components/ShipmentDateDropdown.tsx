import { useRef, useLayoutEffect, useEffect, useState, useId } from "react";
import { createPortal } from "react-dom";
import { icons } from "../lib/icons";

const OPTIONS = [
  { value: "today",        label: "Today" },
  { value: "yesterday",    label: "Yesterday" },
  { value: "this-week",    label: "This week" },
  { value: "this-month",   label: "This month" },
  { value: "custom-range", label: "Custom range" },
] as const;

export type DateFilterValue = typeof OPTIONS[number]["value"];

type PanelPos = { top: number; right: number };

type Props = {
  value: DateFilterValue;
  onChange: (val: DateFilterValue) => void;
  customFrom: string;
  customTo: string;
  onCustomChange: (from: string, to: string) => void;
};

export function ShipmentDateDropdown({ value, onChange, customFrom, customTo, onCustomChange }: Props) {
  const [open,     setOpen]     = useState(false);
  const [panelPos, setPanelPos] = useState<PanelPos>({ top: 0, right: 0 });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef   = useRef<HTMLDivElement>(null);
  const listId     = useId();

  const selectedLabel = OPTIONS.find(o => o.value === value)?.label ?? value;
  const showCustom    = value === "custom-range";

  // Position panel right-aligned below trigger
  useLayoutEffect(() => {
    if (!open) return;
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) setPanelPos({ top: rect.bottom + 4, right: window.innerWidth - rect.right });
  }, [open]);

  // Auto-close when both custom dates are filled
  useEffect(() => {
    if (value === "custom-range" && customFrom && customTo) {
      const t = setTimeout(() => setOpen(false), 300);
      return () => clearTimeout(t);
    }
  }, [value, customFrom, customTo]);

  // Focus first option on open
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>('[role="option"]')?.focus();
    }, 10);
    return () => clearTimeout(t);
  }, [open]);

  // Click outside
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      const t = e.target as Node;
      if (triggerRef.current?.contains(t) || panelRef.current?.contains(t)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // Esc + reposition
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); triggerRef.current?.focus(); }
    };
    const repos = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (rect) setPanelPos({ top: rect.bottom + 4, right: window.innerWidth - rect.right });
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", repos);
    document.addEventListener("scroll", repos, true);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", repos);
      document.removeEventListener("scroll", repos, true);
    };
  }, [open]);

  // Arrow key navigation
  const onListKeyDown = (e: React.KeyboardEvent) => {
    const items = Array.from(
      panelRef.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? []
    );
    if (!items.length) return;
    const idx = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[(idx + 1) % items.length].focus(); }
    if (e.key === "ArrowUp")   { e.preventDefault(); items[(idx - 1 + items.length) % items.length].focus(); }
  };

  const select = (val: DateFilterValue) => {
    onChange(val);
    if (val !== "custom-range") {
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <div className="sdd-root">
      <button
        ref={triggerRef}
        type="button"
        className={`sdd-trigger${open ? " sdd-trigger--open" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => setOpen(o => !o)}
      >
        <img src={icons.calendarEventLine} alt="" aria-hidden="true" width={16} height={16} className="sdd-cal-icon" />
        <span className="sdd-trigger-value">{selectedLabel}</span>
        <img src={icons.arrowDownSLine} alt="" aria-hidden="true" width={14} height={14} className={`sdd-chevron${open ? " sdd-chevron--open" : ""}`} />
      </button>

      {open && createPortal(
        <div
          ref={panelRef}
          id={listId}
          role="listbox"
          className="sdd-panel"
          style={{ top: panelPos.top, right: panelPos.right }}
          onKeyDown={onListKeyDown}
        >
          <div className="sdd-list">
            {OPTIONS.map(opt => {
              const sel = opt.value === value;
              return (
                <div
                  key={opt.value}
                  role="option"
                  aria-selected={sel}
                  tabIndex={0}
                  className={`sdd-option${sel ? " sdd-option--selected" : ""}`}
                  onClick={() => select(opt.value)}
                  onKeyDown={e => {
                    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(opt.value); }
                  }}
                >
                  <span className="sdd-opt-label">{opt.label}</span>
                  {sel && (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="sdd-checkmark">
                      <path d="M3 8L6.5 11.5L13 4.5" stroke="#ff9256" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              );
            })}
          </div>

          {showCustom && (
            <div className="sdd-date-range">
              <div className="sdd-date-field">
                <span className="sdd-date-label">From</span>
                <input
                  type="date"
                  className="sdd-date-input"
                  value={customFrom}
                  onChange={e => onCustomChange(e.target.value, customTo)}
                />
              </div>
              <div className="sdd-date-field">
                <span className="sdd-date-label">To</span>
                <input
                  type="date"
                  className="sdd-date-input"
                  value={customTo}
                  onChange={e => onCustomChange(customFrom, e.target.value)}
                />
              </div>
            </div>
          )}
        </div>,
        document.body
      )}
    </div>
  );
}
