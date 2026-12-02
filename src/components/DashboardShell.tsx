import { useState, createContext, useContext, useCallback, useEffect } from "react";
import { flushSync } from "react-dom";
import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { AddNewModal } from "./AddNewModal";
import { NewShipmentModal } from "./NewShipmentModal";
import { AddVehicleModal } from "./AddVehicleModal";
import { AddDriverModal } from "./AddDriverModal";
import { BulkUploadModal } from "./BulkUploadModal";
import type { BulkUploadMode } from "./BulkUploadModal";
import { BulkReviewModal } from "./BulkReviewModal";
import type { ReviewCard } from "../lib/reviewData";
import { ExportReportModal } from "./ExportReportModal";
import { CustomizeModal } from "./CustomizeModal";
import { Toast } from "./Toast";

export const NavigationContext = createContext<(page: string) => void>(() => {});
export const useNavigate       = () => useContext(NavigationContext);

export const AddNewContext      = createContext<() => void>(() => {});
export const AddVehicleContext  = createContext<() => void>(() => {});
export const AddDriverContext   = createContext<() => void>(() => {});
export const ExportContext      = createContext<() => void>(() => {});
export const CustomizeContext   = createContext<() => void>(() => {});
export const ToastContext       = createContext<(msg: string) => void>(() => {});
export const RefreshContext   = createContext<{ isRefreshing: boolean; triggerRefresh: () => void }>({
  isRefreshing: false,
  triggerRefresh: () => {},
});
export const ThemeContext = createContext<{ theme: "light" | "dark"; setTheme: (t: "light" | "dark") => void }>({
  theme: "light",
  setTheme: () => {},
});

export const useAddNew        = () => useContext(AddNewContext);
export const useAddVehicle    = () => useContext(AddVehicleContext);
export const useAddDriver     = () => useContext(AddDriverContext);
export const useExportReport  = () => useContext(ExportContext);
export const useCustomize     = () => useContext(CustomizeContext);
export const useToast         = () => useContext(ToastContext);
export const useRefresh       = () => useContext(RefreshContext);
export const useTheme         = () => useContext(ThemeContext);

function getInitialTheme(): "light" | "dark" {
  return (localStorage.getItem("fleetops-theme") as "light" | "dark") ?? "light";
}

type DashboardShellProps = {
  currentPage: string;
  navigate: (page: string) => void;
  children: ReactNode;
};

