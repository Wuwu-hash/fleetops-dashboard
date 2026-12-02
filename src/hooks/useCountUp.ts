import { useState, useEffect, useRef } from "react";

function zeroed(raw: string): string {
  return raw.replace(/[\d,]+(\.\d+)?/, (m) => {
    const decimals = m.includes(".") ? m.split(".")[1].length : 0;
    return decimals > 0 ? (0).toFixed(decimals) : "0";
  });
}

function format(raw: string, val: number): string {
  return raw.replace(/[\d,]+(\.\d+)?/, (m) => {
    const hasComma = m.includes(",");
    const decimals = m.includes(".") ? m.split(".")[1].length : 0;
    if (decimals > 0) return val.toFixed(decimals);
    const rounded = Math.round(val);
    return hasComma ? rounded.toLocaleString() : String(rounded);
  });
}

export function useCountUp(raw: string, duration = 700): string {
  const [display, setDisplay] = useState(() => zeroed(raw));
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const hasNumber = /\d/.test(raw);
    if (!hasNumber) { setDisplay(raw); return; }

    // Extract the target number
    const numMatch = raw.match(/[\d,]+(\.\d+)?/);
    if (!numMatch) { setDisplay(raw); return; }
    const target = parseFloat(numMatch[0].replace(/,/g, ""));
    if (isNaN(target)) { setDisplay(raw); return; }

    setDisplay(zeroed(raw));
    const startTime = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - startTime) / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(format(raw, target * eased));
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [raw, duration]);

  return display;
}
