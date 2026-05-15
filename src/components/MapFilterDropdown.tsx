import { useRef, useLayoutEffect, useEffect, useState, useId, ReactNode } from "react";
import { createPortal } from "react-dom";
import { icons } from "../lib/icons";

export type FilterOption = {
  value: string;
  label: string;
  icon?: ReactNode;
};

type Props = {
  triggerIcon: ReactNode;
  label: string;
  options: FilterOption[];
  value: string;
  onChange: (val: string) => void;
  searchable?: boolean;
  searchPlaceholder?: string;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
};

export function MapFilterDropdown({
  triggerIcon,
  label,
  options,
  value,
  onChange,
  searchable = false,
  searchPlaceholder = "Search...",
  isOpen,
  onOpen,
  onClose,
}: Props) {
  const [search,   setSearch]   = useState("");
  const [panelPos, setPanelPos] = useState({ top: 0, left: 0 });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef   = useRef<HTMLDivElement>(null);
  const searchRef  = useRef<HTMLInputElement>(null);
  const listId     = useId();

  const selectedLabel = options.find(o => o.value === value)?.label ?? value;
  const filtered = searchable && search
    ? options.filter(o => o.label.toLowerCase().includes(search.toLowerCase()))
    : options;

  // Position panel flush below trigger — runs before paint to avoid flicker
  useLayoutEffect(() => {
    if (!isOpen) return;
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) setPanelPos({ top: rect.bottom + 4, left: rect.left });
  }, [isOpen]);

  // Clear search on close
  useEffect(() => { if (!isOpen) setSearch(""); }, [isOpen]);

  // Auto-focus
  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => {
      if (searchable) searchRef.current?.focus();
      else panelRef.current?.querySelector<HTMLElement>('[role="option"]')?.focus();
    }, 10);
    return () => clearTimeout(t);
  }, [isOpen, searchable]);

  // Click outside
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      const t = e.target as Node;
      if (triggerRef.current?.contains(t) || panelRef.current?.contains(t)) return;
      onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen, onClose]);

  // Esc + reposition on scroll/resize
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); triggerRef.current?.focus(); }
    };
    const repos = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (rect) setPanelPos({ top: rect.bottom + 4, left: rect.left });
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", repos);
    document.addEventListener("scroll", repos, true);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", repos);
      document.removeEventListener("scroll", repos, true);
    };
  }, [isOpen, onClose]);

  // Arrow-key navigation
  const onListKeyDown = (e: React.KeyboardEvent) => {
    const items = Array.from(
      panelRef.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? []
    );
    if (!items.length) return;
    const idx = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[(idx + 1) % items.length].focus(); }
    if (e.key === "ArrowUp")   { e.preventDefault(); items[(idx - 1 + items.length) % items.length].focus(); }
  };

  const select = (val: string) => {
    onChange(val);
    onClose();
    triggerRef.current?.focus();
  };

  return (
    <div className="mfd-root">
      <button
        ref={triggerRef}
        type="button"
        className={`mfd-trigger${isOpen ? " mfd-trigger--open" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listId : undefined}
        onClick={() => (isOpen ? onClose() : onOpen())}
      >
        <span className="mfd-trigger-icon" aria-hidden="true">{triggerIcon}</span>
        <span className="mfd-trigger-label">{label}</span>
        <span className="mfd-trigger-value">{selectedLabel}</span>
        <img
          src={icons.arrowDownSLine}
          alt=""
          aria-hidden="true"
          width={16}
          height={16}
          className={`mfd-chevron${isOpen ? " mfd-chevron--open" : ""}`}
        />
      </button>

      {isOpen && createPortal(
        <div
          ref={panelRef}
          id={listId}
          role="listbox"
          className="mfd-panel"
          style={{ top: panelPos.top, left: panelPos.left }}
          onKeyDown={onListKeyDown}
        >
          {searchable && (
            <div className="mfd-search-wrap">
              <img
                src={icons.searchLine}
                alt=""
                aria-hidden="true"
                width={14}
                height={14}
                className="mfd-search-icon"
              />
              <input
                ref={searchRef}
                type="text"
                className="mfd-search"
                placeholder={searchPlaceholder}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          )}

          <div className="mfd-list">
            {filtered.map(opt => {
              const sel = opt.value === value;
              return (
                <div
                  key={opt.value}
                  role="option"
                  aria-selected={sel}
                  tabIndex={0}
                  className={`mfd-option${sel ? " mfd-option--selected" : ""}`}
                  onClick={() => select(opt.value)}
                  onKeyDown={e => {
                    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(opt.value); }
                  }}
                >
                  {opt.icon && <span className="mfd-opt-icon" aria-hidden="true">{opt.icon}</span>}
                  <span className="mfd-opt-label">{opt.label}</span>
                  {sel && (
                    <svg
                      className="mfd-checkmark"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 8L6.5 11.5L13 4.5"
                        stroke="#ff9256"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
              );
            })}
            {filtered.length === 0 && (
              <p className="mfd-empty">No results</p>
            )}
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
