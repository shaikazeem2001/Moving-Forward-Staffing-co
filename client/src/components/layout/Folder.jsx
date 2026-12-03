import { useState } from "react";
import { ChevronRight } from "lucide-react";
import styles from "./Folder.module.css";

// Collapsible sidebar group. Open/closed state is remembered per id.
export default function Folder({ id, label, icon: Icon, to, children, defaultOpen = true, level = 0 }) {
  const key = `folder-${id}`;
  const [open, setOpen] = useState(() => { try { const v = localStorage.getItem(key); return v === null ? defaultOpen : v === "1"; } catch { return defaultOpen; } });
  const toggle = () => setOpen((o) => { try { localStorage.setItem(key, o ? "0" : "1"); } catch { /* ignore */ } return !o; });
  return (
    <div>
      <div className={styles.row} style={{ paddingLeft: level * 12 }}>
        <button type="button" className={styles.toggle} aria-expanded={open} aria-controls={`${key}-body`} onClick={toggle} aria-label={`${open ? "Collapse" : "Expand"} ${label}`}>
          <ChevronRight size={14} aria-hidden="true" className={open ? styles.open : undefined} />
        </button>
        {to}
        {!to && <span className={styles.label}>{Icon && <Icon size={16} aria-hidden="true" />}{label}</span>}
      </div>
      {open && <div id={`${key}-body`} className={styles.body}>{children}</div>}
    </div>
  );
}
