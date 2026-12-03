import { useState } from "react";
import { Button, Dialog, Input, Select, Textarea } from "../../../components/ui";
import { useWorkspace } from "../../directory/workspaceCtx";
import { can } from "../../../lib/permissions";
import { PRIORITIES, TASK_STATUSES, fromDateInput, statusLabel, toDateInput } from "../../../lib/format";
import { errorMessage } from "../../../services/http";

/**
 * Create or edit a task. Mount it only while open (state starts fresh each time).
 * Owners/managers edit everything; employees can only change the status of their own task.
 */
export default function TaskDialog({ task, defaults = {}, onClose }) {
  const ws = useWorkspace();
  const full = can.assignTasks(ws.me.role);
  const editing = Boolean(task);
  const [form, setForm] = useState({
    title: task?.title ?? "", description: task?.description ?? "",
    clientId: task?.clientId ?? defaults.clientId ?? "", assignedTo: task?.assignedTo ?? defaults.assignedTo ?? "",
    status: task?.status ?? "todo", priority: task?.priority ?? "medium", dueDate: toDateInput(task?.dueDate),
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const locked = editing && !full; // employee

  const assignees = ws.users.filter((u) => u.role !== "owner" && (u.status === "active" || u._id === task?.assignedTo));

  const submit = async (e) => {
    e?.preventDefault();
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.clientId) errs.clientId = "Choose a client";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSaving(true); setFormError("");
    try {
      if (!editing) {
        await ws.addTask({ ...form, title: form.title.trim(), assignedTo: form.assignedTo || null, dueDate: fromDateInput(form.dueDate) });
      } else if (locked) {
        if (form.status !== task.status) await ws.editTask(task._id, { status: form.status }, `Moved "${task.title}" to ${statusLabel(form.status)}`);
      } else {
        await ws.editTask(task._id, { ...form, title: form.title.trim(), assignedTo: form.assignedTo || null, dueDate: fromDateInput(form.dueDate) }, `Updated task "${form.title.trim()}"`);
      }
      onClose();
    } catch (err) { setFormError(errorMessage(err, "Could not save the task")); } finally { setSaving(false); }
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()} title={editing ? "Edit task" : "New task"}
      description={locked ? "You can update the status of your own tasks." : undefined} error={formError}
      footer={<><Button onClick={onClose}>Cancel</Button><Button variant="primary" loading={saving} onClick={submit}>{editing ? "Save" : "Create task"}</Button></>}>
      <form onSubmit={submit} style={{ display: "grid", gap: "var(--space-3)" }} noValidate>
        <Input label="Title" required value={form.title} onChange={set("title")} error={errors.title} disabled={locked} autoFocus={!locked} />
        <Textarea label="Description" value={form.description} onChange={set("description")} disabled={locked} />
        <Select label="Client" required value={form.clientId} onChange={set("clientId")} error={errors.clientId} disabled={locked || Boolean(defaults.clientId && !editing)}
          placeholder="Choose a client" options={ws.clients.map((c) => ({ value: c._id, label: c.name }))} emptyText="No clients available" />
        <Select label="Assignee" value={form.assignedTo} onChange={set("assignedTo")} disabled={locked} placeholder="Unassigned"
          options={assignees.map((u) => ({ value: u._id, label: `${u.username} (${u.role})${u.status === "inactive" ? " – inactive" : ""}` }))} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-3)" }}>
          <Select label="Status" value={form.status} onChange={set("status")} options={TASK_STATUSES} />
          <Select label="Priority" value={form.priority} onChange={set("priority")} options={PRIORITIES} disabled={locked} />
        </div>
        <Input label="Due date" type="date" value={form.dueDate} onChange={set("dueDate")} disabled={locked} />
        <button type="submit" hidden />
      </form>
    </Dialog>
  );
}
