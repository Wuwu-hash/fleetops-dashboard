type StatusBadgeProps = {
  label: "In transit" | "Delayed" | "Idle" | "Upcoming" | "Delivered" | "Cancelled";
};

export function StatusBadge({ label }: StatusBadgeProps) {
  const cls =
    label === "In transit" ? "badge badge-success"
    : label === "Delayed"   ? "badge badge-danger"
    : label === "Idle"      ? "badge badge-warning"
    : label === "Delivered" ? "badge badge-delivered"
    : label === "Cancelled" ? "badge badge-cancelled"
    : "badge badge-upcoming";

  return <span className={cls}>{label}</span>;
}
