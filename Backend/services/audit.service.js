const AuditLog = require("../models/auditLog.models");

// One place that writes audit rows, so every admin action is recorded the same way.
function recordAudit({ actor, action, targetType = "User", targetId, before, after }) {
  return AuditLog.create({ actor, action, targetType, targetId, before, after });
}

module.exports = { recordAudit };
