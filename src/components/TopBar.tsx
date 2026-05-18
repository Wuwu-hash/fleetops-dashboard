import { AppIcon } from "./AppIcon";
import { useRefresh, useTheme } from "./DashboardShell";

type TopBarProps = {
  currentPage: string;
};

export function TopBar({ currentPage }: TopBarProps) {
  const { theme, setTheme } = useTheme();
  const { isRefreshing, triggerRefresh } = useRefresh();
  const hasUnread = true;

  return (
    <header className="topbar">
      <div className="topbar-title">{currentPage}</div>

      <div className="topbar-actions">
        {/* Refresh — pill when refreshing, icon-button when idle */}
        {isRefreshing ? (
          <div className="refresh-pill" aria-live="polite">
            <AppIcon name="refreshLine" size={16} className="icon-spinning" />
            <span>Refreshing</span>
          </div>
        ) : (
          <button
            className="topbar-btn"
            type="button"
            aria-label="Refresh data"
            onClick={triggerRefresh}
          >
            <AppIcon name="refreshLine" size={16} />
          </button>
        )}

        {/* Theme toggle — single frame, click anywhere to switch */}
        <button
          className="theme-toggle-frame"
          type="button"
          aria-label="Toggle theme"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {/* Moon — always left */}
          {theme === "dark" ? (
            <span className="theme-icon-bubble">
              <AppIcon name="moonFilled" size={16} />
            </span>
          ) : (
            <AppIcon name="moonLine" size={16} className="theme-icon--inactive" />
          )}

          {/* Sun — always right */}
          {theme === "dark" ? (
            <AppIcon name="sunLine" size={16} className="theme-icon--dark-sun" />
          ) : (
            <AppIcon name="sunFill" size={20} />
          )}
        </button>

        {/* Notifications */}
        <button
          className="topbar-btn"
          type="button"
          aria-label="Notifications"
        >
          <AppIcon name="notification4Fill" size={14} />
          {hasUnread && <span className="notification-dot" aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
