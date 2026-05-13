import type { ReactNode } from "react";

type DataCardProps = {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function DataCard({
  title,
  action,
  children,
  className = ""
}: DataCardProps) {
  return (
    <section className={`card ${className}`.trim()}>
      <header className="card-header">
        <h3>{title}</h3>
        {action}
      </header>
      <div className="card-body">{children}</div>
    </section>
  );
}
