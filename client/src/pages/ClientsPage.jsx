import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Briefcase, Plus } from "lucide-react";
import PageHeader from "../components/layout/PageHeader";
import DataTable from "../components/data/DataTable";
import EmptyState from "../components/data/EmptyState";
import { Avatar, Badge, Button } from "../components/ui";
import ClientDialog from "../features/clients/components/ClientDialog";
import { useWorkspace } from "../features/directory/workspaceCtx";
import { can } from "../lib/permissions";
import { dotColor, formatDate } from "../lib/format";

const variant = { active: "success", paused: "warning", archived: "neutral" };

export default function ClientsPage() {
  const ws = useWorkspace();
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);
  const canManage = can.manageClients(ws.me.role);
  const open = (c) => ws.tasks.filter((t) => t.clientId === c._id && t.status !== "done").length;

  const columns = [
    { key: "name", header: "Client", sortable: true, render: (c) => <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: "var(--weight-medium)" }}><span style={{ width: 8, height: 8, borderRadius: 9999, background: dotColor(c.color) }} aria-hidden="true" />{c.name}</span> },
    { key: "status", header: "Status", sortable: true, render: (c) => <Badge variant={variant[c.status]} dot>{c.status}</Badge> },
    { key: "assignedTo", header: "Assigned to", sortable: true, accessor: (c) => ws.userById.get(c.assignedTo)?.username || "zzz", render: (c) => { const u = ws.userById.get(c.assignedTo); return u ? <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><Avatar name={u.username} size="sm" />{u.username}</span> : <span style={{ color: "var(--color-text-muted)" }}>Unassigned</span>; } },
    { key: "open", header: "Open tasks", sortable: true, accessor: open, render: open, align: "right" },
    { key: "createdAt", header: "Created", sortable: true, render: (c) => formatDate(c.createdAt) },
  ];

  return (
    <>
      <PageHeader title="Clients" description="Everything for a client lives on its own page."
        actions={canManage && <Button variant="primary" onClick={() => setCreating(true)}><Plus size={16} aria-hidden="true" /> New client</Button>} />
      <DataTable columns={columns} rows={ws.clients} caption="Clients" searchLabel="Search clients" loading={ws.loading} searchText={(c) => c.name}
        onRowClick={(c) => navigate(`/clients/${c._id}`)}
        empty={<EmptyState icon={Briefcase} title="No clients yet" description={canManage ? "Create your first client to start assigning tasks." : "Clients assigned to you will appear here."}
          action={canManage && <Button variant="primary" onClick={() => setCreating(true)}>New client</Button>} />} />
      {creating && <ClientDialog onClose={() => setCreating(false)} onSaved={(c) => navigate(`/clients/${c._id}`)} />}
    </>
  );
}
