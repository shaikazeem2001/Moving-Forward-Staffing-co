import { Link } from "react-router-dom";
import { Avatar, Card, CardBody, CardHeader } from "../../components/ui";
import { useWorkspace } from "./workspaceCtx";

// Open tasks per person as simple bars (the number is always shown too, so color/length is not the only signal).
export default function WorkloadPanel({ people, linkPeople }) {
  const ws = useWorkspace();
  const rows = people.map((u) => ({ u, n: ws.tasks.filter((t) => t.assignedTo === u._id && t.status !== "done").length })).sort((a, b) => b.n - a.n);
  const max = Math.max(1, ...rows.map((r) => r.n));
  return (
    <Card>
      <CardHeader title="Workload" description="Open tasks per person" />
      <CardBody>
        {rows.length === 0 && <p style={{ color: "var(--color-text-muted)" }}>No one to show yet.</p>}
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 12 }}>
          {rows.map(({ u, n }) => (
            <li key={u._id} style={{ display: "grid", gridTemplateColumns: "140px 1fr 28px", alignItems: "center", gap: 12 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                <Avatar name={u.username} size="sm" />
                {linkPeople ? <Link to={`/people/${u._id}`} style={{ color: "inherit", overflow: "hidden", textOverflow: "ellipsis" }}>{u.username}</Link> : <span>{u.username}</span>}
              </span>
              <span style={{ height: 8, borderRadius: 4, background: "var(--color-bg-subtle)", overflow: "hidden" }} aria-hidden="true">
                <span style={{ display: "block", height: "100%", width: `${(n / max) * 100}%`, background: "var(--color-accent)", borderRadius: 4 }} />
              </span>
              <span style={{ textAlign: "right", fontWeight: "var(--weight-medium)" }}>{n}</span>
            </li>
          ))}
        </ul>
      </CardBody>
    </Card>
  );
}
