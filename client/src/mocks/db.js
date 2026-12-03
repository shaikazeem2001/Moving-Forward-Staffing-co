// MOCK backend for clients, tasks and activity (no real API exists for these yet).
// Data lives in localStorage so it survives reloads. Shapes match the real models.
import { CLIENT_COLORS } from "../lib/format";

const KEY = "mock-db-v1";
const hex = () => Array.from({ length: 24 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
export const newId = hex;
export const delay = (ms = 120) => new Promise((r) => setTimeout(r, ms));
const days = (n) => new Date(Date.now() + n * 86400000).toISOString();

let cache = null;
const load = () => {
  if (cache) return cache;
  try { cache = JSON.parse(localStorage.getItem(KEY)); } catch { cache = null; }
  return cache;
};
const save = (db) => { cache = db; try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* storage unavailable */ } };

export const mockDb = {
  read() { return load() || { clients: [], tasks: [], activity: [] }; },
  write(fn) { const db = structuredClone(this.read()); fn(db); save(db); return db; },
  reset() { cache = null; try { localStorage.removeItem(KEY); } catch { /* ignore */ } },
  isSeeded() { return Boolean(load()); },

  // Creates demo data once, using REAL user ids so assignments point at real people.
  seed(users, ownerId) {
    if (this.isSeeded()) return;
    const staff = users.filter((u) => u.role !== "owner" && u.status === "active");
    const pick = (i) => (staff.length ? staff[i % staff.length]._id : null);
    const names = ["Acme Corp", "Globex", "Initech", "Umbrella", "Hooli", "Stark Industries"];
    const clients = names.map((name, i) => ({
      _id: newId(), name, status: i === 5 ? "paused" : "active", assignedTo: pick(i), createdBy: ownerId,
      color: CLIENT_COLORS[i % CLIENT_COLORS.length], createdAt: days(-40 + i * 3),
    }));
    const T = (title, ci, ai, status, priority, due, description = "") => ({
      _id: newId(), title, description, assignedTo: pick(ai), assignedBy: ownerId, clientId: clients[ci]._id,
      status, priority, dueDate: due === null ? null : days(due), createdAt: days(-10),
    });
    const tasks = [
      T("Kickoff call and requirements", 0, 0, "done", "medium", -6, "Capture goals and success metrics."),
      T("Draft onboarding checklist", 0, 0, "in_progress", "high", 0),
      T("Set up reporting dashboard", 0, 1, "todo", "medium", 4),
      T("Contract review", 1, 1, "in_review", "urgent", -2, "Waiting on legal comments."),
      T("Quarterly business review deck", 1, 2, "in_progress", "medium", 2),
      T("Migrate data export", 2, 2, "todo", "high", 7),
      T("Fix invoice mismatch", 2, 3, "todo", "urgent", -1),
      T("Stakeholder interviews", 3, 3, "in_progress", "low", 5),
      T("Security questionnaire", 3, 0, "todo", "high", 3),
      T("Renewal proposal", 4, 1, "in_review", "medium", 1),
      T("Weekly sync notes", 4, 2, "done", "low", -3),
      T("Integration spike", 5, 3, "todo", "low", 10),
      T("Pricing follow-up", 1, 0, "todo", "medium", 0),
      T("Feedback summary", 0, 1, "done", "low", -8),
    ];
    const activity = tasks.slice(0, 6).map((t, i) => ({
      _id: newId(), clientId: t.clientId, taskId: t._id, actor: ownerId, text: `Created task "${t.title}"`, createdAt: days(-9 + i),
    }));
    save({ clients, tasks, activity });
  },
};
