const { z } = require("zod");

// Strings only: this is what stops {"email":{"$gt":""}} style operator injection.
const email = z.string().max(254).trim().toLowerCase().pipe(z.email());
const username = z.string().trim().min(3).max(30)
  .regex(/^[A-Za-z0-9_.-]+$/, "Use letters, numbers, dot, dash or underscore only");
// bcrypt ignores everything after 72 bytes, so cap it
const newPassword = z.string().min(8, "Password must be at least 8 characters").max(72);
const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid ID");

const login = z.object({
  email,
  password: z.string().min(1).max(72)
});

const refresh = z.object({ refreshToken: z.string().min(1) });

// .strict() = unknown fields are rejected, so mass-assignment attempts fail loudly
const createUser = z.strictObject({
  username,
  email,
  password: newPassword,
  role: z.enum(["manager", "employee"]).optional(),
  managerId: objectId.optional()
});

const updateUser = z.strictObject({
  username: username.optional(),
  email: email.optional(),
  password: newPassword.optional()
}).refine((v) => Object.keys(v).length > 0, "Provide at least one field to update");

const status = z.strictObject({ status: z.enum(["active", "inactive"]) });
const role = z.strictObject({ role: z.enum(["manager", "employee"]) });
const manager = z.strictObject({ managerId: objectId.nullable() });

module.exports = { login, refresh, createUser, updateUser, status, role, manager };
