import * as P from "@radix-ui/react-popover";
import styles from "./Popover.module.css";

// For small interactive panels (filters, quick forms). Unlike a menu it can contain any content.
// `label` is the accessible name of the panel.
export default function Popover({ trigger, label, children, align = "start" }) {
  return (
    <P.Root>
      <P.Trigger asChild>{trigger}</P.Trigger>
      <P.Portal>
        <P.Content className={styles.content} align={align} sideOffset={4} aria-label={label}>
          {children}
        </P.Content>
      </P.Portal>
    </P.Root>
  );
}
