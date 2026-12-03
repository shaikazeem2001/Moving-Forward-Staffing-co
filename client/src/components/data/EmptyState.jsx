import styles from "./EmptyState.module.css";

// Shown when a list has nothing to show. Always say what to do next.
export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className={styles.empty}>
      {Icon && <Icon size={24} aria-hidden="true" className={styles.icon} />}
      <p className={styles.title}>{title}</p>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
