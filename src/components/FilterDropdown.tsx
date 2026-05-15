import { useState, useRef, useEffect, useCallback, useId, ReactNode } from "react";
import { createPortal } from "react-dom";
import { icons } from "../lib/icons";

export type DropdownOption = {
  value: string;
  label: string;
  icon?: ReactNode;
};

type Props = {
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  searchable?: boolean;
  searchPlaceholder?: string;
  /** When true, selecting "custom-range" keeps the panel open and reveals date inputs */
  hasCustomRange?: boolean;
  customRangeFrom?: string;
  customRangeTo?: string;
  onCustomRangeChange?: (from: string, to: string) => void;
};

export function FilterDropdown({
  options,
  value,
  onChange,
  searchable = false,
  searchPlaceholder = "Search...",
  hasCustomRange = false,
  customRangeFrom = "",
  customRangeTo = "",
  onCustomRangeChange,
}: Props) {
  const [open, setOpen]       = useState(false);
  const [search, setSearch]   = useState("");
  const [panelPos, setPanelPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef   = useRef<HTMLDivElement>(null);
  const searchRef  = useRef<HTMLInputElement>(null);
  const listId     = useId();

  const selectedOption = options.find(o => o.value === value);
  const label = selectedOption?.label ?? value;

  const filtered = searchable && search.trim()
    ? options.filter(o => o.label.toLowerCase().includes(search.toLowerCase()))
    : options;

  const updatePos = useCallback(() => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) setPanelPos({ top: rect.bottom + 4, left: rect.left });
  }, []);

  const openPanel = useCallback(() => {
    updatePos();
    setOpen(true);
    setSearch("");
  }, [updatePos]);

  const closePanel = useCallback(() => {
    setOpen(false);
    setSearch("");
  }, []);

  const toggle = () => { open ? closePanel() : openPanel(); };

  const select = useCallback((val: string) => {
    onChange(val);
    // Custom range stays open to reveal date inputs
    if (hasCustomRange && val === "custom-range") return;
    closePanel();
    triggerRef.current?.focus();
  }, [onChange, hasCustomRange, closePanel]);

  // Focus search input when panel opens
  useEffect(() => {
    if (open && searchable) {
      const t = setTimeout(() => searchRef.current?.focus(), 20);
      return () => clearTimeout(t);
    }
  }, [open, searchable]);

  // Close on click outside
  useEffect(() => {
    if (!open) return;
    const onMouse = (e: MouseEvent) => {
      const t = e.target as Node;
      if (triggerRef.current?.contains(t) || panelRef.current?.contains(t)) return;
      closePanel();
    };
    document.addEventListener("mousedown", onMouse);
    return () => document.removeEventListener("mousedown", onMouse);
  }, [open, closePanel]);

  // Close on Esc, update position on scroll/resize
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { closePanel(); triggerRef.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("scroll", updatePos, true);
    window.addEventListener("resize", updatePos);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("scroll", updatePos, true);
      window.removeEventListener("resize", updatePos);
    };
  }, [open, closePanel, updatePos]);

  // Arrow-key navigation inside the list
  const onListKeyDown = (e: React.KeyboardEvent) => {
    const items = Array.from(
      panelRef.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? []
    );
    if (!items.length) return;
    const idx = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[(idx + 1) % items.length].focus(); }
    if (e.key === "ArrowUp")   { e.preventDefault(); items[(idx - 1 + items.length) % items.length].focus(); }
  };

  const showDateInputs = hasCustomRange && value === "custom-range";

  return (
    <div className="fdd-root">
      <button
        ref={triggerRef}
        type="button"
        className={`fdd-trigger${open ? " fdd-trigger--open" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={toggle}
      >
        <span className="fdd-label">{label}</span>
        <img
          src={icons.arrowDownSLine}
          alt=""
          aria-hidden="true"
          width={14}
          height={14}
          className={`fdd-chevron${open ? " fdd-chevron--open" : ""}`}
        />
      </button>

      {open && createPortal(
        <div
          ref={panelRef}
          id={listId}
          role="listbox"
          aria-label="Options"
          className="fdd-panel"
          style={{ top: panelPos.top, left: panelPos.left }}
          onKeyDown={onListKeyDown}
        >
          {searchable && (
            <div className="fdd-search-wrap">
              <img src={icons.searchLine} alt="" aria-hidden="true" width={14} height={14} className="fdd-search-icon" />
              <input
                ref={searchRef}
                type="text"
                className="fdd-search"
                placeholder={searchPlaceholder}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          )}

          <div className="fdd-list">
            {filtered.map(opt => {
              const selected = opt.value === value;
              return (
                <div
                  key={opt.value}
                  role="option"
                  aria-selected={selected}
                  tabIndex={0}
                  className={`fdd-option${selected ? " fdd-option--selected" : ""}`}
                  onClick={() => select(opt.value)}
                  onKeyDown={e => {
                    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(opt.value); }
                  }}
                >
                  {opt.icon && <span className="fdd-opt-icon" aria-hidden="true">{opt.icon}</span>}
                  <span className="fdd-opt-label">{opt.label}</span>
                  {selected && (
                    <svg className="fdd-checkmark" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8L6.5 11.5L13 4.5" stroke="#ff9256" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
              );
            })}
            {filtered.length === 0 && (
              <p className="fdd-empty">No results</p>
            )}
          </div>

          {showDateInputs && (
            <div className="fdd-custom-range">
              <div className="fdd-date-row">
                <label className="fdd-date-label">From</label>
                <input
                  type="date"
                  className="fdd-date-input"
                  value={customRangeFrom}
                  onChange={e => onCustomRangeChange?.(e.target.value, customRangeTo)}
                />
              </div>
              <div className="fdd-date-row">
                <label className="fdd-date-label">To</label>
                <input
                  type="date"
                  className="fdd-date-input"
                  value={customRangeTo}
                  onChange={e => onCustomRangeChange?.(customRangeFrom, e.target.value)}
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
