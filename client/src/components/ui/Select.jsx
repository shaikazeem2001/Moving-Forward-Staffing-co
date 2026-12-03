import { forwardRef } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/cn";
import Field from "./Field";
import styles from "./Select.module.css";

/**
 * Native <select> on purpose: free keyboard support, screen-reader support and mobile pickers.
 * options: [{ value, label, disabled? }]. Empty list -> disabled with emptyText.
 */
const Select = forwardRef(function Select(
  { id, label, hint, error, required, options = [], placeholder, emptyText = "No options available", disabled, className, ...rest },
  ref
) {
  const empty = options.length === 0;
  return (
    <Field id={id} label={label} hint={hint} error={error} required={required}>
      {(f) => (
        <div className={cn(styles.control, f.invalid && styles.invalid, (disabled || empty) && styles.disabled, className)}>
          <select
            ref={ref}
            id={f.id}
            className={styles.select}
            disabled={disabled || empty}
            aria-invalid={f.invalid || undefined}
            aria-describedby={f.describedBy}
            aria-required={required || undefined}
            {...rest}
          >
            {empty && <option value="">{emptyText}</option>}
            {!empty && placeholder && <option value="">{placeholder}</option>}
            {options.map((o) => (
              <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>
            ))}
          </select>
          <ChevronDown size={16} className={styles.chevron} aria-hidden="true" />
        </div>
      )}
    </Field>
  );
});

export default Select;