export function DashboardShell({ currentPage, navigate, children }: DashboardShellProps) {
  const [theme, setThemeState] = useState<"light" | "dark">(getInitialTheme);

  /*
    One crossfade of the whole page rather than a transition on every element.

    The old version put a colour transition on `*` for 200ms. On a page this
    size that is thousands of transitions at once, and anything they did not
    cover — images, icon filters, shadows — snapped instantly, so the page
    changed in pieces. A view transition snapshots the page before and after
    and fades between the two, so everything moves together. Browsers without
    it, and readers who ask for reduced motion, get an instant switch.
  */
  const setTheme = useCallback((t: "light" | "dark") => {
    const apply = () => {
      document.documentElement.setAttribute("data-theme", t);
      flushSync(() => setThemeState(t));
    };
    localStorage.setItem("fleetops-theme", t);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && typeof document.startViewTransition === "function") {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, []);

  const [collapsed,      setCollapsed]      = useState(false);
  const [addNewOpen,     setAddNewOpen]     = useState(false);
  const [shipmentOpen,   setShipmentOpen]   = useState(false);
  const [vehicleOpen,    setVehicleOpen]    = useState(false);
  const [driverOpen,     setDriverOpen]     = useState(false);
  const [bulkUploadMode, setBulkUploadMode] = useState<BulkUploadMode | null>(null);
  const [bulkReview,     setBulkReview]     = useState<{ mode: BulkUploadMode; cards: ReviewCard[] } | null>(null);
  const [exportOpen,     setExportOpen]     = useState(false);
  const [customizeOpen,  setCustomizeOpen]  = useState(false);
  const [toast,          setToast]          = useState<string | null>(null);
  const [isRefreshing,   setIsRefreshing]   = useState(false);

  // Replace any in-flight toast immediately
  const showToast = useCallback((msg: string) => {
    setToast(null);
    // micro-tick so the old Toast unmounts before the new one mounts
    setTimeout(() => setToast(msg), 0);
  }, []);

  const triggerRefresh = useCallback(() => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 4000);
  }, [isRefreshing]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
    <NavigationContext.Provider value={navigate}>
    <RefreshContext.Provider value={{ isRefreshing, triggerRefresh }}>
    <AddNewContext.Provider value={() => setAddNewOpen(true)}>
    <AddVehicleContext.Provider value={() => setVehicleOpen(true)}>
    <AddDriverContext.Provider value={() => setDriverOpen(true)}>
    <ExportContext.Provider value={() => setExportOpen(true)}>
    <CustomizeContext.Provider value={() => setCustomizeOpen(true)}>
    <ToastContext.Provider value={showToast}>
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
          <AddNewModal
            onClose={() => setAddNewOpen(false)}
            onCreateShipment={() => setShipmentOpen(true)}
            onAddVehicle={() => setVehicleOpen(true)}
          />
        )}

        {shipmentOpen && (
          <NewShipmentModal
            onClose={() => setShipmentOpen(false)}
            onCreated={() => showToast("Shipment created")}
            onBulkUpload={() => { setShipmentOpen(false); setBulkUploadMode("shipment"); }}
          />
        )}

        {vehicleOpen && (
          <AddVehicleModal
            onClose={() => setVehicleOpen(false)}
            onCreated={() => showToast("Vehicle added to fleet")}
            onBulkUpload={() => { setVehicleOpen(false); setBulkUploadMode("vehicle"); }}
          />
        )}

        {driverOpen && (
          <AddDriverModal
            onClose={() => setDriverOpen(false)}
            onCreated={() => showToast("Driver added to fleet")}
            onBulkUpload={() => { setDriverOpen(false); setBulkUploadMode("shipment"); }}
          />
        )}

        {bulkUploadMode && (
          <BulkUploadModal
            mode={bulkUploadMode}
            onBack={() => {
              const returning = bulkUploadMode;
              setBulkUploadMode(null);
              if (returning === "shipment") setShipmentOpen(true);
              else setVehicleOpen(true);
            }}
            onClose={() => setBulkUploadMode(null)}
            onReviewReady={(cards) => {
              const mode = bulkUploadMode;
              setBulkUploadMode(null);
              setBulkReview({ mode, cards });
            }}
          />
        )}

        {bulkReview && (
          <BulkReviewModal
            mode={bulkReview.mode}
            initialCards={bulkReview.cards}
            preservedCount={0}
            onBack={() => {
              const mode = bulkReview.mode;
              setBulkReview(null);
              if (mode === "shipment") setShipmentOpen(true);
              else setVehicleOpen(true);
            }}
            onClose={() => setBulkReview(null)}
            onSaved={(count) => {
              const mode = bulkReview.mode;
              setBulkReview(null);
              const msg = mode === "vehicle"
                ? `${count} vehicle${count !== 1 ? "s" : ""} added to fleet`
                : `${count} shipment${count !== 1 ? "s" : ""} created`;
              showToast(msg);
            }}
          />
        )}

        {exportOpen && (
          <ExportReportModal
            onClose={() => setExportOpen(false)}
            onExport={() => showToast("Export ready — your file is downloading")}
          />
        )}

        {customizeOpen && (
          <CustomizeModal
            onClose={() => setCustomizeOpen(false)}
            onSaved={() => showToast("Dashboard updated")}
          />
        )}

        {toast && (
          <Toast
            key={toast}
            message={toast}
            onDone={() => setToast(null)}
          />
        )}
      </div>
    </ToastContext.Provider>
    </CustomizeContext.Provider>
    </ExportContext.Provider>
    </AddDriverContext.Provider>
    </AddVehicleContext.Provider>
    </AddNewContext.Provider>
    </RefreshContext.Provider>
    </NavigationContext.Provider>
    </ThemeContext.Provider>
  );
}
