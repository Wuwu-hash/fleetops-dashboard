import { useEffect, useState } from "react";

export function MobileGate({ children }: { children: React.ReactNode }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  if (!isMobile) return <>{children}</>;

  return (
    <div style={{
      minHeight: "100dvh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "#060405",
      padding: "32px 24px",
      textAlign: "center",
      gap: "20px",
    }}>
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="4" width="36" height="28" rx="3" stroke="#5B5B5B" strokeWidth="2.5"/>
        <rect x="16" y="36" width="16" height="2.5" rx="1.25" fill="#5B5B5B"/>
        <circle cx="24" cy="41.5" r="1.5" fill="#5B5B5B"/>
        <rect x="10" y="8" width="28" height="20" rx="1.5" fill="#1A1A1F"/>
      </svg>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <p style={{
          color: "#FFFFFF",
          fontSize: "20px",
          fontWeight: 600,
          fontFamily: "Inter, system-ui, sans-serif",
          margin: 0,
          lineHeight: 1.3,
        }}>
          Best viewed on desktop
        </p>
        <p style={{
          color: "#8A8A8A",
          fontSize: "14px",
          fontFamily: "Inter, system-ui, sans-serif",
          margin: 0,
          lineHeight: 1.6,
          maxWidth: "280px",
        }}>
          The Fleetops dashboard is optimised for larger screens. Open it on a laptop or desktop for the full experience.
        </p>
      </div>
    </div>
  );
}
