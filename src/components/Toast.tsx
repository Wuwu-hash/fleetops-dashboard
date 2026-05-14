import { useEffect, useState } from "react";

type Props = {
  message: string;
  onDone: () => void;
  duration?: number;
};

export function Toast({ message, onDone, duration = 3000 }: Props) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hide = setTimeout(() => setVisible(false), duration - 300);
    const done = setTimeout(onDone, duration);
    return () => { clearTimeout(hide); clearTimeout(done); };
  }, [duration, onDone]);

  return (
    <div className={`toast${visible ? " toast--visible" : " toast--hidden"}`} role="status" aria-live="polite">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="7" fill="#22c55e" />
        <path d="M5 8.5L7 10.5L11 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {message}
    </div>
  );
}
