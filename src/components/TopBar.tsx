import { AppIcon } from "./AppIcon";

type TopBarProps = {
  currentPage: string;
  addNewRef: React.RefObject<HTMLButtonElement | null>;
  onAddNew: () => void;
};

export function TopBar({ currentPage, addNewRef, onAddNew }: TopBarProps) {
  return (
    <header className="topbar">
      <div className="topbar-title">{currentPage}</div>

      <div className="topbar-actions">
        <button className="icon-button" aria-label="Refresh dashboard">
          <AppIcon name="refreshLine" size={16} />
        </button>

        <div className="theme-pill" aria-label="Theme options">
          <button className="theme-pill-button" aria-label="Dark theme">
            <AppIcon name="moonLine" size={16} />
          </button>
          <button className="theme-pill-button active" aria-label="Light theme">
            <AppIcon name="sunFill" size={16} />
          </button>
        </div>

        <button className="icon-button" aria-label="Notifications">
          <AppIcon name="notification4Fill" size={16} />
        </button>

        <button
          ref={addNewRef}
          className="add-new-btn"
          type="button"
          aria-haspopup="dialog"
          onClick={onAddNew}
        >
          <AppIcon name="addLine" size={14} className="add-new-btn-icon" />
          Add new
        </button>
      </div>
    </header>
  );
}
