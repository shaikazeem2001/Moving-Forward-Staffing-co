import { useCountUp } from "../../lib/useCountUp";
import styles from "./KpiCard.module.css";

// color: lilac | peach | sky | mint | butter | rose (pastel card, like the reference). tone overrides it when something needs attention:
// danger -> rose, warning -> butter, success -> mint. Without either the card is plain white.
const TONE_COLOR = { danger: "rose", warning: "butter", success: "mint" };

export default function KpiCard({ label, value, hint, icon: Icon, tone = "neutral", color, loading }) {
  const shown = useCountUp(loading ? 0 : value);
  const c = TONE_COLOR[tone] || color;
  return (
    <div className={`${styles.card} ${c ? styles[c] : ""}`}>
      <div className={styles.top}>
        {Icon && <span className={styles.badge}><Icon size={16} aria-hidden="true" /></span>}
        <span className={styles.label}>{label}</span>
      </div>
      <div className={styles.value} aria-busy={loading || undefined}>
        {/* animated number is hidden from screen readers; they get the final value */}
        {loading ? "–" : <><span aria-hidden="true">{shown}</span><span className="visually-hidden">{value}</span></>}
      </div>
      {hint && <div className={styles.hint}>{hint}</div>}
    </div>
  );
}
