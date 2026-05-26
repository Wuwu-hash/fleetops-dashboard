import React, { useState, useRef, useEffect } from "react";
import { AppIcon } from "../components/AppIcon";
import { icons } from "../lib/icons";

// ── Types ─────────────────────────────────────────────────────────────────────

type MainTab = "Operations" | "Drivers" | "Fleet";

// ── Constants ─────────────────────────────────────────────────────────────────

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// ── Tab icon map ───────────────────────────────────────────────────────────────

const TAB_ICONS: Record<MainTab, string> = {
  Operations: icons.listCheck3Filled,
  Drivers:    icons.groupLine,
  Fleet:      icons.truckLine,
};

const MAIN_TABS: MainTab[] = ["Operations", "Drivers", "Fleet"];

// ── Hero stats ─────────────────────────────────────────────────────────────────

type HeroStat = { label: string; value: string; delta: string; positive: boolean };

const HERO_STATS: Record<MainTab, HeroStat[]> = {
  Operations: [
    { label: "Total deliveries",  value: "2,847",  delta: "+12.4%", positive: true  },
    { label: "On-time rate",      value: "91.3%",  delta: "+3.2%",  positive: true  },
    { label: "Avg delivery time", value: "1h 24m", delta: "-8.1%",  positive: true  },
    { label: "Revenue",           value: "₦48.2M", delta: "+8.7%",  positive: true  },
    { label: "Failed deliveries", value: "68",     delta: "+2",     positive: false },
  ],
  Drivers: [
    { label: "Active drivers",     value: "43",     delta: "+5",     positive: true  },
    { label: "Avg trips / driver", value: "66.2",   delta: "+4.8%",  positive: true  },
    { label: "Avg rating",         value: "4.7",    delta: "+0.1",   positive: true  },
    { label: "Total trip hours",   value: "3,820",  delta: "+6.1%",  positive: true  },
    { label: "Violations",         value: "3",      delta: "-1",     positive: true  },
  ],
  Fleet: [
    { label: "Total vehicles",    value: "58",     delta: "+2",     positive: true  },
    { label: "Utilisation rate",  value: "78.4%",  delta: "+5.1%",  positive: true  },
    { label: "Avg fuel cost",     value: "₦4,210", delta: "-3.2%",  positive: true  },
    { label: "Km driven",         value: "94,200", delta: "+9.3%",  positive: true  },
    { label: "Due for service",   value: "7",      delta: "+3",     positive: false },
  ],
};

// ── Hero chart data ────────────────────────────────────────────────────────────

const HERO_BARS: Record<MainTab, number[]> = {
  Operations: [210, 280, 245, 330, 385, 310, 420, 395, 445, 360, 470, 490],
  Drivers:    [28,  30,  32,  35,  38,  36,  40,  43,  42,  44,  47,  43],
  Fleet:      [44,  45,  46,  48,  50,  50,  52,  54,  53,  55,  56,  58],
};

const HERO_LINE: Record<MainTab, number[]> = {
  Operations: [82, 85, 83, 88, 91, 89, 92, 90, 93, 91, 94, 96],
  Drivers:    [72, 75, 78, 80, 83, 81, 86, 88, 85, 87, 90, 92],
  Fleet:      [70, 72, 74, 76, 78, 79, 80, 82, 81, 83, 84, 85],
};

const HERO_LINE_LABEL: Record<MainTab, string> = {
  Operations: "On-time rate",
  Drivers:    "Satisfaction",
  Fleet:      "Utilisation",
};

const HERO_BAR_LABEL: Record<MainTab, string> = {
  Operations: "Deliveries",
  Drivers:    "Active drivers",
  Fleet:      "Active vehicles",
};

// ── Funnel data ────────────────────────────────────────────────────────────────

type FunnelTier = { label: string; value: number; sub: string; color: string };

