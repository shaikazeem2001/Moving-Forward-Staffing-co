const { fail } = require("../utils/response");

// validate(schema) parses req.body; on success req.body becomes the cleaned data.
const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body ?? {});
  if (!result.success) {
    const errors = result.error.issues.map((i) => ({
      field: i.path.join(".") || "body",
      message: i.message
    }));
    return fail(res, 400, errors[0].message, "VALIDATION_ERROR", { errors });
  }
  req.body = result.data;
  next();
};

module.exports = validate;
