import React from "react";
import { navSections, supportItems } from "../data/dashboard";
import { AppIcon } from "./AppIcon";
import type { IconName } from "../lib/icons";

type SidebarProps = {
  currentPage: string;
  collapsed: boolean;
  onToggle: () => void;
};

function navIconName(icon: string): IconName {
  switch (icon) {
    case "overview-fill":
      return "overviewFill";
    case "truck-fill":
      return "truckFill";
    case "group-line":
      return "groupLine";
    case "pie-chart-2-line":
      return "pieChart2Line";
    case "map-line":
      return "mapLine";
    case "guide-fill":
      return "guideFill";
    case "file-list-3-line":
      return "fileList3Line";
    case "archive-stack-line":
      return "archiveStackLine";
    case "currency-line":
      return "currencyLine";
    case "chat-smile-2-line":
      return "chatSmile2Line";
    case "questionnaire-line":
      return "questionnaireLine";
    case "user-voice-line":
      return "userVoiceLine";
    default:
      return "settingsLine";
  }
}

export function Sidebar({ currentPage, collapsed, onToggle }: SidebarProps) {
  return (
    <aside className={`sidebar${collapsed ? " sidebar--collapsed" : ""}`}>
      <div className="sidebar-top" onClick={collapsed ? onToggle : undefined}>
        <div className="sidebar-brand">
          <AppIcon name="logoVector" size={18} />
          {!collapsed && <span>Fleetops</span>}
        </div>
        {!collapsed && (
          <button className="sidebar-collapse" type="button" aria-label="Collapse sidebar" onClick={onToggle}>
            <AppIcon name="skipForwardMiniFill" size={16} />
          </button>
        )}
      </div>

      <div className="search-trigger" role="button" aria-label="Search" tabIndex={0}>
        <span className="search-trigger-main">
          <AppIcon name="searchLine" size={16} />
          {!collapsed && <span>Search</span>}
        </span>
        {!collapsed && <span className="kbd">⌘&nbsp;K</span>}
      </div>

      <div className="sidebar-sections">
        {navSections.map((section, index) => (
          <React.Fragment key={section.label || `section-${index}`}>
            {index > 0 && <div className="nav-divider" />}
            <div className="nav-section">
              {!collapsed && section.label && <p className="nav-section-label">{section.label}</p>}
              <div className="nav-items">
                {section.items.map((item) => {
                  const active = item.active || item.label === currentPage;
                  return (
                    <button
                      key={item.label}
                      className={`nav-item${active ? " active" : ""}${collapsed ? " nav-item--icon-only" : ""}`}
                      type="button"
                      aria-label={item.label}
                    >
                      <AppIcon name={navIconName(item.icon)} size={16} />
                      {!collapsed && <span>{item.label}</span>}
                      {collapsed && <span className="nav-tooltip" role="tooltip">{item.label}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>

      <div className="nav-section support-section">
        {!collapsed && <p className="nav-section-label">Support</p>}
        <div className="nav-items">
          {supportItems.map((item) => (
            <button
              key={item.label}
              className={`nav-item${collapsed ? " nav-item--icon-only" : ""}`}
              type="button"
              aria-label={item.label}
            >
              <AppIcon name={navIconName(item.icon)} size={16} />
              {!collapsed && <span>{item.label}</span>}
              {collapsed && <span className="nav-tooltip" role="tooltip">{item.label}</span>}
            </button>
          ))}
        </div>
      </div>

    </aside>
  );
}
