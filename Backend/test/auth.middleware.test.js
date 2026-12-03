const test = require("node:test");
const assert = require("node:assert");
const jwt = require("jsonwebtoken");

process.env.ACCESS_TOKEN_SECRET = "test-secret";
const User = require("../models/user.models");
const authMiddleware = require("../middleware/auth.middleware");

const users = { m1: { _id: "m1", role: "manager", status: "active" }, u1: { _id: "u1", role: "employee", status: "active" } };
// stub DB lookup: findById(...).select(...) -> user or null
User.findById = (id) => ({ select: async () => users[id] || null });

async function run(headers, { origError = false } = {}) {
  const req = { headers };
  const res = { statusCode: null, body: null,
    status(c) { this.statusCode = c; return this; },
    json(b) { this.body = b; return this; } };
  let nextCalled = false;
  await authMiddleware(req, res, () => { nextCalled = true; });
  return { req, res, nextCalled };
}
const sign = (payload, opts, secret = "test-secret") => jwt.sign(payload, secret, opts);
const bearer = (t) => ({ authorization: `Bearer ${t}` });

test("manager token -> next(), role=manager", async () => {
  const { req, nextCalled } = await run(bearer(sign({ userId: "m1" })));
  assert.ok(nextCalled); assert.strictEqual(req.user.role, "manager"); assert.strictEqual(req.user.userId, "m1");
});
test("user token -> next(), role=employee", async () => {
  const { req, nextCalled } = await run(bearer(sign({ userId: "u1" })));
  assert.ok(nextCalled); assert.strictEqual(req.user.role, "employee");
});
test("role in token payload is ignored (DB is source of truth)", async () => {
  const { req } = await run(bearer(sign({ userId: "u1", role: "manager" })));
  assert.strictEqual(req.user.role, "employee");
});
test("no header -> 401", async () => {
  const { res, nextCalled } = await run({});
  assert.strictEqual(res.statusCode, 401); assert.strictEqual(res.body.message, "Access token required"); assert.ok(!nextCalled);
});
test("non-Bearer scheme -> 401", async () => {
  const { res } = await run({ authorization: "Basic abc" });
  assert.strictEqual(res.statusCode, 401);
});
test("garbage token -> 401 Invalid", async () => {
  const { res } = await run(bearer("not.a.jwt"));
  assert.strictEqual(res.statusCode, 401); assert.strictEqual(res.body.message, "Invalid access token");
});
test("wrong secret -> 401 Invalid", async () => {
  const { res } = await run(bearer(sign({ userId: "m1" }, {}, "other")));
  assert.strictEqual(res.statusCode, 401); assert.strictEqual(res.body.message, "Invalid access token");
});
test("expired token -> 401 expired", async () => {
  const { res } = await run(bearer(sign({ userId: "m1" }, { expiresIn: -10 })));
  assert.strictEqual(res.statusCode, 401); assert.strictEqual(res.body.message, "Access token expired");
});
test("deleted user -> 401 User not found", async () => {
  const { res, nextCalled } = await run(bearer(sign({ userId: "gone" })));
  assert.strictEqual(res.statusCode, 401); assert.strictEqual(res.body.message, "User not found"); assert.ok(!nextCalled);
});
test("alg=none token rejected", async () => {
  const b = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const t = `${b({ alg: "none", typ: "JWT" })}.${b({ userId: "m1" })}.`;
  const { res, nextCalled } = await run(bearer(t));
  assert.strictEqual(res.statusCode, 401); assert.ok(!nextCalled);
});
test("DB error -> 500", async () => {
  const orig = User.findById;
  User.findById = () => ({ select: async () => { throw new Error("db down"); } });
  const origErr = console.error; console.error = () => {};
  const { res } = await run(bearer(sign({ userId: "m1" })));
  console.error = origErr; User.findById = orig;
  assert.strictEqual(res.statusCode, 500);
});
test("inactive user with a valid token -> 403", async () => {
  users.off = { _id: "off", role: "employee", status: "inactive" };
  const { res, nextCalled } = await run(bearer(sign({ userId: "off" })));
  assert.strictEqual(res.statusCode, 403); assert.strictEqual(res.body.message, "Account is inactive"); assert.ok(!nextCalled);
});
