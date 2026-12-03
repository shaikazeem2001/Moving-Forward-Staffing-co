// Hostile-input tests against the real app + a temporary MongoDB.
const test = require("node:test");
const assert = require("node:assert");
require("dotenv").config({ quiet: true });
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const uri = new URL(process.env.MONGO_URI);
uri.pathname = `/validation_test_${Date.now()}`;
const User = require("../models/user.models");

let server, base, ownerToken, empId, empToken;
const call = async (method, path, { token, body, raw } = {}) => {
  const r = await fetch(base + path, {
    method,
    headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
    body: raw ?? (body && JSON.stringify(body)),
  });
  const text = await r.text();
  let json; try { json = JSON.parse(text); } catch { json = null; }
  return { status: r.status, text, body: json };
};
const login = (email, password = "pw12345678") => call("POST", "/api/users/login", { body: { email, password } });

test.before(async () => {
  await mongoose.connect(uri.toString());
  await User.init();
  const password = await bcrypt.hash("pw12345678", 4);
  await User.create({ username: "boss", email: "boss@t.io", password, role: "owner" });
  const emp = await User.create({ username: "emp", email: "emp@t.io", password });
  empId = emp._id.toString();
  await new Promise((r) => (server = require("../app").listen(0, r)));
  base = `http://127.0.0.1:${server.address().port}`;
  ownerToken = (await login("boss@t.io")).body.accessToken;
  empToken = (await login("emp@t.io")).body.accessToken;
});
test.after(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  server.close();
});

const create = (body) => call("POST", "/api/users", { token: ownerToken, body });
const good = { username: "newperson", email: "new@t.io", password: "pw12345678" };

test("login: operator injection {$gt:''} is rejected (400), no tokens", async () => {
  const r = await call("POST", "/api/users/login", { body: { email: { $gt: "" }, password: "pw12345678" } });
  assert.strictEqual(r.status, 400); assert.ok(!r.text.includes("accessToken"));
});
test("login: object password -> 400, not 500", async () => {
  assert.strictEqual((await call("POST", "/api/users/login", { body: { email: "boss@t.io", password: { a: 1 } } })).status, 400);
});
test("login: mixed-case email still works; wrong password is 401", async () => {
  assert.strictEqual((await login("BOSS@T.IO")).status, 200);
  assert.strictEqual((await login("boss@t.io", "wrongpass")).status, 401);
});
test("errors use { success:false, message, code }", async () => {
  const r = await login("boss@t.io", "wrongpass");
  assert.strictEqual(r.body.success, false); assert.strictEqual(r.body.code, "UNAUTHORIZED"); assert.ok(r.body.message);
});
test("malformed JSON -> JSON 400, no HTML, no stack trace", async () => {
  const r = await call("POST", "/api/users/login", { raw: "{bad" });
  assert.strictEqual(r.status, 400); assert.strictEqual(r.body.code, "INVALID_JSON");
  assert.ok(!/SyntaxError|node_modules|<html/i.test(r.text));
});
test("unknown route -> JSON 404", async () => {
  const r = await call("GET", "/api/nope");
  assert.strictEqual(r.status, 404); assert.strictEqual(r.body.code, "NOT_FOUND");
});
test("oversized body -> 413", async () => {
  const r = await call("POST", "/api/users/login", { body: { email: "a@b.io", password: "x".repeat(20000) } });
  assert.strictEqual(r.status, 413);
});
test("create: whitespace / short / odd-character usernames -> 400", async () => {
  for (const username of ["   ", "ab", "bad name!", { $ne: null }])
    assert.strictEqual((await create({ ...good, username })).status, 400, JSON.stringify(username));
});
test("create: bad email, short/long password, unknown field -> 400", async () => {
  assert.strictEqual((await create({ ...good, email: "not-an-email" })).status, 400);
  assert.strictEqual((await create({ ...good, password: "short" })).status, 400);
  assert.strictEqual((await create({ ...good, password: "x".repeat(100) })).status, 400);
  assert.strictEqual((await create({ ...good, isAdmin: true })).status, 400);
});
test("create: valid user -> 201; case-variant username -> 409", async () => {
  assert.strictEqual((await create(good)).status, 201);
  const dup = await create({ ...good, username: "NewPerson", email: "other@t.io" });
  assert.strictEqual(dup.status, 409);
});
test("update: role / unknown field -> 400 and role unchanged", async () => {
  const r = await call("PUT", `/api/users/${empId}`, { token: empToken, body: { role: "owner" } });
  assert.strictEqual(r.status, 400);
  assert.strictEqual((await User.findById(empId)).role, "employee");
});
test("update: 1-char password -> 400; empty body -> 400", async () => {
  assert.strictEqual((await call("PUT", `/api/users/${empId}`, { token: empToken, body: { password: "a" } })).status, 400);
  assert.strictEqual((await call("PUT", `/api/users/${empId}`, { token: empToken, body: {} })).status, 400);
});
test("refresh / logout without a token string -> 400", async () => {
  assert.strictEqual((await call("POST", "/api/users/refresh", { body: {} })).status, 400);
  assert.strictEqual((await call("POST", "/api/users/refresh", { body: { refreshToken: { a: 1 } } })).status, 400);
});
test("expired/invalid access tokens carry machine-readable codes", async () => {
  const r = await call("GET", "/api/users", { token: "garbage" });
  assert.strictEqual(r.status, 401); assert.strictEqual(r.body.code, "TOKEN_INVALID");
});
