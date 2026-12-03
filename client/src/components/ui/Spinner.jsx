import { Loader2 } from "lucide-react";
import styles from "./Spinner.module.css";

// Decorative: the parent announces busy state with aria-busy.
export default function Spinner({ size = 16 }) {
  return <Loader2 className={styles.spinner} size={size} aria-hidden="true" />;
}