const FUNNEL_DATA: Record<MainTab, FunnelTier[]> = {
  Operations: [
    { label: "Orders received", value: 3400, sub: "100%",  color: "#f66211" },
    { label: "Dispatched",      value: 3180, sub: "93.5%", color: "#f0773a" },
    { label: "In transit",      value: 2847, sub: "83.7%", color: "#e28a5c" },
    { label: "Delivered",       value: 2779, sub: "81.7%", color: "#c97c52" },
  ],
  Drivers: [
    { label: "Trips assigned",  value: 2900, sub: "100%",  color: "#f66211" },
    { label: "Accepted",        value: 2780, sub: "95.9%", color: "#f0773a" },
    { label: "In progress",     value: 2847, sub: "98.2%", color: "#e28a5c" },
    { label: "Completed",       value: 2750, sub: "94.8%", color: "#c97c52" },
  ],
  Fleet: [
    { label: "Vehicles active", value: 58,  sub: "100%",  color: "#f66211" },
    { label: "Dispatched",      value: 51,  sub: "87.9%", color: "#f0773a" },
    { label: "In use",          value: 46,  sub: "79.3%", color: "#e28a5c" },
    { label: "On route",        value: 40,  sub: "69.0%", color: "#c97c52" },
  ],
};

// ── Leaderboard data ───────────────────────────────────────────────────────────

type LeaderRow = { name: string; value: number; badge: string; badgeTone: "success" | "warning" | "neutral" };

const LEADERBOARD: Record<MainTab, { title: string; valueLabel: string; rows: LeaderRow[] }> = {
  Operations: {
    title: "Top routes",
    valueLabel: "Trips",
    rows: [
      { name: "Lagos → Ibadan",     value: 312, badge: "92%", badgeTone: "success" },
      { name: "Abuja → Kaduna",     value: 278, badge: "88%", badgeTone: "success" },
      { name: "PH → Enugu",         value: 241, badge: "84%", badgeTone: "success" },
      { name: "Kano → Zaria",       value: 196, badge: "78%", badgeTone: "warning" },
      { name: "Benin → Warri",      value: 167, badge: "71%", badgeTone: "warning" },
    ],
  },
  Drivers: {
    title: "Driver leaderboard",
    valueLabel: "Trips",
    rows: [
      { name: "Ngozi Eze",     value: 94, badge: "4.9★", badgeTone: "success" },
      { name: "Emeka Okeke",   value: 87, badge: "4.8★", badgeTone: "success" },
      { name: "Segun Adebayo", value: 81, badge: "4.7★", badgeTone: "success" },
      { name: "Aisha Musa",    value: 76, badge: "4.5★", badgeTone: "warning" },
      { name: "Chidi Okoro",   value: 68, badge: "4.2★", badgeTone: "warning" },
    ],
  },
  Fleet: {
    title: "Top vehicles",
    valueLabel: "Trips",
    rows: [
      { name: "LG-TRK-001",  value: 112, badge: "94%", badgeTone: "success" },
      { name: "AB-VAN-007",  value: 98,  badge: "91%", badgeTone: "success" },
      { name: "PH-CAR-014",  value: 87,  badge: "88%", badgeTone: "success" },
      { name: "KN-TRK-003",  value: 74,  badge: "80%", badgeTone: "warning" },
      { name: "EN-SCT-022",  value: 61,  badge: "74%", badgeTone: "warning" },
    ],
  },
};

// ── Status breakdown data ──────────────────────────────────────────────────────

type StatusRow = { label: string; pct: number; color: string; count: number };

const STATUS_DATA: Record<MainTab, StatusRow[]> = {
  Operations: [
    { label: "Delivered",   pct: 68, color: "#0ab86d", count: 1936 },
    { label: "In transit",  pct: 18, color: "#f66211", count: 512  },
    { label: "Delayed",     pct: 9,  color: "#ebac5b", count: 256  },
    { label: "Cancelled",   pct: 5,  color: "#ff7875", count: 143  },
  ],
  Drivers: [
    { label: "On duty",     pct: 60, color: "#0ab86d", count: 26 },
    { label: "Off duty",    pct: 26, color: "#969696", count: 11 },
    { label: "On leave",    pct: 9,  color: "#ebac5b", count: 4  },
    { label: "Suspended",   pct: 5,  color: "#ff7875", count: 2  },
  ],
  Fleet: [
    { label: "Active",      pct: 69, color: "#0ab86d", count: 40 },
    { label: "Idle",        pct: 17, color: "#969696", count: 10 },
    { label: "In service",  pct: 10, color: "#ebac5b", count: 6  },
    { label: "Grounded",    pct: 4,  color: "#ff7875", count: 2  },
  ],
};

