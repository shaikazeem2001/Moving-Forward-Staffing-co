const { fail } = require("../utils/response");

const notFound = (req, res) => fail(res, 404, "Route not found", "NOT_FOUND");

// Last middleware: turns any thrown error into JSON. Never sends a stack trace.
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  if (err.type === "entity.parse.failed") return fail(res, 400, "Request body is not valid JSON", "INVALID_JSON");
  if (err.type === "entity.too.large") return fail(res, 413, "Request body too large");
  if (err.name === "ValidationError") return fail(res, 400, "Invalid data", "VALIDATION_ERROR");
  if (err.name === "CastError") return fail(res, 400, "Invalid value");
  if (err.code === 11000) return fail(res, 409, "Username or email already exists");

  console.error(`[${req.method} ${req.originalUrl}]`, err);
  return fail(res, 500, "Internal server error", "INTERNAL_ERROR");
};

module.exports = { notFound, errorHandler };
