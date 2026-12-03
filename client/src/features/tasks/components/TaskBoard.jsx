import { useState } from "react";
import { MoreHorizontal, Calendar } from "lucide-react";
import { Avatar, Badge, Button, DropdownMenu, DropdownItem, DropdownLabel } from "../../../components/ui";
import { useWorkspace } from "../../directory/workspaceCtx";
import { TASK_STATUSES, dotColor, formatDate, isOverdue, priorityMeta, statusLabel } from "../../../lib/format";
import { errorMessage } from "../../../services/http";
import styles from "./TaskBoard.module.css";

/**
 * Kanban board. Mouse: drag a card to another column. Keyboard/touch: the "Move to" menu on each card
 * (drag and drop alone is not keyboard accessible). Changes are optimistic and roll back on failure.
 */
export default function TaskBoard({ tasks, onOpen, showClient = true }) {
  const ws = useWorkspace();
  const [dragId, setDragId] = useState(null);
  const [overCol, setOverCol] = useState(null);
  const [error, setError] = useState("");

  const move = async (task, status) => {
    if (task.status === status) return;
    setError("");
    try { await ws.editTask(task._id, { status }, `Moved "${task.title}" to ${statusLabel(status)}`); }
    catch (e) { setError(errorMessage(e, "Could not move the task")); }
  };

  return (
    <div>
      {error && <p role="alert" className={styles.error}>{error}</p>}
      <div className={`${styles.board} reveal-children`}>
        {TASK_STATUSES.map((col) => {
          const items = tasks.filter((t) => t.status === col.value);
          return (
            <section key={col.value} aria-label={`${col.label}, ${items.length} tasks`}
              className={`${styles.column} ${overCol === col.value ? styles.over : ""}`}
              onDragOver={(e) => { e.preventDefault(); setOverCol(col.value); }}
              onDragLeave={() => setOverCol((c) => (c === col.value ? null : c))}
              onDrop={(e) => { e.preventDefault(); setOverCol(null); const id = e.dataTransfer.getData("text/plain") || dragId; const t = tasks.find((x) => x._id === id); if (t) move(t, col.value); setDragId(null); }}>
              <h3 className={styles.colHead}>{col.label} <span className={styles.count}>{items.length}</span></h3>
              <ul className={styles.cards}>
                {items.length === 0 && <li className={styles.emptyCol}>No tasks</li>}
                {items.map((t) => {
                  const assignee = ws.userById.get(t.assignedTo);
                  const client = ws.clients.find((c) => c._id === t.clientId);
                  const pr = priorityMeta(t.priority);
                  return (
                    <li key={t._id} className={`${styles.card} ${dragId === t._id ? styles.dragging : ""}`} draggable
                      onDragStart={(e) => { setDragId(t._id); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", t._id); }}
                      onDragEnd={() => { setDragId(null); setOverCol(null); }}>
                      <div className={styles.cardTop}>
                        <button type="button" className={styles.title} onClick={() => onOpen(t)}>{t.title}</button>
                        <DropdownMenu trigger={<Button iconOnly size="sm" variant="ghost" aria-label={`Actions for ${t.title}`}><MoreHorizontal size={16} aria-hidden="true" /></Button>}>
                          <DropdownLabel>Move to</DropdownLabel>
                          {TASK_STATUSES.map((s) => <DropdownItem key={s.value} disabled={s.value === t.status} onSelect={() => move(t, s.value)}>{s.label}</DropdownItem>)}
                        </DropdownMenu>
                      </div>
                      {showClient && client && <div className={styles.client}><span className={styles.dot} style={{ background: dotColor(client.color) }} aria-hidden="true" />{client.name}</div>}
                      <div className={styles.meta}>
                        <Badge variant={pr.badge}>{pr.label}</Badge>
                        {t.dueDate && (
                          <span className={`${styles.due} ${isOverdue(t) ? styles.overdue : ""}`}><Calendar size={12} aria-hidden="true" />{isOverdue(t) ? "Overdue · " : ""}{formatDate(t.dueDate)}</span>
                        )}
                        <span className={styles.spacer} />
                        {assignee ? <Avatar name={assignee.username} size="sm" /> : <span className={styles.unassigned}>Unassigned</span>}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
