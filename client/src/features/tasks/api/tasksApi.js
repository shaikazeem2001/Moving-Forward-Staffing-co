// MOCK API (localStorage). Replace the bodies with http calls when the backend exists.
import { mockDb, newId, delay } from "../../../mocks/db";

export async function listTasks() { await delay(); return mockDb.read().tasks; }
export async function createTask(data, actorId) {
  await delay();
  const task = { _id: newId(), description: "", status: "todo", priority: "medium", dueDate: null, ...data, assignedBy: actorId, createdAt: new Date().toISOString() };
  mockDb.write((db) => { db.tasks.unshift(task); db.activity.unshift({ _id: newId(), clientId: task.clientId, taskId: task._id, actor: actorId, text: `Created task "${task.title}"`, createdAt: task.createdAt }); });
  return task;
}
export async function updateTask(id, patch, actorId, note) {
  await delay(60);
  let updated;
  mockDb.write((db) => {
    const t = db.tasks.find((x) => x._id === id);
    Object.assign(t, patch); updated = { ...t };
    if (note) db.activity.unshift({ _id: newId(), clientId: t.clientId, taskId: id, actor: actorId, text: note, createdAt: new Date().toISOString() });
  });
  return updated;
}
