// MOCK API (localStorage). Replace the bodies with http calls when the backend exists.
import { mockDb, newId, delay } from "../../../mocks/db";

export async function listClients() { await delay(); return mockDb.read().clients; }
export async function createClient(data, actorId) {
  await delay();
  const client = { _id: newId(), status: "active", assignedTo: null, ...data, createdBy: actorId, createdAt: new Date().toISOString() };
  mockDb.write((db) => { db.clients.unshift(client); db.activity.unshift({ _id: newId(), clientId: client._id, actor: actorId, text: `Created client "${client.name}"`, createdAt: client.createdAt }); });
  return client;
}
export async function updateClient(id, patch, actorId, note) {
  await delay();
  let updated;
  mockDb.write((db) => {
    const c = db.clients.find((x) => x._id === id);
    Object.assign(c, patch); updated = { ...c };
    if (note) db.activity.unshift({ _id: newId(), clientId: id, actor: actorId, text: note, createdAt: new Date().toISOString() });
  });
  return updated;
}
export async function listActivity(clientId) {
  await delay();
  return mockDb.read().activity.filter((a) => !clientId || a.clientId === clientId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
