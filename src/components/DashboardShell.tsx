import { useState, createContext, useContext } from "react";
import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { AddNewModal } from "./AddNewModal";

export const AddNewContext = createContext<() => void>(() => {});
export const useAddNew = () => useContext(AddNewContext);

type DashboardShellProps = {
  currentPage: string;
  children: ReactNode;
};

export function DashboardShell({ currentPage, children }: DashboardShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [addNewOpen, setAddNewOpen] = useState(false);

  return (
    <AddNewContext.Provider value={() => setAddNewOpen(true)}>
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

        {addNewOpen && (
          <AddNewModal onClose={() => setAddNewOpen(false)} />
        )}
      </div>
    </AddNewContext.Provider>
  );
}
