import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MoreHorizontal, Plus, Users, X } from "lucide-react";
import PageHeader from "../components/layout/PageHeader";
import EmptyState from "../components/data/EmptyState";
import { Avatar, Button, Card, CardBody, CardHeader, DropdownMenu, Select, Skeleton, Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui";
import { RoleBadge, StatusBadge } from "../features/users/components/UserBadges";
import { usePersonActions } from "../features/users/hooks/usePersonActions";
import TaskList from "../features/tasks/components/TaskList";
import TaskDialog from "../features/tasks/components/TaskDialog";
import { useWorkspace } from "../features/directory/workspaceCtx";
import { can } from "../lib/permissions";
import { dotColor, formatDate } from "../lib/format";
import { errorMessage } from "../services/http";

export default function PersonPage() {
  const { id } = useParams();
  const ws = useWorkspace();
  const { actionsFor, dialogs, banner } = usePersonActions();
  const [taskDialog, setTaskDialog] = useState(null);
  const [error, setError] = useState("");
  const person = ws.userById.get(id);

  if (ws.loading) return <Skeleton height={32} width={240} />;
  if (!person) return <EmptyState icon={Users} title="Person not found" description="They may not exist, or you don't have access." action={<Link to="/people"><Button>Back to people</Button></Link>} />;

  const manage = can.manageClients(ws.me.role);
  const tasks = ws.tasks.filter((t) => t.assignedTo === person._id);
  const clients = ws.clients.filter((c) => c.assignedTo === person._id);
  const otherClients = ws.clients.filter((c) => c.assignedTo !== person._id);
  const reports = ws.users.filter((u) => u.managerId === person._id);
  const items = actionsFor(person);

  const assign = async (clientId, assignedTo) => {
    setError("");
    const c = ws.clients.find((x) => x._id === clientId);
    try { await ws.editClient(clientId, { assignedTo }, assignedTo ? `Assigned to ${person.username}` : `Unassigned from ${person.username}`); }
    catch (e) { setError(errorMessage(e, `Could not update ${c?.name}`)); }
  };

  return (
    <>
      <PageHeader title={person.username} description={person.email} leading={<Avatar name={person.username} size="lg" />}
        actions={<><RoleBadge role={person.role} /><StatusBadge status={person.status} />
          {items.length > 0 && <DropdownMenu trigger={<Button aria-label="Account actions"><MoreHorizontal size={16} aria-hidden="true" /> Account</Button>}>{items}</DropdownMenu>}</>} />
      {banner}
      {person.status === "inactive" && (
        <div role="status" style={{ marginBottom: 16, padding: "12px 16px", borderRadius: 8, background: "var(--color-danger-subtle)", color: "var(--color-danger-ink)" }}>
          This account is deactivated. Reassign their clients and tasks below so work doesn't stall.
        </div>
      )}
      {error && <p role="alert" style={{ marginBottom: 16, color: "var(--color-danger-ink)" }}>{error}</p>}

      <Tabs defaultValue="responsibilities">
        <TabsList label="Person sections">
          <TabsTrigger value="responsibilities">Responsibilities</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
        </TabsList>

        <TabsContent value="responsibilities">
          <div style={{ display: "grid", gap: "var(--space-4)" }}>
            <Card>
              <CardHeader title="Clients" description={`${clients.length} assigned`} />
              <CardBody>
                {clients.length === 0 && <p style={{ color: "var(--color-text-muted)", marginBottom: 12 }}>No clients assigned.</p>}
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 }}>
                  {clients.map((c) => (
                    <li key={c._id} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 8, height: 8, borderRadius: 9999, background: dotColor(c.color) }} aria-hidden="true" />
                      <Link to={`/clients/${c._id}`} style={{ flex: 1, color: "inherit" }}>{c.name}</Link>
                      {manage && <Button size="sm" variant="ghost" aria-label={`Unassign ${c.name}`} onClick={() => assign(c._id, null)}><X size={14} aria-hidden="true" /> Unassign</Button>}
                    </li>
                  ))}
                </ul>
                {manage && person.status === "active" && (
                  <div style={{ maxWidth: 320, marginTop: 12 }}>
                    <Select aria-label={`Assign a client to ${person.username}`} value="" placeholder="Assign a client…" emptyText="All clients already assigned"
                      options={otherClients.map((c) => ({ value: c._id, label: c.name }))} onChange={(e) => e.target.value && assign(e.target.value, person._id)} />
                  </div>
                )}
              </CardBody>
            </Card>

            <Card>
              <CardHeader title="Tasks" description={`${tasks.filter((t) => t.status !== "done").length} open`}
                actions={can.assignTasks(ws.me.role) && person.status === "active" && <Button size="sm" variant="primary" onClick={() => setTaskDialog({})}><Plus size={14} aria-hidden="true" /> New task</Button>} />
              <CardBody>
                <TaskList tasks={tasks} onOpen={(task) => setTaskDialog({ task })} empty={<EmptyState title="No tasks" description={`Nothing is assigned to ${person.username}.`} />} />
              </CardBody>
            </Card>

            {person.role === "manager" && (
              <Card>
                <CardHeader title="Team" description={`${reports.length} report${reports.length === 1 ? "" : "s"}`} />
                <CardBody>
                  {reports.length === 0 ? <p style={{ color: "var(--color-text-muted)" }}>No employees report to this manager.</p> : (
                    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 }}>
                      {reports.map((u) => <li key={u._id} style={{ display: "flex", alignItems: "center", gap: 8 }}><Avatar name={u.username} size="sm" /><Link to={`/people/${u._id}`} style={{ flex: 1, color: "inherit" }}>{u.username}</Link><StatusBadge status={u.status} /></li>)}
                    </ul>
                  )}
                </CardBody>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="details">
          <Card><CardBody>
            <dl style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "var(--space-3)", margin: 0 }}>
              <dt style={{ color: "var(--color-text-secondary)" }}>Email</dt><dd style={{ margin: 0 }}>{person.email}</dd>
              <dt style={{ color: "var(--color-text-secondary)" }}>Role</dt><dd style={{ margin: 0 }}><RoleBadge role={person.role} /></dd>
              <dt style={{ color: "var(--color-text-secondary)" }}>Status</dt><dd style={{ margin: 0 }}><StatusBadge status={person.status} /></dd>
              <dt style={{ color: "var(--color-text-secondary)" }}>Manager</dt><dd style={{ margin: 0 }}>{ws.userById.get(person.managerId)?.username || "None"}</dd>
              <dt style={{ color: "var(--color-text-secondary)" }}>Joined</dt><dd style={{ margin: 0 }}>{formatDate(person.createdAt)}</dd>
            </dl>
          </CardBody></Card>
        </TabsContent>
      </Tabs>
      {taskDialog && <TaskDialog task={taskDialog.task} defaults={{ assignedTo: person._id }} onClose={() => setTaskDialog(null)} />}
      {dialogs}
    </>
  );
}
