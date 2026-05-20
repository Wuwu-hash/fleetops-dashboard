import { useEffect, useRef, useState, useCallback } from "react";
import closeIcon from "../../assets/icons/close-regular.svg";
import { icons } from "../lib/icons";
import { Spinner } from "./Spinner";
import { generateReviewCards } from "../lib/reviewData";
import type { ReviewCard, BulkUploadMode } from "../lib/reviewData";

type Props = {
  mode: BulkUploadMode;
  initialCards: ReviewCard[];
  preservedCount: number;
  onBack:  () => void;
  onClose: () => void;
  onSaved: (count: number) => void;
};

const CLOSE_DURATION = 150;
const FOCUSABLE = 'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const COPY = {
  vehicle:  { title: "Review extracted vehicles",  subtitle: "Check the details below and edit anything that needs correction", save: "Save all" },
  shipment: { title: "Review extracted shipments", subtitle: "Check the details below and edit anything that needs correction", save: "Create shipments" },
};

const VEHICLE_REQUIRED  = ["vehicleId", "vehicleType", "plateNumber", "capacity"] as const;
const SHIPMENT_REQUIRED = ["refId", "cargoType", "origin", "destination", "pickupDate", "weight"] as const;

const VEHICLE_TYPES  = ["Truck", "Van", "Car", "Scooter", "Bike"];
const CARGO_TYPES    = ["Electronics", "Perishables", "Machinery", "Textiles", "General Cargo", "Chemicals", "Pharmaceuticals"];
const CITIES         = ["Lagos", "Abuja", "Kano", "Port Harcourt", "Ibadan", "Benin City", "Enugu", "Kaduna"];

function PdfIcon()   { return <img src={icons.pdfFilled}  alt="" aria-hidden="true" width={16} height={16} />; }
function ImageIcon() { return <img src={icons.pic2Filled} alt="" aria-hidden="true" width={16} height={16} />; }

// ── Field helpers ────────────────────────────────────────────

function isLowConf(card: ReviewCard, field: string, edited: Set<string>) {
  return card.lowConfidenceFields.includes(field) && !edited.has(field);
}

function inputCls(base: string, error: boolean, lowConf: boolean) {
  let cls = base;
  if (error)   cls += " ns-input--error";
  if (lowConf) cls += " ns-input--low-confidence";
  return cls;
}

// ── Vehicle card ─────────────────────────────────────────────

type CardBodyProps = {
  card:    ReviewCard;
  vals:    Record<string, string>;
  errors:  Set<string>;
  edited:  Set<string>;
  onChange: (field: string, value: string) => void;
};

