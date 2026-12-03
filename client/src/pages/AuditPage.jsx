import { ScrollText } from "lucide-react";
import PageHeader from "../components/layout/PageHeader";
import DataTable from "../components/data/DataTable";
import EmptyState from "../components/data/EmptyState";
import { Avatar } from "../components/ui";
import { listAuditLogs } from "../features/users/api/usersApi";
import { describeAudit, describeChange } from "../features/audit/describe";
import { useWorkspace } from "../features/directory/workspaceCtx";
import { useAsync } from "../lib/useAsync";
import { formatDateTime } from "../lib/format";
import { errorMessage } from "../services/http";

export default function AuditPage() {
  const ws = useWorkspace();
  const logs = useAsync(listAuditLogs, ws.version);
  const columns = [
    { key: "createdAt", header: "When", sortable: true, render: (l) => formatDateTime(l.createdAt), width: 160 },
    { key: "actor", header: "By", sortable: true, accessor: (l) => l.actor?.username || "", render: (l) => <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><Avatar name={l.actor?.username} size="sm" />{l.actor?.username || "Unknown"}</span> },
    { key: "what", header: "Action", render: describeAudit },
    { key: "change", header: "Change", render: (l) => <span style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)" }}>{describeChange(l)}</span> },
  ];
  return (
    <>
      <PageHeader title="Audit log" description="Every account change: who did what, and the before and after values." />
      <DataTable columns={columns} rows={logs.data || []} rowKey={(l) => l._id} caption="Audit log" searchLabel="Search audit log" pageSize={15}
        loading={logs.loading} error={logs.error && errorMessage(logs.error, "Could not load the audit log")} onRetry={logs.reload}
        searchText={(l) => `${describeAudit(l)} ${describeChange(l)}`}
        empty={<EmptyState icon={ScrollText} title="No activity yet" description="Account changes will be recorded here." />} />
    </>
  );
}
