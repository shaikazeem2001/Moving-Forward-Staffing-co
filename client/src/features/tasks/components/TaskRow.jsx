import { CheckCircle2 } from "lucide-react";
import { Badge, Button } from "../../../components/ui";
import { useWorkspace } from "../../directory/workspaceCtx";
import { dotColor, formatDate, isOverdue, priorityMeta } from "../../../lib/format";
import styles from "./TaskRow.module.css";

// Compact task line for dashboards: open on click, mark done in one tap.
export default function TaskRow({ task, onOpen }) {
  const ws = useWorkspace();
  const client = ws.clients.find((c) => c._id === task.clientId);
  const pr = priorityMeta(task.priority);
  return (
    <li className={styles.row}>
      <Button iconOnly size="sm" variant="ghost" aria-label={`Mark "${task.title}" done`} disabled={task.status === "done"}
        onClick={() => ws.editTask(task._id, { status: "done" }, `Marked "${task.title}" done`)}><CheckCircle2 size={16} aria-hidden="true" /></Button>
      <button type="button" className={styles.title} onClick={() => onOpen(task)}>{task.title}</button>
      {client && <span className={styles.client}><span className={styles.dot} style={{ background: dotColor(client.color) }} aria-hidden="true" />{client.name}</span>}
      <Badge variant={pr.badge}>{pr.label}</Badge>
      <span className={isOverdue(task) ? styles.overdue : styles.due}>{formatDate(task.dueDate)}</span>
    </li>
  );
}
