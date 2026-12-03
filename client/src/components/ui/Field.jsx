import { useId } from "react";
import { AlertCircle } from "lucide-react";
import styles from "./Field.module.css";

/**
 * Shared label + hint + error wrapper for Input and Select.
 * Passes ids to the control so the label and messages are announced by screen readers.
 */
export default function Field({ id, label, hint, error, required, children }) {
  const auto = useId();
  const controlId = id || auto;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={controlId} className={styles.label}>
          {label}
          {required && <span className={styles.required} aria-hidden="true"> *</span>}
        </label>
      )}
      {children({ id: controlId, describedBy, invalid: Boolean(error) })}
      {hint && !error && <p id={hintId} className={styles.hint}>{hint}</p>}
      {error && (
        <p id={errorId} className={styles.error} role="alert">
          <AlertCircle size={14} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}
