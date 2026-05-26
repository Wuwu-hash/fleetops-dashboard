import { useEffect, useRef, useState, useCallback } from "react";
import closeIcon from "../../assets/icons/close-regular.svg";
import { icons } from "../lib/icons";
import { Spinner } from "./Spinner";

type Props = {
  onClose: () => void;
  onCreated: () => void;
  onBulkUpload: () => void;
};

const CLOSE_DURATION = 150;
const FOCUSABLE =
  'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const REQUIRED = ["fullName", "phone", "region", "vehicleType", "vehiclePlate", "licenseNumber"] as const;
type RequiredField = (typeof REQUIRED)[number];

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  region: string;
  vehicleType: string;
  vehiclePlate: string;
  licenseNumber: string;
  notes: string;
};

const EMPTY: FormState = {
  fullName: "",
  phone: "",
  email: "",
  region: "",
  vehicleType: "",
  vehiclePlate: "",
  licenseNumber: "",
  notes: "",
};

export function AddDriverModal({ onClose, onCreated, onBulkUpload }: Props) {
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

  return (
    <div className={`modal-backdrop${closing ? " closing" : ""}`} onClick={handleBackdrop}>
      <div
        ref={dialogRef}
        className="modal-dialog ns-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ad-title"
      >
        {/* ── Header ─────────────────────────────────────────── */}
        <div className="modal-header">
          <div className="modal-header-text">
            <h2 id="ad-title" className="modal-title">Add driver</h2>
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
                <p className="ns-bulk-title">Got a list of drivers?</p>
                <p className="ns-bulk-sub">Upload a CSV to add multiple drivers at once</p>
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
              <label className="ns-label" htmlFor="ad-name">
                Full name <span className="ns-req-star">*</span>
              </label>
              <input
                id="ad-name"
                type="text"
                data-field="fullName"
                className={cls("fullName")}
                value={form.fullName}
                onChange={(e) => set("fullName", e.target.value)}
                onBlur={() => handleBlur("fullName")}
                placeholder="e.g. Adebayo Okafor"
              />
              {errors.fullName && <p className="ns-error-msg">Please enter the driver's full name</p>}
            </div>

            <div className="ns-field">
              <label className="ns-label" htmlFor="ad-phone">
                Phone number <span className="ns-req-star">*</span>
              </label>
              <input
                id="ad-phone"
                type="tel"
                data-field="phone"
                className={cls("phone")}
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                onBlur={() => handleBlur("phone")}
                placeholder="e.g. +234 801 234 5678"
              />
              {errors.phone && <p className="ns-error-msg">Please enter a phone number</p>}
            </div>

            {/* Row 2 */}
            <div className="ns-field">
              <label className="ns-label" htmlFor="ad-email">Email</label>
              <input
                id="ad-email"
                type="email"
                className="ns-input"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder="driver@example.com"
              />
            </div>

            <div className="ns-field">
              <label className="ns-label" htmlFor="ad-region">
                Region <span className="ns-req-star">*</span>
              </label>
              <div className="ns-select-wrap">
                <select
                  id="ad-region"
                  data-field="region"
                  className={cls("region")}
                  value={form.region}
                  onChange={(e) => { set("region", e.target.value); e.currentTarget.blur(); }}
                  onBlur={(e) => handleBlur("region", e.currentTarget.value)}
                  required
                >
                  <option value="" disabled hidden>Select region</option>
                  <option value="lagos">Lagos</option>
                  <option value="abuja">Abuja</option>
                  <option value="port-harcourt">Port Harcourt</option>
                  <option value="kano">Kano</option>
                  <option value="ibadan">Ibadan</option>
                  <option value="kaduna">Kaduna</option>
                  <option value="enugu">Enugu</option>
                  <option value="accra">Accra</option>
                  <option value="nairobi">Nairobi</option>
                </select>
                <img src={icons.arrowDownSLine} alt="" aria-hidden="true" width={14} height={14} className="ns-chevron" />
              </div>
              {errors.region && <p className="ns-error-msg">Please select a region</p>}
            </div>

            {/* Row 3 */}
            <div className="ns-field">
              <label className="ns-label" htmlFor="ad-vehicle-type">
                Vehicle type <span className="ns-req-star">*</span>
              </label>
              <div className="ns-select-wrap">
                <select
                  id="ad-vehicle-type"
                  data-field="vehicleType"
                  className={cls("vehicleType")}
                  value={form.vehicleType}
                  onChange={(e) => { set("vehicleType", e.target.value); e.currentTarget.blur(); }}
                  onBlur={(e) => handleBlur("vehicleType", e.currentTarget.value)}
                  required
                >
                  <option value="" disabled hidden>Select type</option>
                  <option value="car">Car</option>
                  <option value="van">Van</option>
                  <option value="truck">Truck</option>
                  <option value="scooter">Scooter</option>
                </select>
                <img src={icons.arrowDownSLine} alt="" aria-hidden="true" width={14} height={14} className="ns-chevron" />
              </div>
              {errors.vehicleType && <p className="ns-error-msg">Please select a vehicle type</p>}
            </div>

            <div className="ns-field">
              <label className="ns-label" htmlFor="ad-plate">
                Vehicle plate <span className="ns-req-star">*</span>
              </label>
              <input
                id="ad-plate"
                type="text"
                data-field="vehiclePlate"
                className={cls("vehiclePlate")}
                value={form.vehiclePlate}
                onChange={(e) => set("vehiclePlate", e.target.value.toUpperCase())}
                onBlur={() => handleBlur("vehiclePlate")}
                placeholder="e.g. LAG-342-AB"
              />
              {errors.vehiclePlate && <p className="ns-error-msg">Please enter the vehicle plate</p>}
            </div>

            {/* Row 4 — full-width */}
            <div className="ns-field ns-field--full">
              <label className="ns-label" htmlFor="ad-license">
                License number <span className="ns-req-star">*</span>
              </label>
              <input
                id="ad-license"
                type="text"
                data-field="licenseNumber"
                className={cls("licenseNumber")}
                value={form.licenseNumber}
                onChange={(e) => set("licenseNumber", e.target.value)}
                onBlur={() => handleBlur("licenseNumber")}
                placeholder="e.g. DRV-2024-00142"
              />
              {errors.licenseNumber && <p className="ns-error-msg">Please enter the license number</p>}
            </div>

            {/* Row 5 — full-width */}
            <div className="ns-field ns-field--full">
              <label className="ns-label" htmlFor="ad-notes">Notes</label>
              <textarea
                id="ad-notes"
                className="ns-input ns-textarea"
                value={form.notes}
                onChange={(e) => set("notes", e.target.value)}
                placeholder="Any additional information about this driver"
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
            Add driver
            {submitting && <Spinner />}
          </button>
        </div>
      </div>
    </div>
  );
}
