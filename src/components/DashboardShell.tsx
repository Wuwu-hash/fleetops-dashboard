import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

type DashboardShellProps = {
  currentPage: string;
  children: ReactNode;
};

export function DashboardShell({
  currentPage,
  children
}: DashboardShellProps) {
  return (
    <div className="app-shell">
      <Sidebar currentPage={currentPage} />
      <div className="app-main">
        <TopBar currentPage={currentPage} />
        <main className="app-content">{children}</main>
      </div>
    </div>
  );
}
