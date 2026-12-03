import { cn } from "../../lib/cn";
import styles from "./Skeleton.module.css";

// Placeholder while data loads. Hidden from screen readers; put aria-busy="true" on the loading container instead.
export default function Skeleton({ width = "100%", height = 14, radius, lines, className }) {
  if (lines) {
    return (
      <div className={styles.stack} aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => (
          <span key={i} className={cn(styles.skeleton, className)} style={{ width: i === lines - 1 ? "60%" : "100%", height }} />
        ))}
      </div>
    );
  }
  return <span aria-hidden="true" className={cn(styles.skeleton, className)} style={{ width, height, borderRadius: radius }} />;
}
