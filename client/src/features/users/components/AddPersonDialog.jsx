import { useState } from "react";
import { Button, Dialog, Input, Select } from "../../../components/ui";
import { useWorkspace } from "../../directory/workspaceCtx";
import { can } from "../../../lib/permissions";
import { createUser } from "../api/usersApi";
import { errorMessage } from "../../../services/http";

// Owner can add managers and employees; a manager can only add employees (to their own team).
export default function AddPersonDialog({ onClose }) {
  const ws = useWorkspace();
  const [form, setForm] = useState({ username: "", email: "", password: "", role: "employee", managerId: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const ownerView = can.createManager(ws.me.role);

  const submit = async (e) => {
    e?.preventDefault();
    setSaving(true); setError(""); setFieldErrors({});
    const body = { username: form.username, email: form.email, password: form.password };
    if (ownerView) { body.role = form.role; if (form.role === "employee" && form.managerId) body.managerId = form.managerId; }
    try {
      await createUser(body);
      await ws.reload();
      onClose();
    } catch (err) {
      const list = err.response?.data?.errors;
      if (Array.isArray(list)) setFieldErrors(Object.fromEntries(list.map((x) => [x.field, x.message])));
      else setError(errorMessage(err, "Could not create the account"));
    } finally { setSaving(false); }
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()} title={ownerView ? "Add person" : "Add employee"}
      description="They sign in with this email and the temporary password. Share the password securely." error={error}
      footer={<><Button onClick={onClose}>Cancel</Button><Button variant="primary" loading={saving} onClick={submit}>Create account</Button></>}>
      <form onSubmit={submit} style={{ display: "grid", gap: "var(--space-3)" }} noValidate>
        <Input label="Username" required value={form.username} onChange={set("username")} error={fieldErrors.username} autoFocus hint="3–30 letters, numbers, . - _" />
        <Input label="Email" type="email" required value={form.email} onChange={set("email")} error={fieldErrors.email} />
        <Input label="Temporary password" type="password" required value={form.password} onChange={set("password")} error={fieldErrors.password} hint="At least 8 characters." autoComplete="new-password" />
        {ownerView && <Select label="Role" value={form.role} onChange={set("role")} options={[{ value: "employee", label: "Employee" }, { value: "manager", label: "Manager" }]} />}
        {ownerView && form.role === "employee" && (
          <Select label="Reports to" value={form.managerId} onChange={set("managerId")} placeholder="No manager yet" emptyText="No managers yet"
            options={ws.managers.filter((m) => m.status === "active").map((m) => ({ value: m._id, label: m.username }))} />
        )}
        <button type="submit" hidden />
      </form>
    </Dialog>
  );
}