function VehicleCardBody({ card, vals, errors, edited, onChange }: CardBodyProps) {
  const f = (name: string) => ({
    value:    vals[name] ?? "",
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => onChange(name, e.target.value),
    className: inputCls("ns-input", errors.has(name), isLowConf(card, name, edited)),
  });

  return (
    <div className="bu-doc-fields">
      {/* Row 1 */}
      <div className="ns-field">
        <label className="ns-label">Vehicle ID <span className="ns-req-star">*</span></label>
        <input type="text" {...f("vehicleId")} />
      </div>
      <div className="ns-field">
        <label className="ns-label">Vehicle type <span className="ns-req-star">*</span></label>
        <div className="ns-select-wrap">
          <select {...f("vehicleType")} required>
            <option value="">Select type</option>
            {VEHICLE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <span className="ns-chevron" aria-hidden="true">
            <img src={icons.arrowDownSLine} alt="" width={14} height={14} />
          </span>
        </div>
      </div>

      {/* Row 2 */}
      <div className="ns-field">
        <label className="ns-label">Plate number <span className="ns-req-star">*</span></label>
        <input type="text" placeholder="e.g. LA-1234-AB" {...f("plateNumber")} />
      </div>
      <div className="ns-field">
        <label className="ns-label">Make & model</label>
        <input type="text" placeholder="e.g. Mercedes Actros" {...f("makeModel")} />
      </div>

      {/* Row 3 */}
      <div className="ns-field">
        <label className="ns-label">Year</label>
        <input type="text" placeholder="e.g. 2021" {...f("year")} />
      </div>
      <div className="ns-field">
        <label className="ns-label">Capacity (kg) <span className="ns-req-star">*</span></label>
        <input type="number" placeholder="e.g. 12000" {...f("capacity")} />
      </div>
    </div>
  );
}

function ShipmentCardBody({ card, vals, errors, edited, onChange }: CardBodyProps) {
  const f = (name: string, tag?: "select" | "textarea") => {
    const cls = inputCls(tag === "textarea" ? "ns-textarea" : "ns-input", errors.has(name), isLowConf(card, name, edited));
    return {
      value:    vals[name] ?? "",
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => onChange(name, e.target.value),
      className: cls,
    };
  };

  return (
    <div className="bu-doc-fields">
      {/* Row 1 */}
      <div className="ns-field">
        <label className="ns-label">Reference ID <span className="ns-req-star">*</span></label>
        <input type="text" {...f("refId")} />
      </div>
      <div className="ns-field">
        <label className="ns-label">Cargo type <span className="ns-req-star">*</span></label>
        <div className="ns-select-wrap">
          <select {...f("cargoType", "select")} required>
            <option value="">Select type</option>
            {CARGO_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <span className="ns-chevron" aria-hidden="true">
            <img src={icons.arrowDownSLine} alt="" width={14} height={14} />
          </span>
        </div>
      </div>

      {/* Row 2 */}
      <div className="ns-field">
        <label className="ns-label">Origin <span className="ns-req-star">*</span></label>
        <div className="ns-select-wrap">
          <select {...f("origin", "select")} required>
            <option value="">Select city</option>
            {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <span className="ns-chevron" aria-hidden="true">
            <img src={icons.arrowDownSLine} alt="" width={14} height={14} />
          </span>
        </div>
      </div>
      <div className="ns-field">
        <label className="ns-label">Destination <span className="ns-req-star">*</span></label>
        <div className="ns-select-wrap">
          <select {...f("destination", "select")} required>
            <option value="">Select city</option>
            {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <span className="ns-chevron" aria-hidden="true">
            <img src={icons.arrowDownSLine} alt="" width={14} height={14} />
          </span>
        </div>
      </div>

      {/* Row 3 */}
      <div className="ns-field">
        <label className="ns-label">Pickup date <span className="ns-req-star">*</span></label>
        <input type="date" {...f("pickupDate")} />
      </div>
      <div className="ns-field">
        <label className="ns-label">Weight (kg) <span className="ns-req-star">*</span></label>
        <input type="number" placeholder="e.g. 450" {...f("weight")} />
      </div>

      {/* Row 4 — full width */}
      <div className="ns-field ns-field--full">
        <label className="ns-label">Assigned driver</label>
        <input type="text" placeholder="Driver name" {...f("assignDriver")} />
      </div>

      {/* Row 5 — full width */}
      <div className="ns-field ns-field--full">
        <label className="ns-label">Notes</label>
        <textarea rows={2} placeholder="Optional notes…" {...f("notes", "textarea")} />
      </div>
    </div>
  );
}

// ── Main component ───────────────────────────────────────────

export function BulkReviewModal({ mode, initialCards, preservedCount, onBack, onClose, onSaved }: Props) {
  const dialogRef   = useRef<HTMLDivElement>(null);
  const fileRef     = useRef<HTMLInputElement>(null);
  const [closing,    setClosing]    = useState(false);
  const [cards,      setCards]      = useState<ReviewCard[]>(initialCards);
  const fileCount = new Set(cards.map(c => c.fileName)).size;
  const [fieldVals,  setFieldVals]  = useState<Record<string, Record<string, string>>>(() =>
    Object.fromEntries(initialCards.map(c => [c.id, { ...c.fields }]))
  );
  const [editedFlds, setEditedFlds] = useState<Record<string, Set<string>>>(() =>
    Object.fromEntries(initialCards.map(c => [c.id, new Set<string>()]))
  );
  const [fieldErrs,  setFieldErrs]  = useState<Record<string, Set<string>>>(() =>
    Object.fromEntries(initialCards.map(c => [c.id, new Set<string>()]))
  );
  const [submitting, setSubmitting] = useState(false);

  const copy = COPY[mode];
  const required = mode === "vehicle" ? VEHICLE_REQUIRED : SHIPMENT_REQUIRED;

  const dismiss = useCallback(() => {
    if (closing) return;
    setClosing(true);
    setTimeout(onClose, CLOSE_DURATION);
  }, [closing, onClose]);

  const handleBack = useCallback(() => {
    if (closing) return;
    setClosing(true);
    setTimeout(onBack, CLOSE_DURATION);
  }, [closing, onBack]);

  // Keyboard trap
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const getFocusable = () => Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
    getFocusable()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { handleBack(); return; }
      if (e.key === "Tab") {
        const els   = getFocusable();
        const first = els[0];
        const last  = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [handleBack]);

  const handleBackdrop = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) dismiss();
  };

  const updateField = useCallback((cardId: string, field: string, value: string) => {
    setFieldVals(prev => ({ ...prev, [cardId]: { ...prev[cardId], [field]: value } }));
    setEditedFlds(prev => {
      const s = new Set(prev[cardId]); s.add(field);
      return { ...prev, [cardId]: s };
    });
    setFieldErrs(prev => {
      const s = new Set(prev[cardId]); s.delete(field);
      return { ...prev, [cardId]: s };
    });
  }, []);

  const removeCard = useCallback((cardId: string) => {
    setCards(prev => prev.filter(c => c.id !== cardId));
    setFieldVals(prev => { const n = { ...prev }; delete n[cardId]; return n; });
    setEditedFlds(prev => { const n = { ...prev }; delete n[cardId]; return n; });
    setFieldErrs(prev => { const n = { ...prev }; delete n[cardId]; return n; });
  }, []);

  const addMoreFiles = useCallback((incoming: FileList | null) => {
    if (!incoming || incoming.length === 0) return;
    const now = Date.now();
    const newFiles = Array.from(incoming).map((f, i) => ({
      id:       `${f.name}-${now}-${i}`,
      name:     f.name,
      fileType: (f.type === "application/pdf" || f.name.endsWith(".pdf") ? "pdf"
                : f.type.startsWith("image/") ? "image" : "other") as "pdf" | "image" | "other",
    }));
    const newCards = generateReviewCards(newFiles, mode, preservedCount + cards.length);
    setCards(prev => [...prev, ...newCards]);
    setFieldVals(prev => ({
      ...prev,
      ...Object.fromEntries(newCards.map(c => [c.id, { ...c.fields }])),
    }));
    setEditedFlds(prev => ({
      ...prev,
      ...Object.fromEntries(newCards.map(c => [c.id, new Set<string>()])),
    }));
    setFieldErrs(prev => ({
      ...prev,
      ...Object.fromEntries(newCards.map(c => [c.id, new Set<string>()])),
    }));
  }, [mode, cards.length, preservedCount]);

  const handleSave = () => {
    // Validate all required fields
    const newErrs: Record<string, Set<string>> = {};
    let firstErrorId: string | null = null;

    for (const card of cards) {
      const errs = new Set<string>();
      for (const field of required) {
        if (!fieldVals[card.id]?.[field]?.trim()) {
          errs.add(field);
          if (!firstErrorId) firstErrorId = card.id;
        }
      }
      newErrs[card.id] = errs;
    }

    setFieldErrs(newErrs);

    if (firstErrorId) {
      // Scroll to first card with error
      document.getElementById(`bu-card-${firstErrorId}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      onSaved(cards.length);
    }, 1500);
  };

  const isDisabled = submitting || cards.length === 0 ||
    cards.some(c => required.some(f => !fieldVals[c.id]?.[f]?.trim()));

  return (
    <div
      className={`modal-backdrop bu-backdrop${closing ? " closing" : ""}`}
      onClick={handleBackdrop}
    >
      <div
        ref={dialogRef}
        className="modal-dialog bu-dialog bu-review-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bu-review-title"
      >
        {/* ── Header ─────────────────────────────────────────── */}
        <div className="bu-header">
          <div className="bu-header-row1">
            <button className="modal-close-btn bu-back-btn" type="button" aria-label="Go back" onClick={handleBack}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M10 12.5L5.5 8L10 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="modal-close-btn" type="button" aria-label="Close" onClick={dismiss}>
              <img src={closeIcon} alt="" aria-hidden="true" width={16} height={16} />
            </button>
          </div>
          <div className="bu-header-row2">
            <h2 id="bu-review-title" className="modal-title">{copy.title}</h2>
            <p className="modal-subtitle">{copy.subtitle}</p>
          </div>
        </div>

        {/* ── Body ───────────────────────────────────────────── */}
        <div className="bu-body bu-body--review">
          {/* Topbar: count + add more */}
          <div className="bu-review-topbar">
            <span className="bu-review-count">
              {fileCount} document{fileCount !== 1 ? "s" : ""} · {cards.length} {mode === "vehicle" ? "vehicle" : "shipment"}{cards.length !== 1 ? "s" : ""} extracted
            </span>
            <button
              type="button"
              className="bu-review-addmore"
              onClick={() => fileRef.current?.click()}
            >
              + Add more
            </button>
            <input
              ref={fileRef}
              type="file"
              multiple
              accept={mode === "vehicle" ? ".pdf,.png,.jpg,.jpeg" : ".csv,.xlsx,.pdf,.png,.jpg,.jpeg"}
              style={{ display: "none" }}
              onChange={e => { addMoreFiles(e.target.files); e.target.value = ""; }}
            />
          </div>

          {/* Document cards */}
          <div className="bu-doc-cards">
            {cards.map(card => (
              <div key={card.id} id={`bu-card-${card.id}`} className="bu-doc-card">
                {/* Card header */}
                <div className="bu-doc-card-header">
                  <div className="bu-doc-file-icon">
                    {card.fileType === "pdf" ? <PdfIcon /> : <ImageIcon />}
                  </div>
                  <div className="bu-doc-info">
                    <p className="bu-doc-filename">{card.fileName}</p>
                    <p className="bu-doc-subtitle">
                      {card.subtitle ?? (card.status === "ready" ? "All fields extracted" : "Some fields need review")}
                    </p>
                  </div>
                  <span className={`bu-status-pill bu-status-pill--${card.status}`}>
                    {card.status === "ready" ? "Ready" : "Needs review"}
                  </span>
                  <button
                    type="button"
                    className="bu-doc-remove"
                    aria-label={`Remove ${card.fileName}`}
                    onClick={() => removeCard(card.id)}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M1.5 1.5L10.5 10.5M10.5 1.5L1.5 10.5" stroke="rgba(0,0,0,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </button>
                </div>

                {/* Form fields */}
                {card.unreadable ? (
                  <div className="bu-doc-unreadable">
                    Unable to extract shipments from this file. The file may be corrupted or in an unsupported format. Please check the file and try again, or create shipments manually.
                  </div>
                ) : mode === "vehicle" ? (
                  <VehicleCardBody
                    card={card}
                    vals={fieldVals[card.id] ?? {}}
                    errors={fieldErrs[card.id] ?? new Set()}
                    edited={editedFlds[card.id] ?? new Set()}
                    onChange={(field, value) => updateField(card.id, field, value)}
                  />
                ) : (
                  <ShipmentCardBody
                    card={card}
                    vals={fieldVals[card.id] ?? {}}
                    errors={fieldErrs[card.id] ?? new Set()}
                    edited={editedFlds[card.id] ?? new Set()}
                    onChange={(field, value) => updateField(card.id, field, value)}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Footer ─────────────────────────────────────────── */}
        <div className="ns-footer">
          <button type="button" className="ns-btn ns-btn--cancel" onClick={handleBack}>
            Cancel
          </button>
          <button
            type="button"
            className={`ns-btn ns-btn--create${isDisabled ? " ns-btn--disabled" : ""}`}
            onClick={handleSave}
            disabled={isDisabled}
          >
            {submitting ? (
              <>{mode === "vehicle" ? "Saving…" : "Creating…"}<Spinner size={14} /></>
            ) : (
              copy.save
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
