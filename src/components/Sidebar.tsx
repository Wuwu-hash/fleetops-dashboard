import React from "react";
import { navSections, supportItems } from "../data/dashboard";
import { AppIcon } from "./AppIcon";
import { useNavigate } from "./DashboardShell";
import type { IconName } from "../lib/icons";

type SidebarProps = {
  currentPage: string;
  collapsed: boolean;
  onToggle: () => void;
};

function TruckFilledIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path fillRule="evenodd" clipRule="evenodd" d="M2.38667 2.698C1.898 2.79133 1.45333 3.24533 1.362 3.74467C1.322 3.96533 1.322 10.0347 1.362 10.2553C1.45933 10.7887 1.91467 11.226 2.46 11.3107L2.66 11.342L2.678 11.5173C2.70467 11.78 2.74133 11.9087 2.86533 12.1733C3.07067 12.6113 3.38533 12.9273 3.82667 13.136C4.08828 13.2637 4.37556 13.33 4.66667 13.33C4.95777 13.33 5.24505 13.2637 5.50667 13.136C5.93279 12.9412 6.27452 12.5995 6.46933 12.1733C6.57667 11.946 6.66667 11.5993 6.66667 11.4107V11.3333H8.65933L8.678 11.5133C8.70467 11.78 8.74133 11.9073 8.86533 12.1733C9.07067 12.6113 9.38533 12.9273 9.82667 13.136C10.0883 13.2637 10.3756 13.33 10.6667 13.33C10.9578 13.33 11.245 13.2637 11.5067 13.136C11.9328 12.9412 12.2745 12.5995 12.4693 12.1733C12.5767 11.946 12.6667 11.5993 12.6667 11.4107V11.3333H13.0487C13.2587 11.3333 13.5013 11.32 13.5887 11.3047C14.1007 11.2107 14.544 10.7673 14.638 10.2553C14.6753 10.0493 14.6773 7.18333 14.64 6.98733C14.586 6.70133 14.4867 6.544 13.8907 5.8C13.284 5.042 13.2307 4.98333 13.0427 4.86733C12.7767 4.702 12.684 4.68533 11.98 4.67267L11.3333 4.662V4.28267C11.3333 4.074 11.32 3.832 11.3047 3.74467C11.2107 3.23267 10.7673 2.78933 10.2553 2.69533C10.0513 2.65867 2.58267 2.66067 2.38667 2.698ZM12.8393 6.61667L13.3333 7.23267V8.66667H11.3333V6H12.346L12.8393 6.61667Z" fill="currentColor" />
    </svg>
  );
}

function navIconName(icon: string, active: boolean): IconName {
  switch (icon) {
    case "overview-fill":
      return active ? "overviewFill" : "overviewLine";
    case "truck-fill":
      return "truckFill"; // unused — handled by TruckFilledIcon
    case "group-line":
      return active ? "group2Filled" : "groupLine";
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
  const navigate = useNavigate();
  return (
    <aside className={`sidebar${collapsed ? " sidebar--collapsed" : ""}`}>
      <div className="sidebar-top" onClick={collapsed ? onToggle : undefined}>
        <div className="sidebar-brand">
          <AppIcon name="logoVector" size={18} />
          <span className="sb-label">Fleetops</span>
        </div>
        <button
          className="sidebar-collapse"
          type="button"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          onClick={(e) => { e.stopPropagation(); onToggle(); }}
        >
          <AppIcon name="skipForwardMiniFill" size={16} />
        </button>
      </div>

      <div className="search-trigger" role="button" aria-label="Search" tabIndex={0}>
        <span className="search-trigger-main">
          <AppIcon name="searchLine" size={16} />
          <span className="sb-label">Search</span>
        </span>
        <span className="kbd">⌘&nbsp;K</span>
      </div>

      <div className="sidebar-sections">
        {navSections.map((section, index) => (
          <React.Fragment key={section.label || `section-${index}`}>
            {index > 0 && <div className="nav-divider" />}
            <div className="nav-section">
              {section.label && (
                <div className="nav-section-label-wrap">
                  <p className="nav-section-label">{section.label}</p>
                </div>
              )}
              <div className="nav-items">
                {section.items.map((item) => {
                  const active = item.label === currentPage;
                  const navigable = ["Overview", "Fleet status", "Drivers"].includes(item.label);
                  return (
                    <button
                      key={item.label}
                      className={`nav-item${active ? " active" : ""}${collapsed ? " nav-item--icon-only" : ""}`}
                      type="button"
                      aria-label={item.label}
                      onClick={() => { if (navigable) navigate(item.label); }}
                    >
                      {item.icon === "truck-fill"
                        ? active
                          ? <TruckFilledIcon size={16} />
                          : <AppIcon name="truckLine" size={16} className="nav-truck-inactive" />
                        : <AppIcon name={navIconName(item.icon, active)} size={16} />
                      }
                      <span className="sb-label">{item.label}</span>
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
        <div className="nav-section-label-wrap">
          <p className="nav-section-label">Support</p>
        </div>
        <div className="nav-items">
          {supportItems.map((item) => (
            <button
              key={item.label}
              className={`nav-item${collapsed ? " nav-item--icon-only" : ""}`}
              type="button"
              aria-label={item.label}
            >
              <AppIcon name={navIconName(item.icon, false)} size={16} />
              <span className="sb-label">{item.label}</span>
              {collapsed && <span className="nav-tooltip" role="tooltip">{item.label}</span>}
            </button>
          ))}
        </div>
      </div>

    </aside>
  );
}
