import { useState, useRef } from "react";
import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { AddNewModal } from "./AddNewModal";

type DashboardShellProps = {
  currentPage: string;
  children: ReactNode;
};

export function DashboardShell({ currentPage, children }: DashboardShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [addNewOpen, setAddNewOpen] = useState(false);
  const addNewTriggerRef = useRef<HTMLButtonElement>(null);

  return (
    <div className={`app-shell${collapsed ? " sidebar-collapsed" : ""}`}>
      <Sidebar
        currentPage={currentPage}
        collapsed={collapsed}
        onToggle={() => setCollapsed(c => !c)}
      />
      <div className="app-main">
        <TopBar
          currentPage={currentPage}
          addNewRef={addNewTriggerRef}
          onAddNew={() => setAddNewOpen(true)}
        />
        <main className="app-content">{children}</main>
      </div>

      {addNewOpen && (
        <AddNewModal
          onClose={() => setAddNewOpen(false)}
          triggerRef={addNewTriggerRef}
        />
      )}
    </div>
  );
}
