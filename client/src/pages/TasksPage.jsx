import PageHeader from "../components/layout/PageHeader";
import TasksView from "../features/tasks/components/TasksView";
import { useWorkspace } from "../features/directory/workspaceCtx";

export default function TasksPage() {
  const ws = useWorkspace();
  const title = ws.me.role === "employee" ? "My tasks" : ws.me.role === "manager" ? "Team tasks" : "All tasks";
  return (
    <>
      <PageHeader title={title} description="Drag cards between columns, or use the menu on a card." />
      <TasksView tasks={ws.tasks} />
    </>
  );
}