// ── Donut data ─────────────────────────────────────────────────────────────────

type DonutSlice = { label: string; pct: number; color: string };

const DONUT_DATA: Record<MainTab, { title: string; slices: DonutSlice[] }> = {
  Operations: {
    title: "Delivery mode",
    slices: [
      { label: "Truck",      pct: 35, color: "#f66211" },
      { label: "Car",        pct: 28, color: "#0ab86d" },
      { label: "Van",        pct: 22, color: "#ebac5b" },
      { label: "Scooter",    pct: 15, color: "#969696" },
    ],
  },
  Drivers: {
    title: "License class",
    slices: [
      { label: "Class B",    pct: 42, color: "#f66211" },
      { label: "Class C",    pct: 31, color: "#0ab86d" },
      { label: "Class D",    pct: 18, color: "#ebac5b" },
      { label: "Class E",    pct: 9,  color: "#969696" },
    ],
  },
  Fleet: {
    title: "Vehicle type",
    slices: [
      { label: "Truck",      pct: 38, color: "#f66211" },
      { label: "Van",        pct: 26, color: "#0ab86d" },
      { label: "Car",        pct: 24, color: "#ebac5b" },
      { label: "Scooter",    pct: 12, color: "#969696" },
    ],
  },
};

// ── Heatmap data ───────────────────────────────────────────────────────────────

const HEATMAP_DAYS  = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HEATMAP_HOURS = ["6am", "8am", "10am", "12pm", "2pm", "4pm", "6pm", "8pm"];

const HEATMAP_DATA: number[][] = [
  [12, 28, 45, 52, 41, 36, 24, 14],
  [10, 31, 48, 56, 44, 39, 27, 12],
  [15, 34, 50, 61, 47, 42, 30, 18],
  [11, 29, 46, 58, 43, 37, 25, 13],
  [18, 40, 54, 65, 50, 46, 35, 22],
  [ 8, 20, 32, 38, 30, 28, 22, 16],
  [ 5, 12, 18, 22, 17, 15, 11,  8],
];

// ── Date range ────────────────────────────────────────────────────────────────

const DATE_RANGES = ["This week", "This month", "Last 3 months", "This year"] as const;
type DateRange = (typeof DATE_RANGES)[number];

// ═══════════════════════════════════════════════════════════════════════════════
// Charts
// ═══════════════════════════════════════════════════════════════════════════════

