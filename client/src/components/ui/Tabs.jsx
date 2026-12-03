import * as T from "@radix-ui/react-tabs";
import { cn } from "../../lib/cn";
import styles from "./Tabs.module.css";

// Wraps Radix Tabs: arrow keys, Home/End, roving focus and ARIA come from Radix.
export function Tabs({ className, ...props }) {
  return <T.Root className={cn(styles.root, className)} {...props} />;
}
// `label` becomes aria-label for the tablist (screen readers announce it).
export function TabsList({ label, className, ...props }) {
  return <T.List aria-label={label} className={cn(styles.list, className)} {...props} />;
}
export function TabsTrigger({ className, ...props }) {
  return <T.Trigger className={cn(styles.trigger, className)} {...props} />;
}
export function TabsContent({ className, ...props }) {
  return <T.Content className={cn(styles.content, className)} {...props} />;
}
