import * as T from "@radix-ui/react-tooltip";
import styles from "./Tooltip.module.css";

// Supplementary hint only; shows on hover AND keyboard focus. Never put essential info or actions in it.
// Icon-only buttons still need their own aria-label. Disabled buttons don't fire hover events: wrap them in a <span>.
export default function Tooltip({ content, side = "top", children }) {
  return (
    <T.Provider delayDuration={300} skipDelayDuration={200}>
      <T.Root>
        <T.Trigger asChild>{children}</T.Trigger>
        <T.Portal>
          <T.Content className={styles.content} side={side} sideOffset={6}>{content}</T.Content>
        </T.Portal>
      </T.Root>
    </T.Provider>
  );
}
