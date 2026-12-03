
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user.models");
const { fail } = require("../utils/response");

// TOKEN HELPERS
function generateAccessToken(user) {
  return jwt.sign(
    { userId: user._id },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: "15m" }
  );
}

function generateRefreshToken(user) {
  return jwt.sign(
    { userId: user._id },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: "7d" }
  );
}

// GET ALL USERS
async function getUsers(req, res) {
  try {
    const users = await User.find().select("-password -refreshToken");

    return res.status(200).json({
      message: "Users retrieved successfully",
      users
    });
  } catch (error) {
    console.error("Get users error:", error.message);
    return fail(res, 500, "Unable to retrieve users");
  }
}

// GET USER BY ID
async function getUserById(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return fail(res, 400, "Invalid user ID");
    }

    const user = await User.findById(id).select("-password -refreshToken");

    if (!user) {
      return fail(res, 404, "User not found");
    }

    return res.status(200).json({
      message: "User retrieved successfully",
      user
    });
  } catch (error) {
    console.error("Get user error:", error.message);
    return fail(res, 500, "Unable to retrieve user");
  }
}

// LOGIN
async function loginUser(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return fail(res, 400, "Email and password are required");
    }

    // Password is select:false, so explicitly retrieve it.
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return fail(res, 401, "Invalid email or password");
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return fail(res, 401, "Invalid email or password");
    }

    if (user.status !== "active") {
      return fail(res, 403, "Account is inactive", "ACCOUNT_INACTIVE");
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // Store refresh token for later validation and logout.
    user.refreshToken = refreshToken;
    await user.save();

    return res.status(200).json({
      message: "Login successful",
      accessToken,
      refreshToken,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Login error:", error.message);
    return fail(res, 500, "Unable to login");
  }
}

// REFRESH ACCESS TOKEN
async function refreshAccessToken(req, res) {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return fail(res, 401, "Refresh token required");
    }

    const decoded = jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_SECRET
    );

    const user = await User.findById(decoded.userId)
      .select("+refreshToken");

    if (!user || user.refreshToken !== refreshToken) {
      return fail(res, 403, "Invalid refresh token");
    }

    if (user.status !== "active") {
      user.refreshToken = null; // revoke
      await user.save();
      return fail(res, 403, "Account is inactive", "ACCOUNT_INACTIVE");
    }

    // Rotate refresh token and issue a new access token.
    const newAccessToken = generateAccessToken(user);
    const newRefreshToken = generateRefreshToken(user);

    user.refreshToken = newRefreshToken;
    await user.save();

    return res.status(200).json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken
    });
  } catch (error) {
    return fail(res, 403, "Invalid or expired refresh token");
  }
}

// LOGOUT
async function logoutUser(req, res) {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return fail(res, 400, "Refresh token required");
    }

    const decoded = jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_SECRET
    );

    const user = await User.findById(decoded.userId)
      .select("+refreshToken");

    if (!user || user.refreshToken !== refreshToken) {
      return fail(res, 403, "Invalid refresh token");
    }

    user.refreshToken = null;
    await user.save();

    return fail(res, 200, "Logout successful");
  } catch (error) {
    return fail(res, 403, "Invalid or expired refresh token");
  }
}

// UPDATE USER
async function updateUser(req, res) {
  try {
    const { id } = req.params;
    const { username, email, password } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return fail(res, 400, "Invalid user ID");
    }

    const updates = {};

    if (username !== undefined) updates.username = username;
    if (email !== undefined) updates.email = email;

    if (password !== undefined) {
      updates.password = await bcrypt.hash(password, 12);
    }

    if (Object.keys(updates).length === 0) {
      return fail(res, 400, "Provide at least one field to update");
    }

    const user = await User.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true
    }).select("-password -refreshToken");

    if (!user) {
      return fail(res, 404, "User not found");
    }

    return res.status(200).json({
      message: "User updated successfully",
      user
    });
  } catch (error) {
    console.error("Update user error:", error.message);

    if (error.code === 11000) {
      return fail(res, 409, "Username or email already exists");
    }

    return fail(res, 500, "Unable to update user");
  }
}

// CREATE INTERNAL USER (owner/manager only; route enforces who may call this)
async function createInternalUser(req, res) {
  try {
    const { username, email, password, role = "employee", managerId } = req.body;

    // Who may create which role (nobody can create an owner through the API)
    const allowed = req.user.role === "owner" ? ["manager", "employee"] : ["employee"];
    if (!allowed.includes(role)) {
      return fail(res, 403, `You cannot create a ${role}`);
    }

    // Team link: managers always own their new employees; the owner may pick an active manager
    let teamManagerId = null;
    if (role === "employee") {
      if (req.user.role === "manager") {
        teamManagerId = req.user.userId;
      } else if (managerId) {
        if (!mongoose.isValidObjectId(managerId)) {
          return fail(res, 400, "Invalid manager ID");
        }
        const manager = await User.findOne({ _id: managerId, role: "manager", status: "active" });
        if (!manager) return fail(res, 400, "Manager not found");
        teamManagerId = manager._id;
      }
    }

    // collation strength 2 = case-insensitive, so "Emp" can't impersonate "emp"
    const existing = await User.findOne({ $or: [{ username }, { email }] })
      .collation({ locale: "en", strength: 2 });
    if (existing) {
      return fail(res, 409, "Username or email already exists");
    }

    const user = await User.create({
      username,
      email,
      password: await bcrypt.hash(password, 12),
      role,
      managerId: teamManagerId
    });

    return res.status(201).json({
      message: "User created successfully",
      user: { id: user._id, username: user.username, email: user.email, role: user.role, status: user.status, managerId: user.managerId }
    });
  } catch (error) {
    if (error.code === 11000) {
      return fail(res, 409, "Username or email already exists");
    }
    console.error("Create internal user error:", error.message);
    return fail(res, 500, "Unable to create user");
  }
}

module.exports = {
  getUsers,
  getUserById,
  createInternalUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
  updateUser
};
