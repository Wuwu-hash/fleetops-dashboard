import { useEffect, useRef } from "react";
import { AppIcon } from "./AppIcon";

type Props = {
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
};

const FOCUSABLE = 'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function AddNewModal({ onClose, triggerRef }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const getFocusable = () => Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
    getFocusable()[0]?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab") {
        const els = getFocusable();
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [onClose, triggerRef]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div
        ref={dialogRef}
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-new-title"
      >
        <div className="modal-header">
          <div className="modal-header-text">
            <h2 id="add-new-title" className="modal-title">Add new</h2>
            <p className="modal-subtitle">What would you like to create?</p>
          </div>
          <button className="modal-close-btn" type="button" aria-label="Close" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="modal-cards">
          <button
            className="add-new-card"
            type="button"
            onClick={onClose}
            aria-label="Create new shipment"
          >
            <div className="add-new-card-icon-bubble">
              <AppIcon name="box3Fill" size={17} className="add-new-card-icon-img" />
            </div>
            <div className="add-new-card-body">
              <p className="add-new-card-title">Shipment</p>
              <p className="add-new-card-desc">Create a new delivery with origin, destination, and cargo details</p>
            </div>
          </button>

          <button
            className="add-new-card"
            type="button"
            onClick={onClose}
            aria-label="Register new vehicle"
          >
            <div className="add-new-card-icon-bubble">
              <AppIcon name="truckFill" size={16} className="add-new-card-icon-img" />
            </div>
            <div className="add-new-card-body">
              <p className="add-new-card-title">Vehicle</p>
              <p className="add-new-card-desc">Register a new truck, van, car or scooter to your fleet</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
