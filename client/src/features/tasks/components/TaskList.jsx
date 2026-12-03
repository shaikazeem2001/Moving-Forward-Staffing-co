import { CheckCircle2, Pencil, ListChecks } from "lucide-react";
import { Avatar, Badge, DropdownItem } from "../../../components/ui";
import DataTable from "../../../components/data/DataTable";
import EmptyState from "../../../components/data/EmptyState";
import { useWorkspace } from "../../directory/workspaceCtx";
import { dotColor, formatDate, isOverdue, priorityMeta, statusLabel } from "../../../lib/format";

const statusVariant = { todo: "neutral", in_progress: "accent", in_review: "info", done: "success" };
const PRIORITY_RANK = { low: 0, medium: 1, high: 2, urgent: 3 };

export default function TaskList({ tasks, onOpen, showClient = true, empty }) {
  const ws = useWorkspace();
  const client = (t) => ws.clients.find((c) => c._id === t.clientId);
  const columns = [
    { key: "title", header: "Task", sortable: true, render: (t) => <span style={{ fontWeight: "var(--weight-medium)" }}>{t.title}</span> },
    ...(showClient ? [{ key: "client", header: "Client", sortable: true, accessor: (t) => client(t)?.name || "", render: (t) => { const c = client(t); return c ? <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><span style={{ width: 8, height: 8, borderRadius: 9999, background: dotColor(c.color) }} aria-hidden="true" />{c.name}</span> : "–"; } }] : []),
    { key: "assignee", header: "Assignee", sortable: true, accessor: (t) => ws.userById.get(t.assignedTo)?.username || "zzz", render: (t) => { const u = ws.userById.get(t.assignedTo); return u ? <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><Avatar name={u.username} size="sm" />{u.username}</span> : <span style={{ color: "var(--color-text-muted)" }}>Unassigned</span>; } },
    { key: "priority", header: "Priority", sortable: true, accessor: (t) => PRIORITY_RANK[t.priority], render: (t) => { const p = priorityMeta(t.priority); return <Badge variant={p.badge}>{p.label}</Badge>; } },
    { key: "status", header: "Status", sortable: true, render: (t) => <Badge variant={statusVariant[t.status]} dot>{statusLabel(t.status)}</Badge> },
    { key: "dueDate", header: "Due", sortable: true, render: (t) => <span style={isOverdue(t) ? { color: "var(--color-danger-ink)", fontWeight: "var(--weight-medium)" } : undefined}>{isOverdue(t) ? "Overdue · " : ""}{formatDate(t.dueDate)}</span> },
  ];
  return (
    <DataTable columns={columns} rows={tasks} caption="Tasks" searchLabel="Search tasks" pageSize={10} loading={ws.loading}
      searchText={(t) => `${t.title} ${client(t)?.name || ""} ${ws.userById.get(t.assignedTo)?.username || ""}`}
      onRowClick={onOpen}
      rowActions={(t) => [
        <DropdownItem key="edit" icon={Pencil} onSelect={() => onOpen(t)}>Open</DropdownItem>,
        t.status !== "done" && <DropdownItem key="done" icon={CheckCircle2} onSelect={() => ws.editTask(t._id, { status: "done" }, `Marked "${t.title}" done`)}>Mark done</DropdownItem>,
      ].filter(Boolean)}
      empty={empty || <EmptyState icon={ListChecks} title="No tasks" description="Tasks assigned to you will show up here." />} />
  );
}
