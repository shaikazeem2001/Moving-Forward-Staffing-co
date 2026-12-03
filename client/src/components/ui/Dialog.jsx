import * as D from "@radix-ui/react-dialog";
import { X, AlertCircle } from "lucide-react";
import styles from "./Dialog.module.css";

/**
 * Modal dialog. Radix handles focus trap, Esc to close, scroll lock, and returning focus to the trigger.
 * Props: open/onOpenChange (controlled), trigger (optional element), title (required for a11y),
 * description, error (shows a banner for failed submits), footer (buttons).
 */
export default function Dialog({ open, onOpenChange, trigger, title, description, error, footer, children }) {
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <D.Trigger asChild>{trigger}</D.Trigger>}
      <D.Portal>
        <D.Overlay className={styles.overlay} />
        <D.Content className={styles.content} {...(description ? {} : { "aria-describedby": undefined })}>
          <div className={styles.header}>
            <div>
              <D.Title className={styles.title}>{title}</D.Title>
              {description && <D.Description className={styles.description}>{description}</D.Description>}
            </div>
            <D.Close className={styles.close} aria-label="Close"><X size={16} aria-hidden="true" /></D.Close>
          </div>
          {error && (
            <p className={styles.error} role="alert"><AlertCircle size={16} aria-hidden="true" /> {error}</p>
          )}
          <div className={styles.body}>{children}</div>
          {footer && <div className={styles.footer}>{footer}</div>}
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
