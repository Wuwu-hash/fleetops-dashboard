import { useState } from "react";
import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

type DashboardShellProps = {
  currentPage: string;
  children: ReactNode;
};

export function DashboardShell({ currentPage, children }: DashboardShellProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`app-shell${collapsed ? " sidebar-collapsed" : ""}`}>
      <Sidebar
        currentPage={currentPage}
        collapsed={collapsed}
        onToggle={() => setCollapsed(c => !c)}
      />
      <div className="app-main">
        <TopBar currentPage={currentPage} />
        <main className="app-content">{children}</main>
      </div>
    </div>
  );
}
