import { cn } from "../../lib/cn";
import styles from "./Badge.module.css";

// variant: neutral | accent | success | warning | danger | info.  dot adds a colored dot before the text.
// Color is never the only signal: always pass readable text as children.
export default function Badge({ variant = "neutral", dot = false, className, children }) {
  return (
    <span className={cn(styles.badge, styles[variant], className)}>
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </span>
  );
}
