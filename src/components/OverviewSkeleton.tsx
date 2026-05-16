import React from "react";

type Props = { exiting?: boolean };

function Sk({ w, h, radius = 6, circle = false }: {
  w: number; h: number; radius?: number; circle?: boolean;
}) {
  return (
    <div
      className="sk"
      style={{
        width: w,
        height: h,
        borderRadius: circle ? "50%" : radius,
        flexShrink: 0,
      }}
    />
  );
}

function SkelCardHeader({ width }: { width: number }) {
  return (
    <div className="card-header">
      <Sk w={width} h={14} />
    </div>
  );
}

function SkelRow({ children }: { children: React.ReactNode }) {
  return <div className="skel-row">{children}</div>;
}

export function OverviewSkeleton({ exiting = false }: Props) {
  return (
    <div
      className={`overview-skeleton${exiting ? " overview-skeleton--exit" : ""}`}
      aria-hidden="true"
    >
      {/* 1. PageIntro skeleton */}
      <div className="skel-page-intro">
        <div className="skel-page-intro-copy">
          <Sk w={180} h={20} radius={6} />
          <div className="skel-banner">
            <Sk w={20} h={20} circle />
            <Sk w={520} h={12} />
          </div>
        </div>
        <div className="skel-page-intro-actions">
          <Sk w={104} h={32} radius={8} />
          <Sk w={116} h={32} radius={8} />
          <Sk w={92}  h={32} radius={8} />
        </div>
      </div>

      {/* 2. KPI cards */}
      <div className="metrics-panel">
        {[0, 1, 2, 3].map((i) => (
          <React.Fragment key={i}>
            <div className="metrics-panel-item">
              <div className="skel-kpi">
                <Sk w={80}  h={11} />
                <Sk w={100} h={24} />
                <Sk w={70}  h={10} />
              </div>
            </div>
            {i < 3 && <div className="metrics-divider" />}
          </React.Fragment>
        ))}
      </div>

      {/* 3. Overview grid */}
      <div className="overview-grid">
        {/* Left panels */}
        <div className="left-panels">

          {/* Today's delivery schedule */}
          <div className="card schedule-card">
            <SkelCardHeader width={160} />
            <div className="card-body skel-card-body">
              {[0, 1, 2].map((i) => (
                <SkelRow key={i}>
                  <Sk w={32} h={32} circle />
                  <div className="skel-row-text">
                    <Sk w={120} h={12} />
                    <Sk w={100} h={10} />
                  </div>
                  <Sk w={60} h={12} />
                </SkelRow>
              ))}
            </div>
          </div>

          {/* Active drivers */}
          <div className="card active-drivers-card">
            <SkelCardHeader width={140} />
            <div className="card-body skel-card-body">
              {[0, 1, 2, 3].map((i) => (
                <SkelRow key={i}>
                  <Sk w={32} h={32} circle />
                  <div className="skel-row-text">
                    <Sk w={120} h={12} />
                    <Sk w={100} h={10} />
                  </div>
                  <Sk w={80} h={12} />
                </SkelRow>
              ))}
            </div>
          </div>

          {/* Upcoming maintenance */}
          <div className="card maintenance-card">
            <SkelCardHeader width={180} />
            <div className="card-body skel-card-body">
              {[0, 1, 2, 3, 4].map((i) => (
                <SkelRow key={i}>
                  <Sk w={44} h={24} radius={4} />
                  <div className="skel-row-text">
                    <Sk w={80}  h={12} />
                    <Sk w={100} h={10} />
                  </div>
                  <Sk w={90} h={12} />
                </SkelRow>
              ))}
            </div>
          </div>
        </div>

        {/* Right panels */}
        <div className="right-panels">

          {/* Map */}
          <div className="card map-card">
            <div className="skel-map-fill" />
          </div>

          {/* Shipment table */}
          <div className="card shipment-card">
            <div className="card-header">
              <Sk w={150} h={14} />
            </div>
            <div className="skel-table-wrap">
              {/* header row */}
              <div className="skel-table-row skel-table-hdr">
                {[80, 70, 100, 120, 90, 70].map((w, i) => (
                  <Sk key={i} w={w} h={12} />
                ))}
              </div>
              {/* 7 data rows */}
              {[0, 1, 2, 3, 4, 5, 6].map((r) => (
                <div key={r} className="skel-table-row">
                  {[80, 70, 100, 120, 90, 70].map((w, i) => (
                    <Sk key={i} w={w} h={12} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
