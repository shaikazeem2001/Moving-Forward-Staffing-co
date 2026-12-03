const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth.middleware");
const { requireRole } = require("../middleware/role.middleware");
const admin = require("../controllers/userAdmin.controllers");

router.get("/", authMiddleware, requireRole("owner"), admin.listAuditLogs);

module.exports = router;
