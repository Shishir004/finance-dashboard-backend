const ApiError = require('../utils/ApiError');

/**
 * Validation middleware factory.
 * Runs a Joi schema against the specified part of the request.
 *
 * Usage:  validate(mySchema)           → validates req.body
 *         validate(mySchema, 'query')  → validates req.query
 *         validate(mySchema, 'params') → validates req.params
 */
const validate = (schema, source = 'body') => (req, res, next) => {
  const { error, value } = schema.validate(req[source], {
    abortEarly: false,    // Collect ALL errors, not just the first
    stripUnknown: true,   // Remove fields not in schema (security)
  });

  if (error) {
    const errors = error.details.map((d) => ({
      field: d.path.join('.'),
      message: d.message.replace(/['"]/g, ''), // Clean Joi's quotes
    }));

    throw new ApiError(422, 'Validation failed', errors);
  }

  // Replace with sanitized + validated value
  req[source] = value;
  next();
};

module.exports = { validate };
