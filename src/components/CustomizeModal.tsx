import { useEffect, useRef, useState, useCallback } from "react";
import closeIcon from "../../assets/icons/close-regular.svg";

// ── Data ─────────────────────────────────────────────────────────────────

type ItemId = string;

interface KpiItem  { id: ItemId; label: string; slotLabel: string }
interface CardItem { id: ItemId; label: string; slotLabel: string }

const ALL_KPIS: KpiItem[] = [
  { id: "active-vehicles",   label: "Active vehicles",       slotLabel: "KPI 1" },
  { id: "deliveries-today",  label: "Deliveries today",      slotLabel: "KPI 2" },
  { id: "on-time-rate",      label: "On-time rate",          slotLabel: "KPI 3" },
  { id: "exceptions",        label: "Exceptions",            slotLabel: "KPI 4" },
  { id: "fleet-efficiency",  label: "Fleet efficiency",      slotLabel: "KPI 5" },
  { id: "avg-delivery-time", label: "Average delivery time", slotLabel: "KPI 6" },
];

const ALL_CARDS: CardItem[] = [
  { id: "schedule",       label: "Today's schedule",     slotLabel: "Card 1" },
  { id: "active-drivers", label: "Active drivers",       slotLabel: "Card 2" },
  { id: "maintenance",    label: "Upcoming maintenance", slotLabel: "Card 3" },
  { id: "order-status",   label: "Order status",         slotLabel: "Card 4" },
];

const DEFAULT_KPI_SLOTS:  (ItemId | null)[] = ["active-vehicles", "deliveries-today", "on-time-rate", "exceptions"];
const DEFAULT_CARD_SLOTS: (ItemId | null)[] = ["schedule", "active-drivers", "maintenance"];

// ── Drag types ────────────────────────────────────────────────────────────

type DragSource =
  | { kind: "kpi-slot";  index: number; id: ItemId }
  | { kind: "card-slot"; index: number; id: ItemId }
  | { kind: "kpi-panel"; id: ItemId }
  | { kind: "card-panel"; id: ItemId };

type DropTarget =
  | { kind: "kpi-slot";  index: number }
  | { kind: "card-slot"; index: number }
  | { kind: "kpi-panel" }
  | { kind: "card-panel" };

function dropKey(t: DropTarget): string {
  if (t.kind === "kpi-slot")  return `kpi-slot-${t.index}`;
  if (t.kind === "card-slot") return `card-slot-${t.index}`;
  return t.kind;
}

// ── Icons ─────────────────────────────────────────────────────────────────

function DragHandle({ locked = false }: { locked?: boolean }) {
  const fill = locked ? "rgba(0,0,0,0.2)" : "rgba(0,0,0,0.35)";
  return (
    <svg
      width="16" height="16" viewBox="0 0 16 16" fill="none"
      aria-hidden="true" className="cust-drag-handle"
    >
      {[4, 8, 12].map(y => [5, 11].map(x => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={1.25} fill={fill} />
      )))}
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <rect x="2.5" y="6" width="9" height="6.5" rx="1.5" fill="rgba(0,0,0,0.35)" />
      <path d="M4.5 6V4.5a2.5 2.5 0 0 1 5 0V6"
        stroke="rgba(0,0,0,0.35)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  );
}

// ── Component ─────────────────────────────────────────────────────────────

const CLOSE_DURATION = 150;

type Props = {
  onClose:  () => void;
  onSaved:  () => void;
};

