import { useEffect, useState } from "react";

// Animates a number from 0 to `target` (expo-out). Instant when the user prefers reduced motion.
export function useCountUp(target, duration = 800) {
  const numeric = typeof target === "number" && Number.isFinite(target);
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!numeric) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { const id = requestAnimationFrame(() => setValue(target)); return () => cancelAnimationFrame(id); }
    let raf; const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (t === 1 ? 1 : 1 - 2 ** (-10 * t))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, numeric]);
  return numeric ? value : target;
}
