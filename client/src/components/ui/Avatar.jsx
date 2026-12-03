import { useState } from "react";
import { cn } from "../../lib/cn";
import styles from "./Avatar.module.css";

function initials(name = "") {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

// size: sm | md | lg.  Falls back to initials when there is no image or it fails to load.
export default function Avatar({ name, src, size = "md", className }) {
  const [failed, setFailed] = useState(false);
  const showImage = src && !failed;
  return (
    <span role="img" aria-label={name || "Unknown user"} className={cn(styles.avatar, styles[size], className)}>
      {showImage ? (
        <img src={src} alt="" className={styles.image} onError={() => setFailed(true)} />
      ) : (
        <span aria-hidden="true">{initials(name)}</span>
      )}
    </span>
  );
}
