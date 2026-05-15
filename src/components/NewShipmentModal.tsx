import { useEffect, useRef, useState, useCallback } from "react";
import closeIcon from "../../assets/icons/close-regular.svg";
import { icons } from "../lib/icons";
import { DateSelect } from "./DateSelect";
import { Spinner } from "./Spinner";

type Props = {
  onClose: () => void;
  onCreated: () => void;
  onBulkUpload: () => void;
};

const REF_ID = "NDI - O93";
const CLOSE_DURATION = 150;
const FOCUSABLE =
  'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const REQUIRED = ["cargoType", "origin", "destination", "pickupDate", "weight", "assignDriver"] as const;
type RequiredField = (typeof REQUIRED)[number];

type FormState = {
  refId: string;
  cargoType: string;
  origin: string;
  destination: string;
  pickupDate: string;
  weight: string;
  assignDriver: string;
  notes: string;
};

const EMPTY: FormState = {
  refId: REF_ID,
  cargoType: "",
  origin: "",
  destination: "",
  pickupDate: "",
  weight: "",
  assignDriver: "",
  notes: "",
};

export function NewShipmentModal({ onClose, onCreated, onBulkUpload }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [closing, setClosing] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<RequiredField, boolean>>>({});
  const [saveAndAdd, setSaveAndAdd] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const allFilled = REQUIRED.every((f) => !!form[f]);

  const dismiss = useCallback(() => {
    if (closing) return;
    setClosing(true);
    setTimeout(onClose, CLOSE_DURATION);
  }, [closing, onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const getFocusable = () => Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
    getFocusable()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { dismiss(); return; }
      if (e.key === "Tab") {
        const els = getFocusable();
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [dismiss]);

  const handleBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) dismiss();
  };

  const set = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (value && REQUIRED.includes(field as RequiredField)) {
      setErrors((prev) => ({ ...prev, [field]: false }));
    }
  };

  const handleBlur = (field: RequiredField, domValue?: string) => {
    // Use the DOM value when provided — form state may still be stale
    // if blur fires synchronously after onChange (e.g. on manual .blur() calls)
    const val = domValue !== undefined ? domValue : form[field];
    if (!val) setErrors((prev) => ({ ...prev, [field]: true }));
    else setErrors((prev) => ({ ...prev, [field]: false }));
  };

  const handleSubmit = () => {
    const newErrors: Partial<Record<RequiredField, boolean>> = {};
    REQUIRED.forEach((f) => { if (!form[f]) newErrors[f] = true; });
    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) {
      const firstKey = REQUIRED.find((f) => newErrors[f]);
      if (firstKey && dialogRef.current) {
        dialogRef.current.querySelector<HTMLElement>(`[data-field="${firstKey}"]`)?.focus();
      }
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      if (saveAndAdd) {
        setForm(EMPTY);
        setErrors({});
        onCreated();
      } else {
        dismiss();
        // toast appears as the modal finishes its close animation
        setTimeout(onCreated, 150);
      }
    }, 1200);
  };

  const cls = (field: RequiredField) =>
    `ns-input${errors[field] ? " ns-input--error" : ""}`;

  const fd = submitting; // shorthand: field disabled while submitting

  return (
    <>
    <div className={`modal-backdrop${closing ? " closing" : ""}`} onClick={handleBackdrop}>
      <div
        ref={dialogRef}
        className="modal-dialog ns-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ns-title"
      >
        {/* ── Header ─────────────────────────────────────────── */}
        <div className="modal-header">
          <div className="modal-header-text">
            <h2 id="ns-title" className="modal-title">New shipment</h2>
            <p className="modal-subtitle">
              Fields marked <span className="ns-req-star">*</span> are required
            </p>
          </div>
          <button className="modal-close-btn" type="button" aria-label="Close" onClick={dismiss}>
            <img src={closeIcon} alt="" aria-hidden="true" width={16} height={16} />
          </button>
        </div>

        {/* ── Body ───────────────────────────────────────────── */}
        <div className="ns-body">

          {/* Bulk upload banner */}
          <div className="ns-bulk-banner">
            <div className="ns-bulk-left">
              <div className="ns-bulk-icon-wrap">
                <img src={icons.gradientIcon} alt="" aria-hidden="true" width={24} height={24} />
              </div>
              <div className="ns-bulk-text">
                <p className="ns-bulk-title">Got a manifest or list?</p>
                <p className="ns-bulk-sub">Upload a CSV to add multiple shipments at once</p>
              </div>
            </div>
            <button className="ns-bulk-btn" type="button" onClick={onBulkUpload}>
              <img src={icons.bulkUploadIcon} alt="" aria-hidden="true" width={14} height={14} />
              Bulk Upload
            </button>
          </div>

          {/* Form grid */}
          <div className="ns-form">

            {/* Row 1 */}
            <div className="ns-field">
              <label className="ns-label" htmlFor="ns-ref">Reference ID</label>
              <input
                id="ns-ref"
                type="text"
                className="ns-input"
                value={form.refId}
                onChange={(e) => set("refId", e.target.value)}
              />
            </div>

            <div className="ns-field">
              <label className="ns-label" htmlFor="ns-cargo">
                Cargo type <span className="ns-req-star">*</span>
              </label>
              <div className="ns-select-wrap">
                <select
                  id="ns-cargo"
                  data-field="cargoType"
                  className={cls("cargoType")}
                  value={form.cargoType}
                  onChange={(e) => { set("cargoType", e.target.value); e.currentTarget.blur(); }}
                  onBlur={(e) => handleBlur("cargoType", e.currentTarget.value)}
                  required
                >
                  <option value="" disabled hidden>Select cargo</option>
                  <option value="general">General</option>
                  <option value="fragile">Fragile</option>
                  <option value="perishable">Perishable</option>
                  <option value="hazardous">Hazardous</option>
                </select>
                <img src={icons.arrowDownSLine} alt="" aria-hidden="true" width={14} height={14} className="ns-chevron" />
              </div>
              {errors.cargoType && <p className="ns-error-msg">Please select a cargo type</p>}
            </div>

            {/* Row 2 */}
            <div className="ns-field">
              <label className="ns-label" htmlFor="ns-origin">
                Origin <span className="ns-req-star">*</span>
              </label>
              <div className="ns-select-wrap">
                <select
                  id="ns-origin"
                  data-field="origin"
                  className={cls("origin")}
                  value={form.origin}
                  onChange={(e) => { set("origin", e.target.value); e.currentTarget.blur(); }}
                  onBlur={(e) => handleBlur("origin", e.currentTarget.value)}
                  required
                >
                  <option value="" disabled hidden>Select origin</option>
                  <option value="lagos">Lagos</option>
                  <option value="abuja">Abuja</option>
                  <option value="ph">Port Harcourt</option>
                  <option value="kano">Kano</option>
                </select>
                <img src={icons.arrowDownSLine} alt="" aria-hidden="true" width={14} height={14} className="ns-chevron" />
              </div>
              {errors.origin && <p className="ns-error-msg">Please select an origin</p>}
            </div>

            <div className="ns-field">
              <label className="ns-label" htmlFor="ns-dest">
                Destination <span className="ns-req-star">*</span>
              </label>
              <div className="ns-select-wrap">
                <select
                  id="ns-dest"
                  data-field="destination"
                  className={cls("destination")}
                  value={form.destination}
                  onChange={(e) => { set("destination", e.target.value); e.currentTarget.blur(); }}
                  onBlur={(e) => handleBlur("destination", e.currentTarget.value)}
                  required
                >
                  <option value="" disabled hidden>Select destination</option>
                  <option value="lagos">Lagos</option>
                  <option value="abuja">Abuja</option>
                  <option value="ph">Port Harcourt</option>
                  <option value="kano">Kano</option>
                </select>
                <img src={icons.arrowDownSLine} alt="" aria-hidden="true" width={14} height={14} className="ns-chevron" />
              </div>
              {errors.destination && <p className="ns-error-msg">Please select a destination</p>}
            </div>

            {/* Row 3 */}
            <div className="ns-field">
              <label className="ns-label" htmlFor="ns-date">
                Pickup date <span className="ns-req-star">*</span>
              </label>
              <DateSelect
                id="ns-date"
                data-field="pickupDate"
                className={errors.pickupDate ? "ns-input--error" : ""}
                value={form.pickupDate}
                onChange={(v) => set("pickupDate", v)}
                onBlur={() => handleBlur("pickupDate")}
              />
              {errors.pickupDate && <p className="ns-error-msg">Please select a pickup date</p>}
            </div>

            <div className="ns-field">
              <label className="ns-label" htmlFor="ns-weight">
                Weight (kg) <span className="ns-req-star">*</span>
              </label>
              <input
                id="ns-weight"
                type="number"
                data-field="weight"
                className={cls("weight")}
                value={form.weight}
                onChange={(e) => set("weight", e.target.value)}
                onBlur={() => handleBlur("weight")}
                placeholder="Select weight"
                min="0"
              />
              {errors.weight && <p className="ns-error-msg">Please enter a weight</p>}
            </div>

            {/* Row 4 — full-width */}
            <div className="ns-field ns-field--full">
              <label className="ns-label" htmlFor="ns-driver">
                Assign driver <span className="ns-req-star">*</span>
              </label>
              <div className="ns-select-wrap">
                <select
                  id="ns-driver"
                  data-field="assignDriver"
                  className={cls("assignDriver")}
                  value={form.assignDriver}
                  onChange={(e) => { set("assignDriver", e.target.value); e.currentTarget.blur(); }}
                  onBlur={(e) => handleBlur("assignDriver", e.currentTarget.value)}
                  required
                >
                  <option value="" disabled hidden>Select answer</option>
                  <option value="d1">Adebayo Okafor</option>
                  <option value="d2">Emeka Nwosu</option>
                  <option value="d3">Fatima Aliyu</option>
                  <option value="d4">Chidi Eze</option>
                </select>
                <img src={icons.arrowDownSLine} alt="" aria-hidden="true" width={14} height={14} className="ns-chevron" />
              </div>
              {errors.assignDriver && <p className="ns-error-msg">Please assign a driver</p>}
            </div>

            {/* Row 5 — full-width */}
            <div className="ns-field ns-field--full">
              <label className="ns-label" htmlFor="ns-notes">Notes</label>
              <textarea
                id="ns-notes"
                className="ns-input ns-textarea"
                value={form.notes}
                onChange={(e) => set("notes", e.target.value)}
                placeholder="Any special handling instruction"
              />
            </div>
          </div>

          {/* Save and add another */}
          <button
            type="button"
            className="ns-save-add"
            onClick={() => setSaveAndAdd((v) => !v)}
            aria-pressed={saveAndAdd}
          >
            <div className={`ns-checkbox${saveAndAdd ? " ns-checkbox--checked" : ""}`} aria-hidden="true">
              {saveAndAdd && (
                <svg width="9" height="7" viewBox="0 0 9 7" fill="none" aria-hidden="true">
                  <path d="M1 3.5L3.5 6L8 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <span className="ns-save-add-label">Save and add another</span>
          </button>
        </div>

        {/* ── Footer ─────────────────────────────────────────── */}
        <div className="ns-footer">
          <button type="button" className="ns-btn ns-btn--cancel" onClick={dismiss}>
            Cancel
          </button>
          <button
            type="button"
            className={`ns-btn ns-btn--create${submitting ? " ns-btn--loading" : ""}`}
            onClick={handleSubmit}
            disabled={!allFilled || submitting}
            aria-disabled={!allFilled || submitting}
          >
            Create shipment
            {submitting && <Spinner />}
          </button>
        </div>
      </div>
    </div>
    </>
  );
}
