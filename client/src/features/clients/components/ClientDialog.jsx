import { useState } from "react";
import { Button, Dialog, Input, Select } from "../../../components/ui";
import { useWorkspace } from "../../directory/workspaceCtx";
import { CLIENT_COLORS } from "../../../lib/format";
import { errorMessage } from "../../../services/http";

const STATUSES = [{ value: "active", label: "Active" }, { value: "paused", label: "Paused" }, { value: "archived", label: "Archived" }];

// Create/edit a client. Mount only while open.
export default function ClientDialog({ client, onClose, onSaved }) {
  const ws = useWorkspace();
  const [form, setForm] = useState({ name: client?.name ?? "", status: client?.status ?? "active", color: client?.color ?? CLIENT_COLORS[ws.clients.length % CLIENT_COLORS.length], assignedTo: client?.assignedTo ?? "" });
  const [error, setError] = useState("");
  const [nameError, setNameError] = useState("");
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const staff = ws.users.filter((u) => u.role !== "owner" && u.status === "active");

  const submit = async (e) => {
    e?.preventDefault();
    if (!form.name.trim()) { setNameError("Name is required"); return; }
    setNameError(""); setSaving(true); setError("");
    try {
      const data = { ...form, name: form.name.trim(), assignedTo: form.assignedTo || null };
      if (client) { await ws.editClient(client._id, data, `Updated client details`); onSaved?.(client); }
      else { const c = await ws.addClient(data); onSaved?.(c); }
      onClose();
    } catch (err) { setError(errorMessage(err, "Could not save the client")); } finally { setSaving(false); }
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()} title={client ? "Edit client" : "New client"} error={error}
      footer={<><Button onClick={onClose}>Cancel</Button><Button variant="primary" loading={saving} onClick={submit}>{client ? "Save" : "Create client"}</Button></>}>
      <form onSubmit={submit} style={{ display: "grid", gap: "var(--space-3)" }} noValidate>
        <Input label="Name" required value={form.name} onChange={set("name")} error={nameError} autoFocus />
        <Select label="Assigned to" value={form.assignedTo} onChange={set("assignedTo")} placeholder="Unassigned" options={staff.map((u) => ({ value: u._id, label: `${u.username} (${u.role})` }))} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-3)" }}>
          <Select label="Status" value={form.status} onChange={set("status")} options={STATUSES} />
          <Select label="Color" value={form.color} onChange={set("color")} options={CLIENT_COLORS.map((c) => ({ value: c, label: c[0].toUpperCase() + c.slice(1) }))} />
        </div>
        <button type="submit" hidden />
      </form>
    </Dialog>
  );
}
