import { useState } from "react";
import { Link } from "react-router-dom";
import { Users, UserCog, ListChecks, AlertTriangle, CheckCircle2, CalendarDays } from "lucide-react";
import PageHeader from "../components/layout/PageHeader";
import KpiCard from "../components/data/KpiCard";
import EmptyState from "../components/data/EmptyState";
import { Avatar, Card, CardBody, CardHeader, Skeleton } from "../components/ui";
import TaskRow from "../features/tasks/components/TaskRow";
import TaskDialog from "../features/tasks/components/TaskDialog";
import WorkloadPanel from "../features/directory/WorkloadPanel";
import { listAuditLogs } from "../features/users/api/usersApi";
import { describeAudit } from "../features/audit/describe";
import { useWorkspace } from "../features/directory/workspaceCtx";
import { useAsync } from "../lib/useAsync";
import { dayDiff, dotColor, formatRelative, isOverdue, isToday } from "../lib/format";

const grid = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "var(--space-4)", marginBottom: "var(--space-6)" };
const two = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "var(--space-4)", alignItems: "start" };
const muted = { color: "var(--color-text-muted)" };
const list = { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 };

function TaskList({ tasks, onOpen, empty }) {
  if (tasks.length === 0) return <p style={muted}>{empty}</p>;
  return <ul style={list}>{tasks.map((t) => <TaskRow key={t._id} task={t} onOpen={onOpen} />)}</ul>;
}

function OwnerDashboard() {
  const ws = useWorkspace();
  const [dialog, setDialog] = useState(null);
  const audit = useAsync(listAuditLogs, ws.version);
  const staff = ws.users.filter((u) => u.role !== "owner");
  const active = staff.filter((u) => u.status === "active");
  const open = ws.tasks.filter((t) => t.status !== "done");
  const overdue = ws.tasks.filter(isOverdue);
  const noManager = ws.users.filter((u) => u.role === "employee" && u.status === "active" && !u.managerId);
  const inactive = staff.filter((u) => u.status === "inactive");
  const unassignedClients = ws.clients.filter((c) => !c.assignedTo && c.status === "active");

  return (
    <>
      <PageHeader title="Company overview" description="Everyone and everything at a glance." />
      <div className="reveal-children" style={grid}>
        <KpiCard color="lilac" label="Active people" value={active.length} hint={`${staff.length} total, ${inactive.length} inactive`} icon={Users} loading={ws.loading} />
        <KpiCard color="sky" label="Managers" value={ws.managers.filter((m) => m.status === "active").length} icon={UserCog} loading={ws.loading} />
        <KpiCard color="butter" label="Open tasks" value={open.length} icon={ListChecks} loading={ws.loading} />
        <KpiCard label="Overdue" value={overdue.length} tone={overdue.length ? "danger" : "success"} icon={AlertTriangle} loading={ws.loading} />
      </div>
      <div className="reveal-children" style={two}>
        <Card>
          <CardHeader title="Needs attention" />
          <CardBody>
            {ws.loading ? <Skeleton lines={3} /> : (
              <div style={{ display: "grid", gap: 16 }}>
                <section aria-label="Employees without a manager">
                  <strong style={{ fontWeight: "var(--weight-medium)" }}>Employees without a manager ({noManager.length})</strong>
                  {noManager.length === 0 ? <p style={muted}>Everyone has a manager.</p> : (
                    <ul style={{ ...list, marginTop: 8 }}>{noManager.slice(0, 5).map((u) => <li key={u._id} style={{ display: "flex", alignItems: "center", gap: 8 }}><Avatar name={u.username} size="sm" /><Link to={`/people/${u._id}`} style={{ color: "inherit" }}>{u.username}</Link></li>)}</ul>
                  )}
                </section>
                <section aria-label="Inactive accounts">
                  <strong style={{ fontWeight: "var(--weight-medium)" }}>Deactivated accounts ({inactive.length})</strong>
                  {inactive.length === 0 ? <p style={muted}>None.</p> : <ul style={{ ...list, marginTop: 8 }}>{inactive.slice(0, 5).map((u) => <li key={u._id}><Link to={`/people/${u._id}`} style={{ color: "inherit" }}>{u.username}</Link> <span style={muted}>· {ws.tasks.filter((t) => t.assignedTo === u._id && t.status !== "done").length} open tasks to reassign</span></li>)}</ul>}
                </section>
                <section aria-label="Overdue tasks">
                  <strong style={{ fontWeight: "var(--weight-medium)" }}>Overdue tasks ({overdue.length})</strong>
                  <div style={{ marginTop: 8 }}><TaskList tasks={overdue.slice(0, 5)} onOpen={(task) => setDialog({ task })} empty="Nothing overdue." /></div>
                </section>
                {unassignedClients.length > 0 && <p style={muted}>{unassignedClients.length} active client(s) have no one assigned. <Link to="/clients">Review clients</Link></p>}
              </div>
            )}
          </CardBody>
        </Card>
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          <WorkloadPanel people={active} linkPeople />
          <Card>
            <CardHeader title="Recent account changes" actions={<Link to="/audit">View all</Link>} />
            <CardBody>
              {audit.loading && <Skeleton lines={3} />}
              {audit.error && <p role="alert" style={{ color: "var(--color-danger-ink)" }}>Could not load the audit log.</p>}
              {audit.data && audit.data.length === 0 && <p style={muted}>No changes yet.</p>}
              {audit.data?.length > 0 && <ul style={list}>{audit.data.slice(0, 5).map((l) => <li key={l._id} style={{ display: "flex", justifyContent: "space-between", gap: 12 }}><span>{describeAudit(l)}</span><span style={{ ...muted, fontSize: "var(--text-xs)", whiteSpace: "nowrap" }}>{formatRelative(l.createdAt)}</span></li>)}</ul>}
            </CardBody>
          </Card>
        </div>
      </div>
      {dialog && <TaskDialog task={dialog.task} onClose={() => setDialog(null)} />}
    </>
  );
}

