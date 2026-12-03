import { useMemo, useState } from "react";
import { LayoutList, Columns3, Plus } from "lucide-react";
import { Button, Select } from "../../../components/ui";
import { useWorkspace } from "../../directory/workspaceCtx";
import { can } from "../../../lib/permissions";
import { PRIORITIES } from "../../../lib/format";
import TaskList from "./TaskList";
import TaskBoard from "./TaskBoard";
import TaskDialog from "./TaskDialog";
import styles from "./TasksView.module.css";

// List/Board toggle + filters + "New task". Used on the Tasks page and inside a client page (clientId set).
export default function TasksView({ tasks, clientId }) {
  const ws = useWorkspace();
  const [view, setView] = useState(() => { try { return localStorage.getItem("tasks-view") || "board"; } catch { return "board"; } });
  const [assignee, setAssignee] = useState("");
  const [priority, setPriority] = useState("");
  const [dialog, setDialog] = useState(null); // null | { task? }

  const setViewSaved = (v) => { setView(v); try { localStorage.setItem("tasks-view", v); } catch { /* ignore */ } };
  const filtered = useMemo(() => tasks.filter((t) => (!assignee || (assignee === "none" ? !t.assignedTo : t.assignedTo === assignee)) && (!priority || t.priority === priority)), [tasks, assignee, priority]);
  const people = ws.users.filter((u) => u.role !== "owner");

  return (
    <div>
      <div className={styles.bar}>
        <div role="group" aria-label="View" className={styles.toggle}>
          <button type="button" aria-pressed={view === "board"} className={view === "board" ? styles.on : undefined} onClick={() => setViewSaved("board")}><Columns3 size={14} aria-hidden="true" /> Board</button>
          <button type="button" aria-pressed={view === "list"} className={view === "list" ? styles.on : undefined} onClick={() => setViewSaved("list")}><LayoutList size={14} aria-hidden="true" /> List</button>
        </div>
        {ws.me.role !== "employee" && (
          <Select aria-label="Filter by assignee" value={assignee} onChange={(e) => setAssignee(e.target.value)} placeholder="All assignees"
            options={[{ value: "none", label: "Unassigned" }, ...people.map((u) => ({ value: u._id, label: u.username }))]} />
        )}
        <Select aria-label="Filter by priority" value={priority} onChange={(e) => setPriority(e.target.value)} placeholder="All priorities" options={PRIORITIES} />
        <span className={styles.spacer} />
        {can.assignTasks(ws.me.role) && <Button variant="primary" onClick={() => setDialog({})}><Plus size={16} aria-hidden="true" /> New task</Button>}
      </div>
      {view === "board"
        ? <TaskBoard tasks={filtered} showClient={!clientId} onOpen={(task) => setDialog({ task })} />
        : <TaskList tasks={filtered} showClient={!clientId} onOpen={(task) => setDialog({ task })} />}
      {dialog && <TaskDialog task={dialog.task} defaults={{ clientId }} onClose={() => setDialog(null)} />}
    </div>
  );
}
