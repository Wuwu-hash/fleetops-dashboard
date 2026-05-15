import { useRef, useState } from "react";

type Props = {
  value: string; // "YYYY-MM-DD" or ""
  onChange: (value: string) => void;
  onBlur?: () => void;
  className?: string;
  id?: string;
  "data-field"?: string;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function daysInMonth(month: number, year: number) {
  if (!month) return 31;
  return new Date(year || 2024, month, 0).getDate();
}

const THIS_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 6 }, (_, i) => THIS_YEAR + i);

function parseValue(value: string) {
  if (!value) return { year: 0, month: 0, day: 0 };
  const parts = value.split("-");
  return {
    year:  parts[0] ? parseInt(parts[0]) : 0,
    month: parts[1] ? parseInt(parts[1]) : 0,
    day:   parts[2] ? parseInt(parts[2]) : 0,
  };
}

export function DateSelect({ value, onChange, onBlur, className, id, "data-field": dataField }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [focused, setFocused] = useState(false);

  // Local state so partial selections don't wipe each other
  const parsed = parseValue(value);
  const [localDay,   setLocalDay]   = useState(parsed.day);
  const [localMonth, setLocalMonth] = useState(parsed.month);
  const [localYear,  setLocalYear]  = useState(parsed.year);

  const emit = (d: number, m: number, y: number) => {
    if (d && m && y) {
      const safeDay = Math.min(d, daysInMonth(m, y));
      const ds = String(safeDay).padStart(2, "0");
      const ms = String(m).padStart(2, "0");
      onChange(`${y}-${ms}-${ds}`);
    } else {
      onChange("");
    }
  };

  const maxDay = daysInMonth(localMonth, localYear);
  const days = Array.from({ length: maxDay }, (_, i) => i + 1);

  const handleFocus = () => setFocused(true);
  const handleBlur = (e: React.FocusEvent) => {
    if (containerRef.current?.contains(e.relatedTarget as Node)) return;
    setFocused(false);
    onBlur?.();
  };

  const cls = ["ds-container", className, focused ? "ds-focused" : ""].filter(Boolean).join(" ");

  return (
    <div ref={containerRef} className={cls} id={id} data-field={dataField}>
      <select
        className="ds-select ds-select--day"
        value={localDay || ""}
        onChange={(e) => {
          const d = Number(e.target.value);
          setLocalDay(d);
          emit(d, localMonth, localYear);
        }}
        onFocus={handleFocus}
        onBlur={handleBlur}
        aria-label="Day"
      >
        <option value="" disabled hidden>DD</option>
        {days.map((d) => (
          <option key={d} value={d}>{String(d).padStart(2, "0")}</option>
        ))}
      </select>

      <span className="ds-sep">/</span>

      <select
        className="ds-select ds-select--month"
        value={localMonth || ""}
        onChange={(e) => {
          const m = Number(e.target.value);
          setLocalMonth(m);
          emit(localDay, m, localYear);
        }}
        onFocus={handleFocus}
        onBlur={handleBlur}
        aria-label="Month"
      >
        <option value="" disabled hidden>MM</option>
        {MONTHS.map((name, i) => (
          <option key={i + 1} value={i + 1}>{name}</option>
        ))}
      </select>

      <span className="ds-sep">/</span>

      <select
        className="ds-select ds-select--year"
        value={localYear || ""}
        onChange={(e) => {
          const y = Number(e.target.value);
          setLocalYear(y);
          emit(localDay, localMonth, y);
        }}
        onFocus={handleFocus}
        onBlur={handleBlur}
        aria-label="Year"
      >
        <option value="" disabled hidden>YY</option>
        {YEARS.map((y) => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>
    </div>
  );
}