export function CustomizeModal({ onClose, onSaved }: Props) {
  const [closing, setClosing] = useState(false);
  const [kpiSlots,  setKpiSlots]  = useState<(ItemId | null)[]>([...DEFAULT_KPI_SLOTS]);
  const [cardSlots, setCardSlots] = useState<(ItemId | null)[]>([...DEFAULT_CARD_SLOTS]);
  const [resetConfirm, setResetConfirm] = useState(false);
  const [dragOverKey,  setDragOverKey]  = useState<string | null>(null);

  const dragRef = useRef<DragSource | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openKpiSlots  = useRef([...DEFAULT_KPI_SLOTS]);
  const openCardSlots = useRef([...DEFAULT_CARD_SLOTS]);

  const hasChanges =
    JSON.stringify(kpiSlots)  !== JSON.stringify(openKpiSlots.current) ||
    JSON.stringify(cardSlots) !== JSON.stringify(openCardSlots.current);

  const availableKpis  = ALL_KPIS.filter(k => !kpiSlots.includes(k.id));
  const availableCards = ALL_CARDS.filter(c => !cardSlots.includes(c.id));

  const dismiss = useCallback(() => {
    if (closing) return;
    setClosing(true);
    setTimeout(onClose, CLOSE_DURATION);
  }, [closing, onClose]);

  const handleCancel = useCallback(() => {
    setKpiSlots([...openKpiSlots.current]);
    setCardSlots([...openCardSlots.current]);
    dismiss();
  }, [dismiss]);

  const handleSave = () => {
    openKpiSlots.current  = [...kpiSlots];
    openCardSlots.current = [...cardSlots];
    onSaved();
  };

  const doReset = () => {
    setKpiSlots([...DEFAULT_KPI_SLOTS]);
    setCardSlots([...DEFAULT_CARD_SLOTS]);
    setResetConfirm(false);
  };

  const handleResetClick = () => {
    if (hasChanges) { setResetConfirm(true); } else { doReset(); }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") handleCancel(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [handleCancel]);

  // ── Drag helpers ───────────────────────────────────────

  const isCompatible = (src: DragSource, target: DropTarget) => {
    const isKpi  = src.kind === "kpi-slot"  || src.kind === "kpi-panel";
    const isCard = src.kind === "card-slot" || src.kind === "card-panel";
    if (isKpi)  return target.kind === "kpi-slot"  || target.kind === "kpi-panel";
    if (isCard) return target.kind === "card-slot" || target.kind === "card-panel";
    return false;
  };

  const onDragStart = (src: DragSource) => (e: React.DragEvent) => {
    dragRef.current = src;
    e.dataTransfer.effectAllowed = "move";
    (e.currentTarget as HTMLElement).style.opacity = "0.45";
  };

  const onDragEnd = (e: React.DragEvent) => {
    dragRef.current = null;
    setDragOverKey(null);
    (e.currentTarget as HTMLElement).style.opacity = "";
  };

  const onDragOver = (target: DropTarget) => (e: React.DragEvent) => {
    const src = dragRef.current;
    if (!src || !isCompatible(src, target)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverKey(dropKey(target));
  };

  const onDragLeave = () => setDragOverKey(null);

  const onDrop = (target: DropTarget) => (e: React.DragEvent) => {
    e.preventDefault();
    setDragOverKey(null);
    const src = dragRef.current;
    if (!src || !isCompatible(src, target)) return;
    dragRef.current = null;

    // ── KPI operations ──────────────────────────────────
    if ((src.kind === "kpi-slot" || src.kind === "kpi-panel") &&
        (target.kind === "kpi-slot" || target.kind === "kpi-panel")) {
      const slots = [...kpiSlots];
      if (src.kind === "kpi-slot" && target.kind === "kpi-slot") {
        [slots[src.index], slots[target.index]] = [slots[target.index], slots[src.index]];
      } else if (src.kind === "kpi-panel" && target.kind === "kpi-slot") {
        slots[target.index] = src.id;
      } else if (src.kind === "kpi-slot" && target.kind === "kpi-panel") {
        const firstAvail = ALL_KPIS.find(k => !slots.includes(k.id) && k.id !== src.id);
        slots[src.index] = firstAvail?.id ?? null;
      }
      setKpiSlots(slots);
    }

    // ── Card operations ─────────────────────────────────
    if ((src.kind === "card-slot" || src.kind === "card-panel") &&
        (target.kind === "card-slot" || target.kind === "card-panel")) {
      const slots = [...cardSlots];
      if (src.kind === "card-slot" && target.kind === "card-slot") {
        [slots[src.index], slots[target.index]] = [slots[target.index], slots[src.index]];
      } else if (src.kind === "card-panel" && target.kind === "card-slot") {
        slots[target.index] = src.id;
      } else if (src.kind === "card-slot" && target.kind === "card-panel") {
        const firstAvail = ALL_CARDS.find(c => !slots.includes(c.id) && c.id !== src.id);
        slots[src.index] = firstAvail?.id ?? null;
      }
      setCardSlots(slots);
    }
  };

  // Panel-level drag handlers (routes to correct sub-handler)
  const onPanelDragOver = (e: React.DragEvent) => {
    const src = dragRef.current;
    if (!src) return;
    const target: DropTarget = (src.kind === "kpi-slot" || src.kind === "kpi-panel")
      ? { kind: "kpi-panel" } : { kind: "card-panel" };
    onDragOver(target)(e);
  };
  const onPanelDrop = (e: React.DragEvent) => {
    const src = dragRef.current;
    if (!src) return;
    const target: DropTarget = (src.kind === "kpi-slot" || src.kind === "kpi-panel")
      ? { kind: "kpi-panel" } : { kind: "card-panel" };
    onDrop(target)(e);
  };

  const isOver = (t: DropTarget) => dragOverKey === dropKey(t);

  // ── Renderers ─────────────────────────────────────────

  const renderKpiSlot = (id: ItemId | null, index: number) => {
    const item = ALL_KPIS.find(k => k.id === id);
    const over = isOver({ kind: "kpi-slot", index });
    return (
      <div
        key={index}
        className={`cust-slot${over ? " cust-slot--over" : ""}${!id ? " cust-slot--empty" : ""}`}
        draggable={!!id}
        onDragStart={id ? onDragStart({ kind: "kpi-slot", index, id }) : undefined}
        onDragEnd={onDragEnd}
        onDragOver={onDragOver({ kind: "kpi-slot", index })}
        onDragLeave={onDragLeave}
        onDrop={onDrop({ kind: "kpi-slot", index })}
      >
        {id ? (
          <>
            <span className="cust-slot-label">KPI {index + 1}</span>
            <DragHandle />
            <span className="cust-slot-title">{item?.label}</span>
          </>
        ) : (
          <span className="cust-slot-placeholder">Empty slot — drag an item here</span>
        )}
      </div>
    );
  };

  const renderCardSlot = (id: ItemId | null, index: number) => {
    const item = ALL_CARDS.find(c => c.id === id);
    const over = isOver({ kind: "card-slot", index });
    return (
      <div
        key={index}
        className={`cust-slot${over ? " cust-slot--over" : ""}${!id ? " cust-slot--empty" : ""}`}
        draggable={!!id}
        onDragStart={id ? onDragStart({ kind: "card-slot", index, id }) : undefined}
        onDragEnd={onDragEnd}
        onDragOver={onDragOver({ kind: "card-slot", index })}
        onDragLeave={onDragLeave}
        onDrop={onDrop({ kind: "card-slot", index })}
      >
        {id ? (
          <>
            <span className="cust-slot-label">Card {index + 1}</span>
            <DragHandle />
            <span className="cust-slot-title">{item?.label}</span>
          </>
        ) : (
          <span className="cust-slot-placeholder">Empty slot — drag an item here</span>
        )}
      </div>
    );
  };

  const renderPanelItem = (item: KpiItem | CardItem, type: "kpi" | "card") => {
    const src: DragSource = type === "kpi"
      ? { kind: "kpi-panel",  id: item.id }
      : { kind: "card-panel", id: item.id };
    return (
      <div
        key={item.id}
        className="cust-slot cust-slot--panel"
        draggable
        onDragStart={onDragStart(src)}
        onDragEnd={onDragEnd}
      >
        <span className="cust-slot-label">{item.slotLabel}</span>
        <DragHandle />
        <span className="cust-slot-title">{item.label}</span>
      </div>
    );
  };

  const panelOver = dragOverKey === "kpi-panel" || dragOverKey === "card-panel";

  // ── Render ────────────────────────────────────────────

  return (
    <div
      className={`modal-backdrop${closing ? " closing" : ""}`}
      onClick={e => { if (e.target === e.currentTarget) handleCancel(); }}
    >
      <div
        ref={dialogRef}
        className="cust-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cust-title"
      >
        {/* ── Header ─────────────────────────────────────────── */}
        <div className="cust-header">
          <div className="modal-header-text">
            <h2 id="cust-title" className="modal-title">Customise overview</h2>
            <p className="modal-subtitle">Pick what shows in each slot of your dashboard</p>
          </div>
          <button className="modal-close-btn" type="button" aria-label="Close" onClick={handleCancel}>
            <img src={closeIcon} alt="" aria-hidden="true" width={16} height={16} />
          </button>
        </div>

        {/* ── Hint ───────────────────────────────────────────── */}
        <p className="cust-hint">
          Drag KPIs and cards from the panel onto a slot to swap them
        </p>

        {/* ── Body ───────────────────────────────────────────── */}
        <div className="cust-body">

          {/* Left column */}
          <div className="cust-col-left">
            <p className="cust-col-label">Current dashboard view</p>
            <div className="cust-preview">

              {/* KPI section */}
              <div className="cust-section-header">
                <span className="cust-section-tag">KPI</span>
                {resetConfirm ? (
                  <span className="cust-reset-confirm">
                    Reset everything?{" "}
                    <button type="button" className="cust-reset-yes" onClick={doReset}>Yes, reset</button>
                    {" · "}
                    <button type="button" className="cust-reset-no" onClick={() => setResetConfirm(false)}>Cancel</button>
                  </span>
                ) : (
                  <button type="button" className="cust-reset-btn" onClick={handleResetClick}>
                    Reset to default
                  </button>
                )}
              </div>
              <div className="cust-kpi-row">
                {kpiSlots.map((id, i) => renderKpiSlot(id, i))}
              </div>

              <div className="cust-section-divider" />

              {/* Cards section */}
              <p className="cust-section-tag" style={{ marginBottom: 12 }}>Cards</p>
              <div className="cust-cards-layout">
                <div className="cust-cards-left">
                  {cardSlots.map((id, i) => renderCardSlot(id, i))}
                </div>
                <div className="cust-cards-right">
                  {(["Map", "Orders"] as const).map(label => (
                    <div key={label} className="cust-locked-slot">
                      <div className="cust-locked-meta">
                        <LockIcon />
                        <span className="cust-locked-label">Locked</span>
                      </div>
                      <DragHandle locked />
                      <span className="cust-slot-title cust-slot-title--muted">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right column — available items */}
          <div className="cust-col-right">
            <p className="cust-col-label">Available items</p>
            <div
              className={`cust-panel${panelOver ? " cust-panel--over" : ""}`}
              onDragOver={onPanelDragOver}
              onDragLeave={onDragLeave}
              onDrop={onPanelDrop}
            >
              {availableKpis.length === 0 && availableCards.length === 0 ? (
                <p className="cust-panel-empty">
                  All items in use. Drag one back here to free it up.
                </p>
              ) : (
                <>
                  {availableKpis.length > 0 && (
                    <div className="cust-panel-group">
                      <p className="cust-section-tag cust-section-tag--gap">KPI</p>
                      <div className="cust-panel-list">
                        {availableKpis.map(item => renderPanelItem(item, "kpi"))}
                      </div>
                    </div>
                  )}
                  {availableCards.length > 0 && (
                    <div className={`cust-panel-group${availableKpis.length > 0 ? " cust-panel-group--sep" : ""}`}>
                      <p className="cust-section-tag cust-section-tag--gap">Cards</p>
                      <div className="cust-panel-list">
                        {availableCards.map(item => renderPanelItem(item, "card"))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* ── Footer ─────────────────────────────────────────── */}
        <div className="cust-footer">
          <button type="button" className="cust-btn cust-btn--cancel" onClick={handleCancel}>
            Cancel
          </button>
          <button type="button" className="cust-btn cust-btn--save" onClick={handleSave}>
            {hasChanges && <span className="cust-unsaved-dot" aria-hidden="true" />}
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}
