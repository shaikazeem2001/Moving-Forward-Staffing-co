import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Users } from "lucide-react";
import PageHeader from "../components/layout/PageHeader";
import DataTable from "../components/data/DataTable";
import EmptyState from "../components/data/EmptyState";
import { Avatar, Button, Select } from "../components/ui";
import { RoleBadge, StatusBadge } from "../features/users/components/UserBadges";
import AddPersonDialog from "../features/users/components/AddPersonDialog";
import { usePersonActions } from "../features/users/hooks/usePersonActions";
import { useWorkspace } from "../features/directory/workspaceCtx";
import { can } from "../lib/permissions";
import { formatDate } from "../lib/format";

export default function PeoplePage() {
  const ws = useWorkspace();
  const navigate = useNavigate();
  const { actionsFor, dialogs, banner } = usePersonActions();
  const [adding, setAdding] = useState(false);
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const owner = ws.me.role === "owner";

  const rows = useMemo(() => ws.users.filter((u) => (owner || u._id !== ws.me.id) && (!role || u.role === role) && (!status || u.status === status)), [ws.users, ws.me.id, owner, role, status]);
  const openTasks = (u) => ws.tasks.filter((t) => t.assignedTo === u._id && t.status !== "done").length;
  const clientCount = (u) => ws.clients.filter((c) => c.assignedTo === u._id).length;

  const columns = [
    { key: "username", header: "Person", sortable: true, render: (u) => (
      <span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
        <Avatar name={u.username} />
        <span><span style={{ display: "block", fontWeight: "var(--weight-medium)" }}>{u.username}{u._id === ws.me.id && " (you)"}</span><span style={{ color: "var(--color-text-secondary)", fontSize: "var(--text-xs)" }}>{u.email}</span></span>
      </span>) },
    { key: "role", header: "Role", sortable: true, render: (u) => <RoleBadge role={u.role} /> },
    { key: "status", header: "Status", sortable: true, render: (u) => <StatusBadge status={u.status} /> },
    { key: "manager", header: "Manager", sortable: true, accessor: (u) => ws.userById.get(u.managerId)?.username || "", render: (u) => ws.userById.get(u.managerId)?.username || <span style={{ color: "var(--color-text-muted)" }}>{u.role === "employee" ? "None" : "–"}</span> },
    { key: "open", header: "Open tasks", sortable: true, accessor: openTasks, render: openTasks, align: "right" },
    { key: "clients", header: "Clients", sortable: true, accessor: clientCount, render: clientCount, align: "right" },
    { key: "createdAt", header: "Joined", sortable: true, render: (u) => formatDate(u.createdAt) },
  ];

  return (
    <>
      <PageHeader title={owner ? "People" : "My team"} description={owner ? "Everyone in the company. Open a person to manage their responsibilities." : "Employees who report to you."}
        actions={can.createEmployee(ws.me.role) && <Button variant="primary" onClick={() => setAdding(true)}><Plus size={16} aria-hidden="true" /> {owner ? "Add person" : "Add employee"}</Button>} />
      {banner}
      <DataTable columns={columns} rows={rows} caption="People" searchLabel="Search people" loading={ws.loading} error={ws.error} onRetry={ws.reload}
        searchText={(u) => `${u.username} ${u.email} ${u.role}`}
        onRowClick={owner ? (u) => navigate(`/people/${u._id}`) : undefined}
        rowActions={owner ? actionsFor : undefined}
        toolbar={owner && <>
          <Select aria-label="Filter by role" value={role} onChange={(e) => setRole(e.target.value)} placeholder="All roles" options={[{ value: "owner", label: "Owner" }, { value: "manager", label: "Manager" }, { value: "employee", label: "Employee" }]} />
          <Select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)} placeholder="Any status" options={[{ value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }]} />
        </>}
        empty={<EmptyState icon={Users} title="No people found" description={owner ? "Try changing the filters, or add someone." : "Add your first employee to build your team."}
          action={can.createEmployee(ws.me.role) && <Button variant="primary" onClick={() => setAdding(true)}>Add {owner ? "person" : "employee"}</Button>} />} />
      {adding && <AddPersonDialog onClose={() => setAdding(false)} />}
      {dialogs}
    </>
  );
}