function HeroChart({ tab }: { tab: MainTab }) {
  const bars = HERO_BARS[tab];
  const line = HERO_LINE[tab];

  const W = 580, H = 170;
  const PAD = { t: 10, r: 40, b: 22, l: 40 };
  const iW = W - PAD.l - PAD.r;
  const iH = H - PAD.t - PAD.b;

  const barMax  = Math.max(...bars);
  const slotW   = iW / bars.length;
  const barW    = slotW * 0.42;
  const xs      = bars.map((_, i) => PAD.l + (i + 0.5) * slotW);
  const baseY   = PAD.t + iH;

  const lineYs  = line.map(v => PAD.t + (1 - v / 100) * iH);
  const linePath = xs.map((x, i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${lineYs[i].toFixed(1)}`).join(" ");

  const leftTicks  = [0, 1, 2, 3, 4].map(i => Math.round((barMax / 4) * i));
  const rightTicks = [0, 25, 50, 75, 100];

  return (
    <div className="an-hero-chart-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" preserveAspectRatio="none" overflow="visible">
        {/* Grid */}
        {[0.25, 0.5, 0.75, 1].map(f => (
          <line key={f} x1={PAD.l} y1={PAD.t + (1 - f) * iH} x2={W - PAD.r} y2={PAD.t + (1 - f) * iH}
            stroke="var(--an-grid)" strokeWidth="1" />
        ))}

        {/* Left Y labels */}
        {leftTicks.map((v, i) => (
          <text key={v} x={PAD.l - 6} y={PAD.t + (1 - i / 4) * iH + 4} textAnchor="end" className="an-axis-label">
            {v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}
          </text>
        ))}

        {/* Right Y labels */}
        {rightTicks.map(v => (
          <text key={v} x={W - PAD.r + 6} y={PAD.t + (1 - v / 100) * iH + 4} textAnchor="start" className="an-axis-label">
            {v}%
          </text>
        ))}

        {/* Bars */}
        {bars.map((v, i) => {
          const bh = (v / barMax) * iH;
          return (
            <rect key={i} x={xs[i] - barW / 2} y={baseY - bh}
              width={barW} height={bh} rx="2"
              fill="var(--an-accent)" fillOpacity="0.65" />
          );
        })}

        {/* Line */}
        <path d={linePath} fill="none" stroke="#0ab86d" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {xs.map((x, i) => (
          <circle key={i} cx={x} cy={lineYs[i]} r="2.5" fill="#0ab86d" />
        ))}

        {/* X labels */}
        {MONTHS.map((m, i) => (
          <text key={m} x={xs[i]} y={H - 4} textAnchor="middle" className="an-axis-label">{m}</text>
        ))}
      </svg>
    </div>
  );
}

// ── Funnel ────────────────────────────────────────────────────────────────────

function FunnelChart({ data }: { data: FunnelTier[] }) {
  const W = 260, H = 130;
  const gap = 2;
  const tierH = (H - gap * (data.length - 1)) / data.length;
  const maxW  = 200;
  const cx    = W / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: "block" }}>
      {data.map((tier, i) => {
        const frac     = tier.value / data[0].value;
        const nextFrac = i < data.length - 1 ? data[i + 1].value / data[0].value : frac * 0.78;
        const thisW    = maxW * (0.35 + 0.65 * frac);
        const nextW    = maxW * (0.35 + 0.65 * nextFrac);
        const y1       = i * (tierH + gap);
        const y2       = y1 + tierH;
        const pts      = [
          `${cx - thisW / 2},${y1}`,
          `${cx + thisW / 2},${y1}`,
          `${cx + nextW  / 2},${y2}`,
          `${cx - nextW  / 2},${y2}`,
        ].join(" ");

        return (
          <g key={tier.label}>
            <polygon points={pts} fill={tier.color} opacity="0.9" rx="3" />
            <text x={cx} y={y1 + tierH / 2 + 4} textAnchor="middle" fill="rgba(255,255,255,0.95)"
              fontSize="10" fontWeight="500" fontFamily="inherit">
              {tier.value.toLocaleString()}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ── Donut ─────────────────────────────────────────────────────────────────────

function polarXY(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg - 90) * (Math.PI / 180);
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)] as [number, number];
}

function donutPath(cx: number, cy: number, ro: number, ri: number, startDeg: number, endDeg: number) {
  const o1 = polarXY(cx, cy, ro, startDeg);
  const o2 = polarXY(cx, cy, ro, endDeg);
  const i1 = polarXY(cx, cy, ri, endDeg);
  const i2 = polarXY(cx, cy, ri, startDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M${o1[0].toFixed(2)},${o1[1].toFixed(2)} A${ro},${ro} 0 ${large} 1 ${o2[0].toFixed(2)},${o2[1].toFixed(2)} L${i1[0].toFixed(2)},${i1[1].toFixed(2)} A${ri},${ri} 0 ${large} 0 ${i2[0].toFixed(2)},${i2[1].toFixed(2)} Z`;
}

function DonutChart({ slices }: { slices: DonutSlice[] }) {
  const W = 120, H = 120;
  const cx = W / 2, cy = H / 2;
  const ro = 50, ri = 32;
  let cursor = 0;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: "block" }}>
      {slices.map(s => {
        const sweep = (s.pct / 100) * 360;
        const path  = donutPath(cx, cy, ro, ri, cursor, cursor + sweep - 1);
        cursor += sweep;
        return <path key={s.label} d={path} fill={s.color} />;
      })}
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Composite cards
// ═══════════════════════════════════════════════════════════════════════════════

function HeroCard({ tab }: { tab: MainTab }) {
  const stats = HERO_STATS[tab];

  return (
    <div className="card an-hero-card">
      <div className="an-hero-header">
        <div className="an-hero-title-row">
          <h3 className="an-hero-title">
            {tab === "Operations" ? "Delivery Trend"
            : tab === "Drivers"  ? "Driver Activity"
            : "Fleet Utilisation"}
          </h3>
          <div className="an-hero-legend">
            <span className="an-legend-item">
              <span className="an-legend-dot" style={{ background: "var(--an-accent)", opacity: 0.7 }} />
              {HERO_BAR_LABEL[tab]}
            </span>
            <span className="an-legend-item">
              <span className="an-legend-dot" style={{ background: "#0ab86d" }} />
              {HERO_LINE_LABEL[tab]}
            </span>
          </div>
        </div>

        <div className="an-hero-stats">
          {stats.map(s => (
            <div key={s.label} className="an-hero-stat">
              <p className="an-hero-stat-label">{s.label}</p>
              <p className="an-hero-stat-value">{s.value}</p>
              <span className={`an-hero-stat-delta${s.positive ? " positive" : " negative"}`}>{s.delta}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="an-hero-body">
        <HeroChart tab={tab} />
      </div>
    </div>
  );
}

function PipelineCard({ tab }: { tab: MainTab }) {
  const tiers = FUNNEL_DATA[tab];
  return (
    <div className="card an-pipeline-card">
      <div className="card-header">
        <h3>
          {tab === "Operations" ? "Delivery pipeline"
          : tab === "Drivers"  ? "Trip pipeline"
          : "Fleet pipeline"}
        </h3>
      </div>
      <div className="card-body an-pipeline-body">
        <FunnelChart data={tiers} />
        <div className="an-pipeline-stats">
          {tiers.map(t => (
            <div key={t.label} className="an-pipeline-stat">
              <span className="an-pipeline-dot" style={{ background: t.color }} />
              <span className="an-pipeline-label">{t.label}</span>
              <span className="an-pipeline-val">{t.value.toLocaleString()}</span>
              <span className="an-pipeline-pct">{t.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LeaderboardCard({ tab }: { tab: MainTab }) {
  const cfg = LEADERBOARD[tab];
  return (
    <div className="card an-stack-card">
      <div className="card-header">
        <h3>{cfg.title}</h3>
        <span className="an-value-label">{cfg.valueLabel}</span>
      </div>
      <div className="card-body">
        <ol className="an-leaderboard">
          {cfg.rows.map((row, i) => (
            <li key={row.name} className="an-leader-row">
              <span className="an-leader-rank">{i + 1}</span>
              <span className="an-leader-name">{row.name}</span>
              <span className="an-leader-count">{row.value}</span>
              <span className={`badge badge-${row.badgeTone}`}>{row.badge}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function StatusCard({ tab }: { tab: MainTab }) {
  const rows = STATUS_DATA[tab];
  return (
    <div className="card an-stack-card">
      <div className="card-header">
        <h3>Status breakdown</h3>
      </div>
      <div className="card-body">
        <ul className="an-status-list">
          {rows.map(r => (
            <li key={r.label} className="an-status-row">
              <div className="an-status-meta">
                <span className="an-status-dot" style={{ background: r.color }} />
                <span className="an-status-label">{r.label}</span>
                <span className="an-status-count">{r.count.toLocaleString()}</span>
                <span className="an-status-pct">{r.pct}%</span>
              </div>
              <div className="an-bar-track">
                <div className="an-bar-fill" style={{ width: `${r.pct}%`, background: r.color }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function HeatmapCard() {
  const flat = HEATMAP_DATA.flat();
  const maxV = Math.max(...flat);

  return (
    <div className="card an-stack-card">
      <div className="card-header"><h3>Peak delivery hours</h3></div>
      <div className="card-body">
        <div className="an-heatmap-grid" style={{ "--cols": HEATMAP_HOURS.length } as React.CSSProperties}>
          <div className="an-heatmap-corner" />
          {HEATMAP_HOURS.map(h => <div key={h} className="an-heatmap-hlabel">{h}</div>)}
          {HEATMAP_DAYS.map((day, di) => (
            <React.Fragment key={day}>
              <div className="an-heatmap-dlabel">{day}</div>
              {HEATMAP_HOURS.map((_, hi) => {
                const v = HEATMAP_DATA[di][hi];
                return (
                  <div
                    key={hi}
                    className="an-heatmap-cell"
                    style={{ "--intensity": v / maxV } as React.CSSProperties}
                    title={`${day} ${HEATMAP_HOURS[hi]}: ${v} deliveries`}
                  />
                );
              })}
            </React.Fragment>
          ))}
        </div>
        <div className="an-heatmap-legend">
          <span className="an-heatmap-legend-label">Low</span>
          <div className="an-heatmap-legend-bar" />
          <span className="an-heatmap-legend-label">High</span>
        </div>
      </div>
    </div>
  );
}

function DonutCard({ tab }: { tab: MainTab }) {
  const cfg = DONUT_DATA[tab];
  return (
    <div className="card an-stack-card">
      <div className="card-header"><h3>{cfg.title}</h3></div>
      <div className="card-body an-donut-body">
        <div className="an-donut-chart">
          <DonutChart slices={cfg.slices} />
        </div>
        <ul className="an-donut-legend">
          {cfg.slices.map(s => (
            <li key={s.label} className="an-donut-legend-row">
              <span className="an-donut-dot" style={{ background: s.color }} />
              <span className="an-donut-label">{s.label}</span>
              <span className="an-donut-pct">{s.pct}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ── Date range picker ─────────────────────────────────────────────────────────

function DateRangePicker({ value, onChange }: { value: DateRange; onChange: (v: DateRange) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <div className="an-daterange" ref={ref}>
      <button type="button" className={`an-daterange-trigger${open ? " open" : ""}`} onClick={() => setOpen(o => !o)}>
        <AppIcon name="calendarEventLine" size={14} className="an-daterange-icon" />
        <span>{value}</span>
        <AppIcon name="arrowDownSLine" size={14} className="an-daterange-chevron" />
      </button>
      {open && (
        <div className="an-daterange-panel">
          {DATE_RANGES.map(r => (
            <button key={r} type="button"
              className={`an-daterange-option${value === r ? " selected" : ""}`}
              onClick={() => { onChange(r); setOpen(false); }}
            >{r}</button>
          ))}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Screen
// ═══════════════════════════════════════════════════════════════════════════════

export function AnalyticsScreen() {
  const [tab,       setTab]       = useState<MainTab>("Operations");
  const [dateRange, setDateRange] = useState<DateRange>("This month");

  return (
    <div className="an-screen screen-enter">

      {/* Header */}
      <div className="an-header">
        <div className="an-pill-tabs" role="tablist">
          {MAIN_TABS.map(t => (
            <button key={t} type="button" role="tab" aria-selected={tab === t}
              className={`an-pill-tab${tab === t ? " active" : ""}`}
              onClick={() => setTab(t)}
            >
              <img src={TAB_ICONS[t]} alt="" className="an-pill-tab-icon" />
              {t}
            </button>
          ))}
        </div>
        <DateRangePicker value={dateRange} onChange={setDateRange} />
      </div>

      {/* Hero chart card */}
      <HeroCard tab={tab} />

      {/* 3-column bottom grid */}
      <div className="an-bottom-grid">
        <div className="an-col-left">
          <PipelineCard tab={tab} />
        </div>
        <div className="an-col-mid">
          <LeaderboardCard tab={tab} />
          <StatusCard tab={tab} />
        </div>
        <div className="an-col-right">
          <HeatmapCard />
          <DonutCard tab={tab} />
        </div>
      </div>

    </div>
  );
}
