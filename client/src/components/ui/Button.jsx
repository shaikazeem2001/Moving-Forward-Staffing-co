import { forwardRef } from "react";
import { cn } from "../../lib/cn";
import Spinner from "./Spinner";
import styles from "./Button.module.css";

/**
 * variant: primary | secondary | ghost | danger     size: sm | md | lg
 * loading: keeps focus and width, blocks clicks, announces aria-busy
 * iconOnly: square button; REQUIRES aria-label (there is no visible text)
 */
const Button = forwardRef(function Button(
  { variant = "secondary", size = "md", loading = false, disabled = false, iconOnly = false,
    type = "button", className, children, onClick, ...rest },
  ref
) {
  if (import.meta.env.DEV && iconOnly && !rest["aria-label"]) {
    console.warn("Button: iconOnly buttons need an aria-label");
  }
  const blocked = loading || disabled;
  return (
    <button
      ref={ref}
      type={type}
      className={cn(styles.button, styles[variant], styles[size], iconOnly && styles.iconOnly, loading && styles.loading, className)}
      disabled={disabled}
      aria-disabled={blocked || undefined}
      aria-busy={loading || undefined}
      onClick={blocked ? (e) => e.preventDefault() : onClick}
      {...rest}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
});

export default Button;
