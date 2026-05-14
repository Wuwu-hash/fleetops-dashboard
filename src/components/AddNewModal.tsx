import { useEffect, useRef } from "react";

import closeIcon from "../../assets/icons/close-regular.svg";
import boxIcon from "../../assets/icons/box-3-fill-white.svg";
import truckIcon from "../../assets/icons/truck-filled-white.svg";
import modalBg from "../../assets/modal-bg.svg";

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
      if (e.key === "Escape") { onClose(); return; }
      if (e.key === "Tab") {
        const els = getFocusable();
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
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
      <img className="modal-bg-img" src={modalBg} alt="" aria-hidden="true" />

      <div
        ref={dialogRef}
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-new-title"
      >
        {/* Header */}
        <div className="modal-header">
          <div className="modal-header-text">
            <h2 id="add-new-title" className="modal-title">Add new</h2>
            <p className="modal-subtitle">What would you like to create?</p>
          </div>
          <button className="modal-close-btn" type="button" aria-label="Close" onClick={onClose}>
            <img src={closeIcon} alt="" aria-hidden="true" width={16} height={16} />
          </button>
        </div>

        {/* Cards */}
        <div className="modal-cards">
          <button className="add-new-card" type="button" onClick={onClose} aria-label="Create new shipment">
            <div className="add-new-card-icon-bubble">
              <img src={boxIcon} alt="" aria-hidden="true" className="add-new-card-icon-img" />
            </div>
            <div className="add-new-card-body">
              <p className="add-new-card-title">Shipment</p>
              <p className="add-new-card-desc">Create a new delivery with origin, destination, and cargo details</p>
            </div>
          </button>

          <button className="add-new-card" type="button" onClick={onClose} aria-label="Register new vehicle">
            <div className="add-new-card-icon-bubble">
              <img src={truckIcon} alt="" aria-hidden="true" className="add-new-card-icon-img" />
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