function ManagerDashboard() {
  const ws = useWorkspace();
  const [dialog, setDialog] = useState(null);
  const team = ws.users.filter((u) => u.managerId === ws.me.id);
  const open = ws.tasks.filter((t) => t.status !== "done");
  const overdue = ws.tasks.filter(isOverdue);
  return (
    <>
      <PageHeader title="Team overview" description="How your team is doing." />
      <div className="reveal-children" style={grid}>
        <KpiCard color="lilac" label="Team members" value={team.length} hint={`${team.filter((u) => u.status === "active").length} active`} icon={Users} loading={ws.loading} />
        <KpiCard color="butter" label="Open tasks" value={open.length} icon={ListChecks} loading={ws.loading} />
        <KpiCard label="Overdue" value={overdue.length} tone={overdue.length ? "danger" : "success"} icon={AlertTriangle} loading={ws.loading} />
        <KpiCard label="Completed" value={ws.tasks.filter((t) => t.status === "done").length} tone="success" icon={CheckCircle2} loading={ws.loading} />
      </div>
      {!ws.loading && team.length === 0 ? (
        <Card><EmptyState icon={Users} title="No team members yet" description="Add employees to your team to start assigning work." action={<Link to="/people">Go to My team</Link>} /></Card>
      ) : (
        <div className="reveal-children" style={two}>
          <WorkloadPanel people={team.filter((u) => u.status === "active")} />
          <Card>
            <CardHeader title="Overdue" actions={<Link to="/tasks">Open board</Link>} />
            <CardBody><TaskList tasks={overdue.slice(0, 6)} onOpen={(task) => setDialog({ task })} empty="Nothing overdue." /></CardBody>
          </Card>
        </div>
      )}
      {dialog && <TaskDialog task={dialog.task} onClose={() => setDialog(null)} />}
    </>
  );
}

function EmployeeDashboard() {
  const ws = useWorkspace();
  const [dialog, setDialog] = useState(null);
  const mine = ws.tasks.filter((t) => t.status !== "done");
  const overdue = mine.filter(isOverdue);
  const today = mine.filter(isToday);
  const upcoming = mine.filter((t) => t.dueDate && dayDiff(t.dueDate) > 0).sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const undated = mine.filter((t) => !t.dueDate);
  return (
    <>
      <PageHeader title={`Hi, ${ws.me.username}`} description="Here's what's on your plate." />
      <div className="reveal-children" style={grid}>
        <KpiCard color="butter" label="Open tasks" value={mine.length} icon={ListChecks} loading={ws.loading} />
        <KpiCard color="sky" label="Due today" value={today.length} icon={CalendarDays} loading={ws.loading} />
        <KpiCard label="Overdue" value={overdue.length} tone={overdue.length ? "danger" : "success"} icon={AlertTriangle} loading={ws.loading} />
      </div>
      <div className="reveal-children" style={two}>
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          {[["Overdue", overdue, "Nothing overdue. Nice."], ["Today", today, "Nothing due today."], ["Upcoming", [...upcoming, ...undated], "Nothing coming up."]].map(([title, items, empty]) => (
            <Card key={title}><CardHeader title={`${title} (${items.length})`} /><CardBody>{ws.loading ? <Skeleton lines={2} /> : <TaskList tasks={items} onOpen={(task) => setDialog({ task })} empty={empty} />}</CardBody></Card>
          ))}
        </div>
        <Card>
          <CardHeader title="My clients" />
          <CardBody>
            {!ws.loading && ws.clients.length === 0 && <EmptyState title="No clients yet" description="Clients assigned to you will show up here." />}
            <ul style={list}>{ws.clients.map((c) => <li key={c._id} style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: 8, height: 8, borderRadius: 9999, background: dotColor(c.color) }} aria-hidden="true" /><Link to={`/clients/${c._id}`} style={{ color: "inherit" }}>{c.name}</Link></li>)}</ul>
          </CardBody>
        </Card>
      </div>
      {dialog && <TaskDialog task={dialog.task} onClose={() => setDialog(null)} />}
    </>
  );
}

// Same shell, different content per role. (The backend, not this switch, decides what data each role can get.)
export default function DashboardPage() {
  const { me } = useWorkspace();
  if (me.role === "owner") return <OwnerDashboard />;
  if (me.role === "manager") return <ManagerDashboard />;
  return <EmployeeDashboard />;
}
