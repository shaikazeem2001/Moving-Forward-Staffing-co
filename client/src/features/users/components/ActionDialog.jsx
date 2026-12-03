import { useState } from "react";
import { Button, Dialog, Select } from "../../../components/ui";
import { useWorkspace } from "../../directory/workspaceCtx";
import { setManager, setRole, setStatus } from "../api/usersApi";
import { errorMessage } from "../../../services/http";

export default function ActionDialog({ modal, onClose, onNotice }) {
  const ws = useWorkspace();
  const { type, user } = modal;
  const [value, setValue] = useState(type === "role" ? (user.role === "manager" ? "employee" : "manager") : (user.managerId || ""));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = async () => {
    setBusy(true); setError("");
    try {
      if (type === "role") await setRole(user._id, value);
      else if (type === "manager") await setManager(user._id, value || null);
      else {
        const res = await setStatus(user._id, user.status === "active" ? "inactive" : "active");
        if (res.activeReports > 0) onNotice(`${user.username} was deactivated, but ${res.activeReports} employee(s) still report to them. Assign those employees to another manager.`);
      }
      await ws.reload();
      onClose();
    } catch (err) { setError(errorMessage(err, "Something went wrong")); } finally { setBusy(false); }
  };

  const deactivating = type === "status" && user.status === "active";
  const title = type === "role" ? `Change role for ${user.username}` : type === "manager" ? `Assign manager for ${user.username}` : deactivating ? `Deactivate ${user.username}?` : `Reactivate ${user.username}?`;
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()} title={title} error={error}
      description={type === "status" ? (deactivating ? "They will be signed out immediately and cannot log in. Their clients, tasks and history are kept. You can reactivate them later." : "They will be able to log in again.") : undefined}
      footer={<><Button onClick={onClose}>Cancel</Button><Button variant={deactivating ? "danger" : "primary"} loading={busy} onClick={run}>{type === "status" ? (deactivating ? "Deactivate" : "Reactivate") : "Save"}</Button></>}>
      {type === "role" && <Select label="New role" value={value} onChange={(e) => setValue(e.target.value)} options={[{ value: "employee", label: "Employee" }, { value: "manager", label: "Manager" }]}
        hint={user.role === "manager" ? "A manager with an active team cannot be demoted. Reassign the team first." : "Promoting removes them from their current team."} />}
      {type === "manager" && <Select label="Manager" value={value} onChange={(e) => setValue(e.target.value)} placeholder="No manager" emptyText="No managers yet"
        options={ws.managers.filter((m) => m.status === "active").map((m) => ({ value: m._id, label: m.username }))} />}
    </Dialog>
  );
}
