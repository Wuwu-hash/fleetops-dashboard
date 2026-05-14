import { useState, createContext, useContext } from "react";
import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { AddNewModal } from "./AddNewModal";
import { ExportReportModal } from "./ExportReportModal";
import { Toast } from "./Toast";

export const AddNewContext    = createContext<() => void>(() => {});
export const ExportContext    = createContext<() => void>(() => {});
export const useAddNew        = () => useContext(AddNewContext);
export const useExportReport  = () => useContext(ExportContext);

type DashboardShellProps = {
  currentPage: string;
  children: ReactNode;
};

export function DashboardShell({ currentPage, children }: DashboardShellProps) {
  const [collapsed,    setCollapsed]    = useState(false);
  const [addNewOpen,   setAddNewOpen]   = useState(false);
  const [exportOpen,   setExportOpen]   = useState(false);
  const [toast,        setToast]        = useState<string | null>(null);

  return (
    <AddNewContext.Provider value={() => setAddNewOpen(true)}>
    <ExportContext.Provider value={() => setExportOpen(true)}>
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

        {exportOpen && (
          <ExportReportModal
            onClose={() => setExportOpen(false)}
            onExport={() => setToast("Export ready — your file is downloading")}
          />
        )}

        {toast && (
          <Toast
            message={toast}
            onDone={() => setToast(null)}
          />
        )}
      </div>
    </ExportContext.Provider>
    </AddNewContext.Provider>
  );
}
