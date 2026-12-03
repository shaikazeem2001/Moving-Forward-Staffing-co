// One error shape for the whole API: { success:false, message, code }
const DEFAULT_CODES = {
  400: "BAD_REQUEST", 401: "UNAUTHORIZED", 403: "FORBIDDEN", 404: "NOT_FOUND",
  409: "CONFLICT", 413: "PAYLOAD_TOO_LARGE", 422: "VALIDATION_ERROR", 429: "TOO_MANY_REQUESTS",
  500: "INTERNAL_ERROR", 503: "SERVICE_UNAVAILABLE"
};

function fail(res, status, message, code, extra = {}) {
  return res.status(status).json({
    success: false,
    message,
    code: code || DEFAULT_CODES[status] || "ERROR",
    ...extra
  });
}

module.exports = { fail };
