import { AppIcon } from "./AppIcon";
import { Sk } from "./Sk";
import { useAddNew, useCustomize, useExportReport, useRefresh } from "./DashboardShell";

export function PageIntro() {
  const openAddNew       = useAddNew();
  const openExportReport = useExportReport();
  const openCustomize    = useCustomize();
  const { isRefreshing } = useRefresh();

  return (
    <section className="page-intro">
      <div className="page-intro-copy">
        <h1>Welcome back, Monty</h1>
        <div className={`insight-banner${isRefreshing ? " insight-banner--skel" : ""}`}>
          {isRefreshing ? (
            <>
              <Sk w={20} h={20} circle />
              <Sk w={460} h={12} />
            </>
          ) : (
            <>
              <div className="insight-label">
                <AppIcon name="sparkles2Fill" size={14} />
                <span>Op AI:</span>
              </div>
              <p>
                2 vehicles are overdue for maintenance and CAR-041 is running
                18&nbsp;min behind, so your on-time rate may dip below 90% today.
              </p>
            </>
          )}
        </div>
      </div>

      <div className="page-intro-actions">
        <button className="button button-secondary" type="button" onClick={openCustomize}>
          <AppIcon name="settings7Line" size={14} />
          <span>Customise</span>
        </button>
        <button className="button button-secondary" type="button" onClick={openExportReport}>
          <AppIcon name="upload2Fill" size={14} />
          <span>Export report</span>
        </button>
        <button className="button button-primary" type="button" onClick={openAddNew}>
          <AppIcon name="addLine" size={14} />
          <span>Add new</span>
        </button>
      </div>
    </section>
  );
}
