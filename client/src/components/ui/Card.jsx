import { cn } from "../../lib/cn";
import styles from "./Card.module.css";

// Surface with a 1px border (no shadow). interactive = hover/focus styling; render it as <a> or <button> via `as`.
export function Card({ as: Tag = "div", interactive = false, className, ...rest }) {
  return <Tag className={cn(styles.card, interactive && styles.interactive, className)} {...rest} />;
}

export function CardHeader({ title, description, actions }) {
  return (
    <div className={styles.header}>
      <div>
        <h3 className={styles.title}>{title}</h3>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}

export function CardBody({ className, ...rest }) {
  return <div className={cn(styles.body, className)} {...rest} />;
}
