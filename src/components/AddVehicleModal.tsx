import { useEffect, useRef, useState, useCallback } from "react";
import closeIcon from "../../assets/icons/close-regular.svg";
import { icons } from "../lib/icons";
import { Spinner } from "./Spinner";

type Props = {
  onClose: () => void;
  onCreated: () => void;
  onBulkUpload: () => void;
};

const VEHICLE_ID = "VHC - 001";
const CLOSE_DURATION = 150;
const FOCUSABLE =
  'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const REQUIRED = ["vehicleId", "vehicleType", "plateNumber", "capacity", "homeDepot"] as const;
type RequiredField = (typeof REQUIRED)[number];

type FormState = {
  vehicleId: string;
  vehicleType: string;
  plateNumber: string;
  makeModel: string;
  year: string;
  capacity: string;
  homeDepot: string;
  initialDriver: string;
};

const EMPTY: FormState = {
  vehicleId: VEHICLE_ID,
  vehicleType: "",
  plateNumber: "",
  makeModel: "",
  year: "",
  capacity: "",
  homeDepot: "",
  initialDriver: "",
};

export function AddVehicleModal({ onClose, onCreated, onBulkUpload }: Props) {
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
        setTimeout(onCreated, 150);
      }
    }, 1200);
  };

  const cls = (field: RequiredField) =>
    `ns-input${errors[field] ? " ns-input--error" : ""}`;

  const fd = submitting;

  return (
    <>
    <div className={`modal-backdrop${closing ? " closing" : ""}`} onClick={handleBackdrop}>
      <div
        ref={dialogRef}
        className="modal-dialog ns-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="av-title"
      >
        {/* ── Header ─────────────────────────────────────────── */}
        <div className="modal-header">
          <div className="modal-header-text">
            <h2 id="av-title" className="modal-title">Add vehicle</h2>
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
                <p className="ns-bulk-title">Have the registration document?</p>
                <p className="ns-bulk-sub">Upload PDF or photo to auto-fill most fields</p>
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
              <label className="ns-label" htmlFor="av-vid">
                Vehicle ID <span className="ns-req-star">*</span>
              </label>
              <input
                id="av-vid"
                type="text"
                data-field="vehicleId"
                className="ns-input"
                value={form.vehicleId}
                onChange={(e) => set("vehicleId", e.target.value)}
                onBlur={() => handleBlur("vehicleId")}
              />
            </div>

            <div className="ns-field">
              <label className="ns-label" htmlFor="av-type">
                Vehicle type <span className="ns-req-star">*</span>
              </label>
              <div className="ns-select-wrap">
                <select
                  id="av-type"
                  data-field="vehicleType"
                  className={cls("vehicleType")}
                  value={form.vehicleType}
                  onChange={(e) => { set("vehicleType", e.target.value); e.currentTarget.blur(); }}
                  onBlur={(e) => handleBlur("vehicleType", e.currentTarget.value)}
                  required
                >
                  <option value="" disabled hidden>Select type</option>
                  <option value="truck">Truck</option>
                  <option value="van">Van</option>
                  <option value="car">Car</option>
                  <option value="scooter">Scooter</option>
                  <option value="bike">E-Bike</option>
                </select>
                <img src={icons.arrowDownSLine} alt="" aria-hidden="true" width={14} height={14} className="ns-chevron" />
              </div>
              {errors.vehicleType && <p className="ns-error-msg">Please select a vehicle type</p>}
            </div>

            {/* Row 2 */}
            <div className="ns-field">
              <label className="ns-label" htmlFor="av-plate">
                Plate number <span className="ns-req-star">*</span>
              </label>
              <input
                id="av-plate"
                type="text"
                data-field="plateNumber"
                className={cls("plateNumber")}
                value={form.plateNumber}
                onChange={(e) => set("plateNumber", e.target.value)}
                onBlur={() => handleBlur("plateNumber")}
                placeholder="Enter plate number"
              />
              {errors.plateNumber && <p className="ns-error-msg">Please enter a plate number</p>}
            </div>

            <div className="ns-field">
              <label className="ns-label" htmlFor="av-make">Make &amp; model</label>
              <input
                id="av-make"
                type="text"
                className="ns-input"
                value={form.makeModel}
                onChange={(e) => set("makeModel", e.target.value)}
                placeholder="Enter make and model"
              />
            </div>

            {/* Row 3 */}
            <div className="ns-field">
              <label className="ns-label" htmlFor="av-year">Year</label>
              <input
                id="av-year"
                type="number"
                className="ns-input"
                value={form.year}
                onChange={(e) => set("year", e.target.value)}
                placeholder="YYYY"
                min="1900"
                max={new Date().getFullYear() + 1}
              />
            </div>

            <div className="ns-field">
              <label className="ns-label" htmlFor="av-capacity">
                Capacity (kg) <span className="ns-req-star">*</span>
              </label>
              <input
                id="av-capacity"
                type="number"
                data-field="capacity"
                className={cls("capacity")}
                value={form.capacity}
                onChange={(e) => set("capacity", e.target.value)}
                onBlur={() => handleBlur("capacity")}
                placeholder="Enter capacity"
                min="0"
              />
              {errors.capacity && <p className="ns-error-msg">Please enter a capacity</p>}
            </div>

            {/* Row 4 */}
            <div className="ns-field">
              <label className="ns-label" htmlFor="av-depot">
                Home depot <span className="ns-req-star">*</span>
              </label>
              <div className="ns-select-wrap">
                <select
                  id="av-depot"
                  data-field="homeDepot"
                  className={cls("homeDepot")}
                  value={form.homeDepot}
                  onChange={(e) => { set("homeDepot", e.target.value); e.currentTarget.blur(); }}
                  onBlur={(e) => handleBlur("homeDepot", e.currentTarget.value)}
                  required
                >
                  <option value="" disabled hidden>Select answer</option>
                  <option value="lagos-main">Lagos Main Depot</option>
                  <option value="abuja-central">Abuja Central</option>
                  <option value="ph-south">Port Harcourt South</option>
                  <option value="kano-north">Kano North</option>
                </select>
                <img src={icons.arrowDownSLine} alt="" aria-hidden="true" width={14} height={14} className="ns-chevron" />
              </div>
              {errors.homeDepot && <p className="ns-error-msg">Please select a home depot</p>}
            </div>

            <div className="ns-field">
              <label className="ns-label" htmlFor="av-driver">Initial driver</label>
              <div className="ns-select-wrap">
                <select
                  id="av-driver"
                  className="ns-input"
                  value={form.initialDriver}
                  onChange={(e) => { set("initialDriver", e.target.value); e.currentTarget.blur(); }}
                >
                  <option value="" disabled hidden>Select answer</option>
                  <option value="d1">Adebayo Okafor</option>
                  <option value="d2">Emeka Nwosu</option>
                  <option value="d3">Fatima Aliyu</option>
                  <option value="d4">Chidi Eze</option>
                </select>
                <img src={icons.arrowDownSLine} alt="" aria-hidden="true" width={14} height={14} className="ns-chevron" />
              </div>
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
            Create vehicle
            {submitting && <Spinner />}
          </button>
        </div>
      </div>
    </div>
    </>
  );
}
