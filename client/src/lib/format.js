const dateFmt = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" });
const dateTimeFmt = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

export const formatDate = (d) => (d ? dateFmt.format(new Date(d)) : "No date");
export const formatDateTime = (d) => (d ? dateTimeFmt.format(new Date(d)) : "");

const startOfDay = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
export const dayDiff = (d) => Math.round((startOfDay(d) - startOfDay(new Date())) / 86400000);
export const isOverdue = (task) => task.status !== "done" && task.dueDate && dayDiff(task.dueDate) < 0;
export const isToday = (task) => task.dueDate && dayDiff(task.dueDate) === 0;

export function formatRelative(d) {
  const mins = Math.round((Date.now() - new Date(d)) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return formatDate(d);
}

export const TASK_STATUSES = [
  { value: "todo", label: "To do" },
  { value: "in_progress", label: "In progress" },
  { value: "in_review", label: "In review" },
  { value: "done", label: "Done" },
];
export const PRIORITIES = [
  { value: "low", label: "Low", badge: "neutral" },
  { value: "medium", label: "Medium", badge: "info" },
  { value: "high", label: "High", badge: "warning" },
  { value: "urgent", label: "Urgent", badge: "danger" },
];
export const statusLabel = (v) => TASK_STATUSES.find((s) => s.value === v)?.label || v;
export const priorityMeta = (v) => PRIORITIES.find((p) => p.value === v) || PRIORITIES[0];
export const CLIENT_COLORS = ["blue", "violet", "pink", "red", "orange", "amber", "green", "teal"];
export const dotColor = (c) => `var(--dot-${c || "blue"})`;

// <input type="date"> uses local YYYY-MM-DD; the API stores ISO strings.
export const toDateInput = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
export const fromDateInput = (v) => (v ? new Date(`${v}T00:00:00`).toISOString() : null);
