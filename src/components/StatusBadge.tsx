type StatusBadgeProps = {
  label: "In transit" | "Delayed" | "Idle" | "Upcoming";
};

export function StatusBadge({ label }: StatusBadgeProps) {
  const toneClass =
    label === "In transit"
      ? "badge badge-success"
      : label === "Delayed"
        ? "badge badge-danger"
        : label === "Idle"
          ? "badge badge-warning"
          : "badge badge-neutral";

  return <span className={toneClass}>{label}</span>;
}
