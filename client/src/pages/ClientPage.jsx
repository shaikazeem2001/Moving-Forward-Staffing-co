import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Pencil, Briefcase, ListChecks, CheckCircle2, AlertTriangle } from "lucide-react";
import PageHeader from "../components/layout/PageHeader";
import EmptyState from "../components/data/EmptyState";
import KpiCard from "../components/data/KpiCard";
import { Avatar, Badge, Button, Card, CardBody, CardHeader, Select, Skeleton, Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui";
import ClientDialog from "../features/clients/components/ClientDialog";
import TasksView from "../features/tasks/components/TasksView";
import { listActivity } from "../features/clients/api/clientsApi";
import { useWorkspace } from "../features/directory/workspaceCtx";
import { useAsync } from "../lib/useAsync";
import { can } from "../lib/permissions";
import { dotColor, formatDate, formatRelative, isOverdue } from "../lib/format";
import { errorMessage } from "../services/http";

export default function ClientPage() {
  const { id } = useParams();
  const ws = useWorkspace();
  const [params, setParams] = useSearchParams();
  const [editing, setEditing] = useState(false);
  const [assignError, setAssignError] = useState("");
  const client = ws.clients.find((c) => c._id === id);
  const tasks = ws.tasks.filter((t) => t.clientId === id);
  const tab = params.get("tab") || "overview";
  const activity = useAsync(() => listActivity(id), `${id}|${ws.tasks.map((t) => t._id + t.status + t.assignedTo).join()}|${client?.assignedTo}|${client?.name}`);
  const canManage = can.manageClients(ws.me.role);

  if (ws.loading) return <Skeleton height={32} width={240} />;
  if (!client) return <EmptyState icon={Briefcase} title="Client not found" description="It may have been removed, or you don't have access." action={<Link to="/clients"><Button>Back to clients</Button></Link>} />;

  const assignee = ws.userById.get(client.assignedTo);
  const open = tasks.filter((t) => t.status !== "done").length;
  const staff = ws.users.filter((u) => u.role !== "owner" && u.status === "active");

  const reassign = async (e) => {
    setAssignError("");
    try { await ws.editClient(client._id, { assignedTo: e.target.value || null }, `Reassigned client to ${ws.userById.get(e.target.value)?.username || "nobody"}`); }
    catch (err) { setAssignError(errorMessage(err, "Could not reassign")); }
  };

  return (
    <>
      <PageHeader title={client.name} description={`Client since ${formatDate(client.createdAt)}`}
        leading={<span style={{ width: 12, height: 12, borderRadius: 9999, background: dotColor(client.color) }} aria-hidden="true" />}
        actions={canManage && <Button onClick={() => setEditing(true)}><Pencil size={16} aria-hidden="true" /> Edit</Button>} />
      <Tabs value={tab} onValueChange={(v) => setParams(v === "overview" ? {} : { tab: v }, { replace: true })}>
        <TabsList label="Client sections">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="tasks">Tasks <Badge>{tasks.length}</Badge></TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="reveal-children" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "var(--space-4)", marginBottom: "var(--space-4)" }}>
            <KpiCard color="butter" label="Open tasks" value={open} icon={ListChecks} />
            <KpiCard label="Completed" value={tasks.filter((t) => t.status === "done").length} icon={CheckCircle2} tone="success" />
            <KpiCard label="Overdue" value={tasks.filter(isOverdue).length} icon={AlertTriangle} tone={tasks.some(isOverdue) ? "danger" : "neutral"} />
          </div>
          <Card>
            <CardHeader title="Details" />
            <CardBody>
              <dl style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "var(--space-3)", margin: 0, fontSize: "var(--text-base)" }}>
                <dt style={{ color: "var(--color-text-secondary)" }}>Status</dt><dd style={{ margin: 0 }}><Badge variant={client.status === "active" ? "success" : "neutral"} dot>{client.status}</Badge></dd>
                <dt style={{ color: "var(--color-text-secondary)" }}>Assigned to</dt>
                <dd style={{ margin: 0 }}>
                  {canManage
                    ? <div style={{ maxWidth: 260 }}><Select aria-label="Assigned to" value={client.assignedTo || ""} onChange={reassign} placeholder="Unassigned" error={assignError} options={staff.map((u) => ({ value: u._id, label: `${u.username} (${u.role})` }))} /></div>
                    : assignee ? <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><Avatar name={assignee.username} size="sm" />{assignee.username}</span> : "Unassigned"}
                </dd>
              </dl>
            </CardBody>
          </Card>
        </TabsContent>

        <TabsContent value="tasks"><TasksView tasks={tasks} clientId={client._id} /></TabsContent>

        <TabsContent value="activity">
          <Card>
            <CardBody>
              {activity.loading && <Skeleton lines={4} />}
              {activity.error && <p role="alert" style={{ color: "var(--color-danger-ink)" }}>Could not load activity.</p>}
              {!activity.loading && !activity.error && activity.data?.length === 0 && <EmptyState title="No activity yet" description="Changes to this client and its tasks show up here." />}
              {activity.data?.length > 0 && (
                <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "var(--space-3)" }}>
                  {activity.data.map((a) => (
                    <li key={a._id} style={{ display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
                      <Avatar name={ws.userById.get(a.actor)?.username || "?"} size="sm" />
                      <span style={{ flex: 1 }}><strong style={{ fontWeight: "var(--weight-medium)" }}>{ws.userById.get(a.actor)?.username || "Someone"}</strong> · {a.text}</span>
                      <span style={{ color: "var(--color-text-muted)", fontSize: "var(--text-xs)" }}>{formatRelative(a.createdAt)}</span>
                    </li>
                  ))}
                </ol>
              )}
            </CardBody>
          </Card>
        </TabsContent>
      </Tabs>
      {editing && <ClientDialog client={client} onClose={() => setEditing(false)} />}
    </>
  );
}
