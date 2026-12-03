const mongoose = require("mongoose");
const User = require("../models/user.models");
const AuditLog = require("../models/auditLog.models");
const { fail } = require("../utils/response");
const { recordAudit } = require("../services/audit.service");

const SAFE = "-password -refreshToken";
const activeReports = (managerId) => User.countDocuments({ managerId, status: "active" });

// Shared guard: valid id + target exists + actor is not the target.
async function loadTarget(req, res, { allowSelf = false } = {}) {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) { fail(res, 400, "Invalid user ID"); return null; }
  if (!allowSelf && String(req.user.userId) === id) {
    fail(res, 403, "You cannot change your own account this way", "SELF_CHANGE_FORBIDDEN"); return null;
  }
  const target = await User.findById(id).select("+refreshToken");
  if (!target) { fail(res, 404, "User not found"); return null; }
  return target;
}
const publicUser = (u) => ({
  _id: u._id, username: u.username, email: u.email, role: u.role,
  status: u.status, managerId: u.managerId, createdAt: u.createdAt
});

// PATCH /:id/status  { status: "active" | "inactive" }   (owner only)
async function setUserStatus(req, res) {
  const target = await loadTarget(req, res);
  if (!target) return;
  const { status } = req.body;

  if (target.status === status) {
    return res.status(200).json({ message: `Account is already ${status}`, user: publicUser(target) });
  }
  if (status === "inactive" && target.role === "owner") {
    const others = await User.countDocuments({ role: "owner", status: "active", _id: { $ne: target._id } });
    if (others === 0) return fail(res, 409, "Cannot deactivate the last active owner", "LAST_OWNER");
  }

  const before = { status: target.status };
  target.status = status;
  if (status === "inactive") target.refreshToken = null; // revoke the session now
  await target.save();
  await recordAudit({ actor: req.user.userId, action: status === "inactive" ? "user.deactivate" : "user.activate", targetId: target._id, before, after: { status } });

  const body = { message: `Account ${status === "inactive" ? "deactivated" : "reactivated"}`, user: publicUser(target) };
  if (status === "inactive" && target.role === "manager") body.activeReports = await activeReports(target._id);
  return res.status(200).json(body);
}

// PATCH /:id/role  { role: "manager" | "employee" }   (owner only; owners are never changed here)
async function setUserRole(req, res) {
  const target = await loadTarget(req, res);
  if (!target) return;
  const { role } = req.body;

  if (target.role === "owner") return fail(res, 403, "Owner accounts cannot be changed", "OWNER_PROTECTED");
  if (target.role === role) return res.status(200).json({ message: `Already a ${role}`, user: publicUser(target) });
  if (role === "employee" && (await activeReports(target._id)) > 0) {
    return fail(res, 409, "Reassign this manager's team before demoting", "HAS_TEAM");
  }

  const before = { role: target.role, managerId: target.managerId };
  target.role = role;
  target.managerId = null; // managers report to no one; a promoted employee leaves their old team
  await target.save();
  await recordAudit({ actor: req.user.userId, action: role === "manager" ? "user.promote" : "user.demote", targetId: target._id, before, after: { role, managerId: null } });
  return res.status(200).json({ message: `Role changed to ${role}`, user: publicUser(target) });
}

// PATCH /:id/manager  { managerId: <id> | null }   (owner only; employees only)
async function setUserManager(req, res) {
  const target = await loadTarget(req, res);
  if (!target) return;
  if (target.role !== "employee") return fail(res, 400, "Only employees can be assigned to a manager");

  const { managerId } = req.body;
  if (managerId) {
    const manager = await User.findOne({ _id: managerId, role: "manager", status: "active" });
    if (!manager) return fail(res, 400, "Manager not found or inactive");
  }
  const before = { managerId: target.managerId };
  target.managerId = managerId || null;
  await target.save();
  await recordAudit({ actor: req.user.userId, action: "user.assignManager", targetId: target._id, before, after: { managerId: target.managerId } });
  return res.status(200).json({ message: "Manager updated", user: publicUser(target) });
}

// GET /team   owner: everyone;  manager: only their own team
async function getTeam(req, res) {
  const filter = req.user.role === "owner" ? {} : { managerId: req.user.userId };
  const users = await User.find(filter).select(SAFE).sort({ username: 1 });
  return res.status(200).json({ message: "Team retrieved", users });
}

// GET /api/audit-logs?page=1&limit=50   (owner only)
async function listAuditLogs(req, res) {
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 50, 1), 200);
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const [rows, total] = await Promise.all([
    AuditLog.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).populate("actor", "username role").lean(),
    AuditLog.countDocuments()
  ]);
  const ids = [...new Set(rows.filter((r) => r.targetType === "User").map((r) => String(r.targetId)))];
  const names = new Map((await User.find({ _id: { $in: ids } }).select("username")).map((u) => [String(u._id), u.username]));
  const logs = rows.map((r) => ({ ...r, targetName: names.get(String(r.targetId)) || null }));
  return res.status(200).json({ message: "Audit logs retrieved", logs, total, page, limit });
}

module.exports = { setUserStatus, setUserRole, setUserManager, getTeam, listAuditLogs };
