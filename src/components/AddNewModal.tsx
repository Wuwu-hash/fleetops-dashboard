import { useEffect, useRef, useState, useCallback } from "react";

import closeIcon from "../../assets/icons/close-regular.svg";
import boxIcon from "../../assets/icons/box-3-fill-white.svg";
import truckIcon from "../../assets/icons/truck-filled-white.svg";

type Props = {
  onClose: () => void;
  onCreateShipment: () => void;
  onAddVehicle: () => void;
};

const FOCUSABLE = 'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
const CLOSE_DURATION = 150;

export function AddNewModal({ onClose, onCreateShipment, onAddVehicle }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [closing, setClosing] = useState(false);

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

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") { dismiss(); return; }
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
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [dismiss]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) dismiss();
  };

  return (
    <div
      className={`modal-backdrop${closing ? " closing" : ""}`}
      onClick={handleBackdropClick}
    >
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
          <button className="modal-close-btn" type="button" aria-label="Close" onClick={dismiss}>
            <img src={closeIcon} alt="" aria-hidden="true" width={16} height={16} />
          </button>
        </div>

        <div className="modal-cards">
          <button className="add-new-card" type="button" onClick={() => { setClosing(true); setTimeout(() => { onClose(); onCreateShipment(); }, CLOSE_DURATION); }} aria-label="Create new shipment">
            <div className="add-new-card-icon-bubble">
              <img src={boxIcon} alt="" aria-hidden="true" className="add-new-card-icon-img" />
            </div>
            <div className="add-new-card-body">
              <p className="add-new-card-title">Shipment</p>
              <p className="add-new-card-desc">Create a delivery with route and cargo details</p>
            </div>
          </button>

          <button className="add-new-card" type="button" onClick={() => { setClosing(true); setTimeout(() => { onClose(); onAddVehicle(); }, CLOSE_DURATION); }} aria-label="Register new vehicle">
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
