import { useState, useCallback } from "react";
import { AppIcon } from "./AppIcon";

type Theme = "light" | "dark";

type TopBarProps = {
  currentPage: string;
};

export function TopBar({ currentPage }: TopBarProps) {
  const [theme, setTheme]           = useState<Theme>("light");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const hasUnread = true;

  const handleRefresh = useCallback(() => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 600);
  }, [isRefreshing]);

  return (
    <header className="topbar">
      <div className="topbar-title">{currentPage}</div>

      <div className="topbar-actions">
        {/* Refresh */}
        <button
          className="topbar-btn"
          type="button"
          aria-label="Refresh data"
          onClick={handleRefresh}
        >
          <AppIcon
            name="refreshLine"
            size={16}
            className={isRefreshing ? "icon-spinning" : ""}
          />
        </button>

        {/* Theme toggle pill */}
        <div className="theme-toggle-pill" role="group">
          <button
            className={`theme-toggle-btn${theme === "dark" ? " theme-toggle-btn--active" : ""}`}
            type="button"
            aria-label="Dark mode"
            aria-pressed={theme === "dark"}
            onClick={() => setTheme("dark")}
          >
            <AppIcon name="moonLine" size={20} />
          </button>
          <button
            className={`theme-toggle-btn${theme === "light" ? " theme-toggle-btn--active" : ""}`}
            type="button"
            aria-label="Light mode"
            aria-pressed={theme === "light"}
            onClick={() => setTheme("light")}
          >
            <AppIcon name="sunFill" size={21} />
          </button>
        </div>

        {/* Notification */}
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
