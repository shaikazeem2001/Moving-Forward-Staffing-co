import { forwardRef } from "react";
import { cn } from "../../lib/cn";
import Field from "./Field";
import Spinner from "./Spinner";
import styles from "./Input.module.css";

/** Text input with label, hint, error, optional left icon and loading spinner. */
const Input = forwardRef(function Input(
  { id, label, hint, error, required, loading, icon: Icon, className, disabled, ...rest },
  ref
) {
  return (
    <Field id={id} label={label} hint={hint} error={error} required={required}>
      {(f) => (
        <div className={cn(styles.control, f.invalid && styles.invalid, disabled && styles.disabled, className)}>
          {Icon && <Icon size={16} className={styles.icon} aria-hidden="true" />}
          <input
            ref={ref}
            id={f.id}
            className={styles.input}
            disabled={disabled}
            aria-invalid={f.invalid || undefined}
            aria-describedby={f.describedBy}
            aria-required={required || undefined}
            aria-busy={loading || undefined}
            {...rest}
          />
          {loading && <Spinner />}
        </div>
      )}
    </Field>
  );
});

export default Input;
