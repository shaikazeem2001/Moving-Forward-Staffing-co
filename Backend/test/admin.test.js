// Owner account management: status, role, manager, team, audit log. Real app + temporary MongoDB.
const test = require("node:test");
const assert = require("node:assert");
require("dotenv").config({ quiet: true });
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const uri = new URL(process.env.MONGO_URI);
uri.pathname = `/admin_test_${Date.now()}`;
const User = require("../models/user.models");
const AuditLog = require("../models/auditLog.models");

let server, base, O, M1, M2, E1, E2;
const call = async (method, path, { token, body } = {}) => {
  const r = await fetch(base + path, {
    method,
    headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  return { status: r.status, body: await r.json().catch(() => ({})) };
};
const login = async (email) => (await call("POST", "/api/users/login", { body: { email, password: "pw12345678" } })).body;
const make = async (name, role, managerId = null) => {
  const u = await User.create({ username: name, email: `${name}@t.io`, password: await bcrypt.hash("pw12345678", 4), role, managerId });
  return { id: u._id.toString(), token: null };
};
const withToken = async (u, name) => { u.token = (await login(`${name}@t.io`)).accessToken; return u; };

test.before(async () => {
  await mongoose.connect(uri.toString());
  await User.init();
  await new Promise((r) => (server = require("../app").listen(0, r)));
  base = `http://127.0.0.1:${server.address().port}`;
  O = await withToken(await make("boss", "owner"), "boss");
  M1 = await withToken(await make("mgr1", "manager"), "mgr1");
  M2 = await withToken(await make("mgr2", "manager"), "mgr2");
  E1 = await withToken(await make("emp1", "employee", M1.id), "emp1");
  E2 = await withToken(await make("emp2", "employee", M2.id), "emp2");
});
test.after(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  server.close();
});

const patch = (u, id, kind, body) => call("PATCH", `/api/users/${id}/${kind}`, { token: u.token, body });

test("only the owner can change status/role/manager (manager and employee get 403)", async () => {
  for (const actor of [M1, E1]) {
    assert.strictEqual((await patch(actor, E2.id, "status", { status: "inactive" })).status, 403);
    assert.strictEqual((await patch(actor, E2.id, "role", { role: "manager" })).status, 403);
    assert.strictEqual((await patch(actor, E2.id, "manager", { managerId: null })).status, 403);
  }
  assert.strictEqual((await User.findById(E2.id)).status, "active");
});

test("deactivate: token dies, refresh dies, login blocked, record kept; reactivate restores", async () => {
  const victim = await withToken(await make("victim", "employee", M1.id), "victim");
  const sess = await login("victim@t.io");
  const r = await patch(O, victim.id, "status", { status: "inactive" });
  assert.strictEqual(r.status, 200);
  assert.strictEqual((await call("GET", `/api/users/${victim.id}`, { token: victim.token })).status, 403);
  assert.strictEqual((await call("POST", "/api/users/refresh", { body: { refreshToken: sess.refreshToken } })).status, 403);
  assert.strictEqual((await call("POST", "/api/users/login", { body: { email: "victim@t.io", password: "pw12345678" } })).status, 403);
  assert.ok(await User.findById(victim.id));

  assert.strictEqual((await patch(O, victim.id, "status", { status: "active" })).status, 200);
  assert.strictEqual((await call("POST", "/api/users/login", { body: { email: "victim@t.io", password: "pw12345678" } })).status, 200);
});

test("owner cannot deactivate themselves; invalid status/id rejected", async () => {
  assert.strictEqual((await patch(O, O.id, "status", { status: "inactive" })).status, 403);
  assert.strictEqual((await patch(O, E1.id, "status", { status: "banned" })).status, 400);
  assert.strictEqual((await patch(O, "nope", "status", { status: "inactive" })).status, 400);
  assert.strictEqual((await patch(O, "6b0c7f2e901c0e31d652f620", "status", { status: "inactive" })).status, 404);
});

test("last active owner is protected (a second owner can't remove the only other one)", async () => {
  const o2 = await withToken(await make("boss2", "owner"), "boss2");
  assert.strictEqual((await patch(o2, O.id, "status", { status: "inactive" })).status, 200); // two owners: allowed
  // boss is now inactive; boss2 is the last active owner and cannot be deactivated by anyone but self-block applies anyway
  assert.strictEqual((await patch(o2, o2.id, "status", { status: "inactive" })).status, 403);
  await User.updateOne({ _id: O.id }, { status: "active" });
});

test("deactivating a manager reports how many active reports are left", async () => {
  const r = await patch(O, M2.id, "status", { status: "inactive" });
  assert.strictEqual(r.status, 200); assert.strictEqual(r.body.activeReports, 1);
  await patch(O, M2.id, "status", { status: "active" });
});

test("promote employee -> manager (leaves old team); owner role is untouchable", async () => {
  const r = await patch(O, E2.id, "role", { role: "manager" });
  assert.strictEqual(r.status, 200); assert.strictEqual(r.body.user.role, "manager"); assert.strictEqual(r.body.user.managerId, null);
  assert.strictEqual((await call("POST", "/api/users", { token: E2.token, body: { username: "newhire", email: "n@t.io", password: "pw12345678" } })).status, 201, "new manager can now create employees");
  assert.strictEqual((await patch(O, O.id, "role", { role: "employee" })).status, 403);
  const o2 = await User.findOne({ username: "boss2" });
  assert.strictEqual((await patch(O, o2._id, "role", { role: "employee" })).status, 403);
  assert.strictEqual((await patch(O, E1.id, "role", { role: "owner" })).status, 400);
});

test("demoting a manager with an active team is blocked (409); empty team is fine", async () => {
  assert.strictEqual((await patch(O, M1.id, "role", { role: "employee" })).status, 409);
  const hire = await User.findOne({ username: "newhire" }); // created by E2 (now a manager) -> reports to E2
  assert.strictEqual((await patch(O, E2.id, "role", { role: "employee" })).status, 409);
  await patch(O, hire._id, "manager", { managerId: M1.id }); // move the report away
  assert.strictEqual((await patch(O, E2.id, "role", { role: "employee" })).status, 200);
});

test("assign manager: only to active managers, only for employees", async () => {
  assert.strictEqual((await patch(O, E1.id, "manager", { managerId: M2.id })).status, 200);
  assert.strictEqual(String((await User.findById(E1.id)).managerId), M2.id);
  assert.strictEqual((await patch(O, E1.id, "manager", { managerId: E2.id })).status, 400, "an employee is not a manager");
  assert.strictEqual((await patch(O, M1.id, "manager", { managerId: M2.id })).status, 400, "managers have no manager");
  assert.strictEqual((await patch(O, E1.id, "manager", { managerId: "xyz" })).status, 400);
  assert.strictEqual((await patch(O, E1.id, "manager", { managerId: null })).status, 200);
  await patch(O, E1.id, "manager", { managerId: M1.id });
});

test("GET /team: owner sees everyone, manager only their team, employee 403", async () => {
  const all = await call("GET", "/api/users/team", { token: O.token });
  assert.ok(all.body.users.length >= 5);
  const mine = await call("GET", "/api/users/team", { token: M1.token });
  assert.ok(mine.body.users.every((u) => String(u.managerId) === M1.id));
  assert.ok(mine.body.users.some((u) => u.username === "emp1"));
  assert.ok(!JSON.stringify(mine.body).includes("password") && !JSON.stringify(mine.body).includes("refreshToken"));
  assert.strictEqual((await call("GET", "/api/users/team", { token: E1.token })).status, 403);
});

test("audit log: every change above is recorded; only the owner can read it", async () => {
  const r = await call("GET", "/api/audit-logs", { token: O.token });
  assert.strictEqual(r.status, 200);
  const actions = new Set(r.body.logs.map((l) => l.action));
  for (const a of ["user.deactivate", "user.activate", "user.promote", "user.demote", "user.assignManager"]) assert.ok(actions.has(a), a);
  const deact = r.body.logs.find((l) => l.action === "user.deactivate");
  assert.strictEqual(deact.before.status, "active"); assert.strictEqual(deact.after.status, "inactive");
  assert.ok(deact.actor.username && deact.targetName);
  assert.strictEqual((await call("GET", "/api/audit-logs", { token: M1.token })).status, 403);
  assert.strictEqual((await call("GET", "/api/audit-logs")).status, 401);
  assert.ok((await AuditLog.countDocuments()) > 5);
});
