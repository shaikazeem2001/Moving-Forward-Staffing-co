// Wraps a validator function (body) => string[] of problems; responds 400 when any are found.
import { ApiError } from '../utils/ApiError.js';

export const validateBody = (validator) => (req, _res, next) => {
  const problems = validator(req.body);
  if (problems.length) return next(new ApiError(400, 'Invalid request', problems));
  next();
};
