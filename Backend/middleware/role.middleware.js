const { fail } = require("../utils/response");
// Use AFTER authMiddleware (needs req.user).

// Only the listed roles may continue.
const requireRole = (...roles) => (req, res, next) =>
  roles.includes(req.user?.role)
    ? next()
    : fail(res, 403, "Forbidden");

// Owner of :id may continue; so may the listed roles (ownership check -> blocks IDOR/BOLA).
const requireSelfOr = (...roles) => (req, res, next) =>
  String(req.user.userId) === req.params.id || roles.includes(req.user.role)
    ? next()
    : fail(res, 403, "Forbidden");

module.exports = { requireRole, requireSelfOr };
