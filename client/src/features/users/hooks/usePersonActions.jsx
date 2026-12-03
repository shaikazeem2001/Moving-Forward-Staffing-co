import { useState } from "react";
import { UserCog, Users, UserX, UserCheck, X } from "lucide-react";
import { Button, DropdownItem } from "../../../components/ui";
import ActionDialog from "../components/ActionDialog";
import { useWorkspace } from "../../directory/workspaceCtx";
import { can } from "../../../lib/permissions";

// Shared by the People list and the Person page: menu items + the dialogs they open + a notice banner.
export function usePersonActions() {
  const ws = useWorkspace();
  const [modal, setModal] = useState(null);
  const [notice, setNotice] = useState("");

  const actionsFor = (u) => {
    if (!can.manageAccounts(ws.me.role) || u._id === ws.me.id || u.role === "owner") return [];
    return [
      <DropdownItem key="role" icon={UserCog} onSelect={() => setModal({ type: "role", user: u })}>{u.role === "manager" ? "Demote to employee" : "Promote to manager"}</DropdownItem>,
      u.role === "employee" && <DropdownItem key="mgr" icon={Users} onSelect={() => setModal({ type: "manager", user: u })}>Assign manager</DropdownItem>,
      u.status === "active"
        ? <DropdownItem key="st" icon={UserX} danger onSelect={() => setModal({ type: "status", user: u })}>Deactivate</DropdownItem>
        : <DropdownItem key="st" icon={UserCheck} onSelect={() => setModal({ type: "status", user: u })}>Reactivate</DropdownItem>,
    ].filter(Boolean);
  };

  const banner = notice && (
    <div role="status" style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16, padding: "12px 16px", borderRadius: 8, background: "var(--color-warning-subtle)", color: "var(--color-warning-ink)" }}>
      <span style={{ flex: 1 }}>{notice}</span>
      <Button iconOnly size="sm" variant="ghost" aria-label="Dismiss" onClick={() => setNotice("")}><X size={16} aria-hidden="true" /></Button>
    </div>
  );
  const dialogs = modal && <ActionDialog modal={modal} onClose={() => setModal(null)} onNotice={setNotice} />;
  return { actionsFor, dialogs, banner };
}
