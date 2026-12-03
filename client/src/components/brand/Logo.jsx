import { useCallback, useEffect, useId, useRef, useState } from "react";
import { LOGO_PATH, LOGO_VIEWBOX, LOGO_STROKE, LOGO_END } from "./logoPath";
import { cn } from "../../lib/cn";
import styles from "./Logo.module.css";

const WRITE_MS = 1300;
const TAIL = 7;            // comet tail segments
const TAIL_STEP = 0.034;   // length of each tail segment (fraction of the whole stroke)
const easeOutCubic = (t) => 1 - (1 - t) ** 3; // strikes fast, settles at the end

/**
 * Brand mark: your logo as a gold pipe (no background tile).
 * Look: the stroke is stacked layers (dark edge, gold body, light core, specular line) so every bend reads as a tube.
 * Motion: on load and on hover the stroke is "struck" onto the tile by a bright head with a fading comet tail;
 * while idle a metallic sheen sweeps across the gold every 5s and a spark blinks at the end of the stroke every 2s.
 * With prefers-reduced-motion the logo is just drawn, with no animation.
 * decorative: true when the product name is written next to it (hides it from screen readers).
 */
export default function Logo({ size = 56, label = "Logo", decorative = false, className }) {
  const uid = useId().replace(/:/g, "");
  const pipeRef = useRef(null);
  const headRef = useRef(null);
  const tailRef = useRef([]);
  const raf = useRef(0);
  const writingRef = useRef(false);
  const [writing, setWriting] = useState(true); // hides idle effects until the first write has run

  const clearTail = () => tailRef.current.forEach((t) => t && (t.style.opacity = "0"));

  const finish = useCallback(() => {
    writingRef.current = false;
    if (pipeRef.current) pipeRef.current.style.strokeDashoffset = "0";
    if (headRef.current) headRef.current.style.opacity = "0";
    clearTail();
    setWriting(false);
  }, []);

  const write = useCallback(() => {
    const pipe = pipeRef.current, head = headRef.current;
    if (!pipe || writingRef.current) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { finish(); return; }
    writingRef.current = true;
    setWriting(true);
    const geo = pipe.querySelector("path"); // all layers share one geometry
    const total = geo.getTotalLength();
    const t0 = performance.now();
    pipe.style.strokeDashoffset = "1";
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / WRITE_MS);
      const e = easeOutCubic(t);
      pipe.style.strokeDashoffset = String(1 - e);
      const pt = geo.getPointAtLength(e * total);
      head.setAttribute("cx", pt.x); head.setAttribute("cy", pt.y);
      head.style.opacity = t < 1 ? "1" : "0";
      // comet tail: short dashes behind the head, each fainter and thinner than the one in front of it
      tailRef.current.forEach((seg, k) => {
        if (!seg) return;
        let start = e - (k + 1) * TAIL_STEP, len = TAIL_STEP;
        if (start < 0) { len += start; start = 0; }
        if (len <= 0.001 || t >= 1) { seg.style.opacity = "0"; return; }
        seg.style.strokeDasharray = `${len} 3`;
        seg.style.strokeDashoffset = String(-start);
        seg.style.opacity = String(0.95 - k * 0.12);
      });
      if (t < 1) raf.current = requestAnimationFrame(tick); else finish();
    };
    raf.current = requestAnimationFrame(tick);
  }, [finish]);

  useEffect(() => {
    const id = setTimeout(write, 250);
    return () => { clearTimeout(id); cancelAnimationFrame(raf.current); };
  }, [write]);

  const a11y = decorative ? { "aria-hidden": "true" } : { role: "img", "aria-label": label };
  const W = LOGO_STROKE * 1.28; // a fatter stroke than the traced hairline so it reads as a pipe
  const layer = (extra) => <path d={LOGO_PATH} pathLength="1" fill="none" strokeLinecap="round" strokeLinejoin="round" {...extra} />;
  return (
    <span className={cn(styles.logo, className)} style={{ "--size": `${size}px` }} data-writing={writing} onMouseEnter={write}>
      <svg viewBox={LOGO_VIEWBOX} {...a11y}>
        <defs>
          {/* metallic banding: dark - bright - dark across the mark, like polished gold */}
          <linearGradient id={`gold${uid}`} gradientUnits="userSpaceOnUse" x1="176" y1="175" x2="352" y2="326">
            <stop offset="0" style={{ stopColor: "var(--gold-700)" }} />
            <stop offset="0.3" style={{ stopColor: "var(--gold-500)" }} />
            <stop offset="0.5" style={{ stopColor: "var(--gold-300)" }} />
            <stop offset="0.72" style={{ stopColor: "var(--gold-500)" }} />
            <stop offset="1" style={{ stopColor: "var(--gold-700)" }} />
          </linearGradient>
          <linearGradient id={`band${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id={`m${uid}`} maskUnits="userSpaceOnUse" x="100" y="90" width="330" height="330">
            <path d={LOGO_PATH} fill="none" stroke="#fff" strokeWidth={W * 0.95} strokeLinecap="round" strokeLinejoin="round" />
          </mask>
          <filter id={`soft${uid}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4" /></filter>
        </defs>

        {/* faint dark groove so the shape is hinted before the pen draws it */}
        {layer({ stroke: "rgb(74 42 6 / 0.09)", strokeWidth: W })}

        {/* the pipe: all layers share the dash state set on this group (dash properties are inherited) */}
        <g ref={pipeRef} className={styles.pipe}>
          <g transform="translate(0 4)" filter={`url(#soft${uid})`} opacity="0.6">{layer({ stroke: "#1b0d05", strokeWidth: W + 2 })}</g>
          {layer({ stroke: "#4a2a06", strokeWidth: W })}
          <g transform="translate(1.4 2)">{layer({ stroke: "var(--gold-900)", strokeWidth: W * 0.9 })}</g>
          {layer({ stroke: `url(#gold${uid})`, strokeWidth: W * 0.74 })}
          <g transform="translate(-1.8 -2.4)">{layer({ stroke: "var(--gold-300)", strokeWidth: W * 0.4, opacity: 0.95 })}</g>
          <g transform="translate(-3 -4)">{layer({ stroke: "var(--gold-100)", strokeWidth: W * 0.14, opacity: 1 })}</g>
        </g>

        {/* idle: a sheen band sweeps across the metal every 5s (clipped to the pipe) */}
        <g mask={`url(#m${uid})`}>
          <rect className={styles.sheen} x="95" y="90" width="70" height="330" fill={`url(#band${uid})`} />
        </g>

        {/* writing: comet tail + glowing head */}
        {Array.from({ length: TAIL }, (_, k) => (
          <path key={k} ref={(el) => { tailRef.current[k] = el; }} d={LOGO_PATH} pathLength="1" fill="none" strokeLinecap="round" strokeLinejoin="round"
            stroke={k < 2 ? "var(--gold-100)" : k < 4 ? "var(--gold-300)" : "var(--gold-500)"} strokeWidth={W * (0.78 - k * 0.07)} className={styles.tail} />
        ))}
        <circle ref={headRef} r="11" className={styles.head} />

        {/* idle: spark at the end of the stroke every 2s */}
        <g className={styles.spark} transform={`translate(${LOGO_END[0]} ${LOGO_END[1]})`}>
          <path d="M0 -15 L3.2 -3.2 L15 0 L3.2 3.2 L0 15 L-3.2 3.2 L-15 0 L-3.2 -3.2 Z" />
        </g>
      </svg>
    </span>
  );
}
