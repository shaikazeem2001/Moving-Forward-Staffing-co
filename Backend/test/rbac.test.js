// Integration test: real Express routes + real MongoDB (temporary DB, dropped at end).
const test = require("node:test");
const assert = require("node:assert");
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const dbName = `rbac_test_${Date.now()}`;
const uri = new URL(process.env.MONGO_URI);
uri.pathname = `/${dbName}`;
const User = require("../models/user.models");

let server, base;
const call = async (method, path, { token, body } = {}) => {
  const r = await fetch(base + path, {
    method,
    headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  return { status: r.status, body: await r.json().catch(() => ({})) };
};
const make = async (name, role) => {
  await User.create({ username: name, email: `${name}@t.io`, password: await bcrypt.hash("pw12345678", 4), role });
  const { body } = await call("POST", "/api/users/login", { body: { email: `${name}@t.io`, password: "pw12345678" } });
  return { token: body.accessToken, id: (await User.findOne({ username: name }))._id.toString(), body };
};

let owner, mgr, alice, bob;
test.before(async () => {
  await mongoose.connect(uri.toString());
  await User.init(); // build indexes (incl. case-insensitive username) on the temp DB
  await new Promise((r) => (server = require("../app").listen(0, r)));
  base = `http://127.0.0.1:${server.address().port}`;
  owner = await make("boss", "owner");
  mgr = await make("mgr", "manager");
  alice = await make("alice", "employee");
  bob = await make("bob", "employee");
});
test.after(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  server.close();
});

test("login returns an access token", () => assert.ok(alice.token));
test("public /register no longer exists", async () => {
  const r = await call("POST", "/api/users/register", { body: { username: "evil", email: "evil@t.io", password: "pw12345678", role: "owner" } });
  assert.strictEqual(r.status, 404);
  assert.strictEqual(await User.findOne({ username: "evil" }), null);
});
test("no token -> 401 on protected routes", async () => {
  assert.strictEqual((await call("GET", "/api/users")).status, 401);
  assert.strictEqual((await call("PATCH", `/api/users/${bob.id}/status`, { body: { status: "inactive" } })).status, 401);
});
test("GET /users: owner 200; manager and employee 403", async () => {
  assert.strictEqual((await call("GET", "/api/users", { token: owner.token })).status, 200);
  assert.strictEqual((await call("GET", "/api/users", { token: mgr.token })).status, 403);
  assert.strictEqual((await call("GET", "/api/users", { token: alice.token })).status, 403);
});
test("GET /users/:id: self 200, owner 200, other employee 403 (IDOR blocked)", async () => {
  assert.strictEqual((await call("GET", `/api/users/${alice.id}`, { token: alice.token })).status, 200);
  assert.strictEqual((await call("GET", `/api/users/${alice.id}`, { token: owner.token })).status, 200);
  assert.strictEqual((await call("GET", `/api/users/${alice.id}`, { token: bob.token })).status, 403);
});
test("PUT /users/:id: other user 403 and data unchanged; self 200", async () => {
  const hit = await call("PUT", `/api/users/${alice.id}`, { token: bob.token, body: { username: "hacked" } });
  assert.strictEqual(hit.status, 403);
  assert.strictEqual((await User.findById(alice.id)).username, "alice");
  const own = await call("PUT", `/api/users/${alice.id}`, { token: alice.token, body: { username: "alice2" } });
  assert.strictEqual(own.status, 200);
});

// ---- creating internal users ----
const newUser = (n, extra = {}) => ({ username: n, email: `${n}@t.io`, password: "pw12345678", ...extra });
test("employee cannot create users", async () => {
  assert.strictEqual((await call("POST", "/api/users", { token: alice.token, body: newUser("xuser1") })).status, 403);
  assert.strictEqual(await User.findOne({ username: "xuser1" }), null);
});
test("manager creates an employee -> managerId forced to the manager", async () => {
  const r = await call("POST", "/api/users", { token: mgr.token, body: newUser("emp_one", { managerId: bob.id }) });
  assert.strictEqual(r.status, 201);
  assert.strictEqual(r.body.user.role, "employee");
  assert.strictEqual(String(r.body.user.managerId), mgr.id);
  assert.ok(!("password" in r.body.user));
});
test("manager cannot create a manager (403) or an owner (400: not a creatable role)", async () => {
  assert.strictEqual((await call("POST", "/api/users", { token: mgr.token, body: newUser("mgr_two", { role: "manager" }) })).status, 403);
  assert.strictEqual((await call("POST", "/api/users", { token: mgr.token, body: newUser("own_two", { role: "owner" }) })).status, 400);
});
test("owner can create a manager, but never another owner", async () => {
  assert.strictEqual((await call("POST", "/api/users", { token: owner.token, body: newUser("mgr_three", { role: "manager" }) })).status, 201);
  assert.strictEqual((await call("POST", "/api/users", { token: owner.token, body: newUser("own_three", { role: "owner" }) })).status, 400);
});
test("owner assigns an employee to a real manager; bad managerId rejected", async () => {
  const ok = await call("POST", "/api/users", { token: owner.token, body: newUser("emp_two", { managerId: mgr.id }) });
  assert.strictEqual(ok.status, 201); assert.strictEqual(String(ok.body.user.managerId), mgr.id);
  assert.strictEqual((await call("POST", "/api/users", { token: owner.token, body: newUser("emp_three", { managerId: alice.id }) })).status, 400);
  assert.strictEqual((await call("POST", "/api/users", { token: owner.token, body: newUser("emp_four", { managerId: "nope" }) })).status, 400);
});
test("weak password and duplicate email rejected", async () => {
  assert.strictEqual((await call("POST", "/api/users", { token: owner.token, body: newUser("weakpw", { password: "short" }) })).status, 400);
  assert.strictEqual((await call("POST", "/api/users", { token: owner.token, body: newUser("emp_one") })).status, 409);
});

// ---- account status ----
test("inactive account: cannot log in, existing token dead, refresh rejected; reactivation restores access", async () => {
  const carol = await make("carol", "employee");
  assert.strictEqual((await call("GET", `/api/users/${carol.id}`, { token: carol.token })).status, 200);

  await User.updateOne({ _id: carol.id }, { status: "inactive" });

  assert.strictEqual((await call("GET", `/api/users/${carol.id}`, { token: carol.token })).status, 403);
  const login = await call("POST", "/api/users/login", { body: { email: "carol@t.io", password: "pw12345678" } });
  assert.strictEqual(login.status, 403);
  const refresh = await call("POST", "/api/users/refresh", { body: { refreshToken: carol.body.refreshToken } });
  assert.strictEqual(refresh.status, 403);
  assert.ok(await User.findById(carol.id)); // record kept

  await User.updateOne({ _id: carol.id }, { status: "active" });
  assert.strictEqual((await call("POST", "/api/users/login", { body: { email: "carol@t.io", password: "pw12345678" } })).status, 200);
});

// ---- there is no hard delete any more ----
test("DELETE /users/:id no longer exists (people are deactivated, not erased)", async () => {
  assert.strictEqual((await call("DELETE", `/api/users/${bob.id}`, { token: owner.token })).status, 404);
  assert.ok(await User.findById(bob.id));
});
test("demoted owner loses access immediately (role read from DB)", async () => {
  await User.updateOne({ _id: owner.id }, { role: "employee" });
  assert.strictEqual((await call("GET", "/api/users", { token: owner.token })).status, 403);
});
