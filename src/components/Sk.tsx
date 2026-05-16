/** Shared shimmer skeleton shape */
export function Sk({
  w, h, r = 6, circle = false,
}: {
  w: number; h: number; r?: number; circle?: boolean;
}) {
  return (
    <span
      className="sk"
      style={{ width: w, height: h, borderRadius: circle ? "50%" : r, display: "inline-block", flexShrink: 0 }}
    />
  );
}
