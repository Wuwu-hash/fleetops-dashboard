import { useEffect, useRef, useState, useCallback } from "react";
import closeIcon from "../../assets/icons/close-regular.svg";

export type ToastVariant = "success";

type Props = {
  message: string;
  onDone: () => void;
  variant?: ToastVariant;
  duration?: number;
};

const reducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Toast({ message, onDone, variant = "success", duration = 4000 }: Props) {
  const effectiveDuration = reducedMotion ? 7000 : duration;
  const [exiting, setExiting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();
  const exitRef  = useRef<ReturnType<typeof setTimeout>>();

  const leave = useCallback(() => {
    clearTimeout(timerRef.current);
    setExiting(true);
    exitRef.current = setTimeout(onDone, 220);
  }, [onDone]);

  const startTimer = useCallback(() => {
    timerRef.current = setTimeout(leave, effectiveDuration);
  }, [leave, effectiveDuration]);

  const pauseTimer = () => clearTimeout(timerRef.current);
  const resumeTimer = () => startTimer();

  useEffect(() => {
    startTimer();
    return () => {
      clearTimeout(timerRef.current);
      clearTimeout(exitRef.current);
    };
  }, [startTimer]);

  return (
    <div
      className={`toast${exiting ? " toast--exit" : ""}`}
      role="status"
      aria-live="polite"
      onMouseEnter={pauseTimer}
      onMouseLeave={resumeTimer}
    >
      {/* Success icon */}
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className="toast-icon">
        <circle cx="9" cy="9" r="9" fill="#2EA043" />
        <path d="M5.5 9.5L7.5 11.5L12.5 6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <span className="toast-message">{message}</span>

      <button
        type="button"
        className="toast-close"
        onClick={leave}
        aria-label="Dismiss notification"
      >
        <img src={closeIcon} alt="" aria-hidden="true" width={14} height={14} />
      </button>
    </div>
  );
}
