import { Children } from "react";
import * as M from "@radix-ui/react-dropdown-menu";
import { cn } from "../../lib/cn";
import styles from "./DropdownMenu.module.css";

// modal={false}: a menu button does not need to hide the page from screen readers (Tab just closes it) and avoids scrollbar layout shift.
// trigger = a single element (usually <Button>); Radix adds aria-haspopup / aria-expanded and arrow-key navigation.
export function DropdownMenu({ trigger, children, align = "end" }) {
  return (
    <M.Root modal={false}>
      <M.Trigger asChild>{trigger}</M.Trigger>
      <M.Portal>
        <M.Content className={styles.content} align={align} sideOffset={4}>
          {Children.count(children) === 0 ? <M.Item className={styles.item} disabled>No actions available</M.Item> : children}
        </M.Content>
      </M.Portal>
    </M.Root>
  );
}

// danger: destructive action styling. onSelect fires for click and Enter/Space.
export function DropdownItem({ icon: Icon, danger = false, className, children, ...rest }) {
  return (
    <M.Item className={cn(styles.item, danger && styles.danger, className)} {...rest}>
      {Icon && <Icon size={16} aria-hidden="true" />}
      {children}
    </M.Item>
  );
}

export const DropdownSeparator = () => <M.Separator className={styles.separator} />;
export const DropdownLabel = ({ children }) => <M.Label className={styles.label}>{children}</M.Label>;
