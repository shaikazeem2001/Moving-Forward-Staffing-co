import { useEffect, useRef, useState } from "react";

// Tiny data-loading hook: { data, loading, error, reload }.
// Re-runs when `key` changes (callers pass a version string). Ignores results from superseded calls.
export function useAsync(fn, key = "") {
  const [tick, setTick] = useState(0);
  const [result, setResult] = useState({ token: null, data: null, error: null });
  const fnRef = useRef(fn);
  useEffect(() => { fnRef.current = fn; });

  const token = `${key}#${tick}`;
  useEffect(() => {
    let cancelled = false;
    fnRef.current().then(
      (data) => { if (!cancelled) setResult({ token, data, error: null }); },
      (error) => { if (!cancelled) setResult({ token, data: null, error }); }
    );
    return () => { cancelled = true; };
  }, [token]);

  const loading = result.token !== token;
  return { data: result.data, error: loading ? null : result.error, loading, reload: () => setTick((t) => t + 1) };
}
