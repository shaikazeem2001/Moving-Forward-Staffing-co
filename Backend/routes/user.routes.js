
const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controllers");
const authMiddleware = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");
const v = require("../validators/user.validators");
const admin = require("../controllers/userAdmin.controllers");
const { requireRole, requireSelfOr } = require("../middleware/role.middleware");

// PUBLIC ROUTES (no self-registration: accounts are created by an owner/manager via POST /)
router.post("/login", validate(v.login), userController.loginUser);
router.post("/refresh", validate(v.refresh), userController.refreshAccessToken);

// PROTECTED ROUTES
router.post("/logout", authMiddleware, validate(v.refresh), userController.logoutUser);

router.post("/", authMiddleware, requireRole("owner", "manager"), validate(v.createUser), userController.createInternalUser);
router.get("/team", authMiddleware, requireRole("owner", "manager"), admin.getTeam);
router.get("/", authMiddleware, requireRole("owner"), userController.getUsers);
router.get("/:id", authMiddleware, requireSelfOr("owner"), userController.getUserById);

router.put("/:id", authMiddleware, requireSelfOr("owner"), validate(v.updateUser), userController.updateUser);

// Account management (owner only). No hard delete: people are deactivated, never erased.
router.patch("/:id/status", authMiddleware, requireRole("owner"), validate(v.status), admin.setUserStatus);
router.patch("/:id/role", authMiddleware, requireRole("owner"), validate(v.role), admin.setUserRole);
router.patch("/:id/manager", authMiddleware, requireRole("owner"), validate(v.manager), admin.setUserManager);

module.exports = router;
