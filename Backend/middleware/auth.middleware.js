
const jwt = require("jsonwebtoken");
const User = require("../models/user.models");
const { fail } = require("../utils/response");

async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    // 1. Check authorization header
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return fail(res, 401, "Access token required");
    }

    // 2. Extract JWT
    const token = authHeader.split(" ")[1];

    // 3. Verify JWT
    const decoded = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET
    );

    // 4. Find authenticated user in MongoDB
    const user = await User.findById(decoded.userId).select("_id role status");

    if (!user) {
      return fail(res, 401, "User not found");
    }

    // 4b. Deactivated accounts lose access immediately, even with a valid token
    if (user.status !== "active") {
      return fail(res, 403, "Account is inactive", "ACCOUNT_INACTIVE");
    }

    // 5. Attach trusted user information
    req.user = {
      userId: user._id,
      role: user.role
    };

    // 6. Continue to next middleware/controller
    next();

  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return fail(res, 401, "Access token expired", "TOKEN_EXPIRED");
    }

    if (error.name === "JsonWebTokenError") {
      return fail(res, 401, "Invalid access token", "TOKEN_INVALID");
    }

    console.error("Authentication error:", error);

    return fail(res, 500, "Internal server error");
  }
}

module.exports = authMiddleware;
