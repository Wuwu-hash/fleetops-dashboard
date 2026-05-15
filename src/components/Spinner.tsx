const LINES = 8;
const DURATION = 0.8;

export function Spinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      aria-hidden="true"
      className="ns-spinner"
    >
      {Array.from({ length: LINES }).map((_, i) => (
        <line
          key={i}
          x1="7" y1="2.5"
          x2="7" y2="5"
          stroke="#ff9256"
          strokeWidth="1.5"
          strokeLinecap="round"
          transform={`rotate(${i * (360 / LINES)} 7 7)`}
          style={{ animationDelay: `${(-(DURATION - (i / LINES) * DURATION)).toFixed(3)}s` }}
        />
      ))}
    </svg>
  );
}
