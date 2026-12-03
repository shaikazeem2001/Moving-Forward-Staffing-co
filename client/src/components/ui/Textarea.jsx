import { forwardRef } from "react";
import Field from "./Field";
import styles from "./Textarea.module.css";

const Textarea = forwardRef(function Textarea({ id, label, hint, error, required, rows = 3, ...rest }, ref) {
  return (
    <Field id={id} label={label} hint={hint} error={error} required={required}>
      {(f) => (
        <textarea ref={ref} id={f.id} rows={rows} className={`${styles.textarea} ${f.invalid ? styles.invalid : ""}`}
          aria-invalid={f.invalid || undefined} aria-describedby={f.describedBy} aria-required={required || undefined} {...rest} />
      )}
    </Field>
  );
});
export default Textarea;
