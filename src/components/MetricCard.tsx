import { AppIcon } from "./AppIcon";
import { Sk } from "./Sk";
import { useRefresh } from "./DashboardShell";
import { useCountUp } from "../hooks/useCountUp";
import type { IconName } from "../lib/icons";

type MetricCardProps = {
  label: string;
  icon: IconName;
  value: string;
  comparison: string;
  delta: string;
  tone: "positive" | "negative";
};

export function MetricCard({
  label,
  icon,
  value,
  comparison,
  delta,
  tone
}: MetricCardProps) {
  const { isRefreshing } = useRefresh();
  const slashIdx = value.indexOf(" / ");
  const rawMain = slashIdx !== -1 ? value.slice(0, slashIdx) : value;
  const subValue = slashIdx !== -1 ? value.slice(slashIdx) : null;
  const mainValue = useCountUp(rawMain);

  return (
    <article className="metric-card">
      {isRefreshing ? (
        <div key="skeleton" className="skel-kpi">
          <Sk w={80} h={11} />
          <Sk w={100} h={24} />
          <Sk w={70} h={10} />
        </div>
      ) : (
        <div key="content" className="content-appear">
          <div className="metric-label-row">
            <div className="metric-label">
              <AppIcon name={icon} size={14} />
              <span>{label}</span>
            </div>
            <button className="icon-ghost" aria-label={`Open ${label} details`}>
              <AppIcon name="more2Fill" size={14} />
            </button>
          </div>
          <div className="metric-body">
            <div className="metric-value">
              {mainValue}
              {subValue && <span className="metric-value-sub">{subValue}</span>}
            </div>
            <div className="metric-foot">
              <span>{comparison}</span>
              <span className={`delta-pill ${tone}`}>{delta}</span>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
